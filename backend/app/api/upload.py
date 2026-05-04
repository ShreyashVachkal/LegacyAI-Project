import logging
from fastapi import APIRouter, UploadFile, File, HTTPException, Form
from fastapi.responses import FileResponse
from pathlib import Path
import shutil

from app.services.rag_service import RAGService
from app.core.documentation.pdf_generator import generate_pdf

logger = logging.getLogger(__name__)

router = APIRouter()

# directories for incoming files and generated summaries
UPLOAD_DIR = Path("data/uploads")
OUTPUT_DIR = Path("data/processed/docs")  # reuse existing documentation folder

# ensure directories exist when module is imported
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)


@router.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    """Accept a COBOL/JCL file and save it to the uploads directory.

    Returns the filename for later use in summary or question endpoints.
    """

    logger.debug("Received upload %s", file.filename)
    # simple file type check
    if not file.filename.lower().endswith(
        (".cbl", ".cob", ".jcl", ".txt", ".json")
    ):
        logger.warning("Unsupported file type: %s", file.filename)
        raise HTTPException(status_code=400, detail="Unsupported file type")

    dest_path = UPLOAD_DIR / file.filename
    try:
        with dest_path.open("wb") as f:
            shutil.copyfileobj(file.file, f)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Unable to save upload: {e}")

    logger.debug("File uploaded successfully: %s", file.filename)
    return {"filename": file.filename}


@router.post("/ComprehensiveSummary")
async def summarize_file(filename: str = Form(...)):
    """Accept a filename, build an index, ask the service for a summary
    and return a PDF containing the result.

    The file should already be uploaded via /upload.
    """

    file_path = UPLOAD_DIR / filename
    if not file_path.exists():
        raise HTTPException(status_code=404, detail="File not found")

    # build the retrieval index and produce a summary
    rag = RAGService()
    try:
        logger.debug("Building index for %s", file_path)
        rag.build_index_from_file(str(file_path))
        logger.debug("Index built successfully for %s", file_path)
    except Exception as e:
        logger.exception("indexing failed for %s", file_path)
        raise HTTPException(status_code=500, detail=f"Indexing error: {e}")

    try:
        logger.debug("Requesting summary from RAGService")
        summary_text = rag.summarize()
        logger.debug("Summary obtained (length %d)", len(summary_text))
    except Exception as e:
        logger.exception("LLM summarization failed")
        raise HTTPException(status_code=500, detail=f"LLM error: {e}")

    pdf_name = f"{filename}_Comprehension_Documentation.pdf"
    pdf_path = OUTPUT_DIR / pdf_name
    try:
        logger.debug("Generating pdf %s", pdf_path)
        generate_pdf(summary_text, str(pdf_path))
        logger.debug("PDF generated successfully")
    except Exception as e:
        logger.exception("PDF generation failed")
        raise HTTPException(status_code=500, detail=f"PDF generation failed: {e}")

    # return the file so the client can download it immediately
    return FileResponse(path=str(pdf_path), filename=pdf_name, media_type="application/pdf")


@router.post("/ask")
async def ask_about_file(filename: str = Form(...), question: str = Form(...)):
    """Accept a filename and a question, build an index, and return the answer to the question.

    The file should already be uploaded via /upload.
    """

    file_path = UPLOAD_DIR / filename
    if not file_path.exists():
        raise HTTPException(status_code=404, detail="File not found")

    # build the retrieval index
    rag = RAGService()
    try:
        logger.debug("Building index for %s", file_path)
        rag.build_index_from_file(str(file_path))
        logger.debug("Index built successfully for %s", file_path)
    except Exception as e:
        logger.exception("indexing failed for %s", file_path)
        raise HTTPException(status_code=500, detail=f"Indexing error: {e}")

    try:
        logger.debug("Requesting answer from RAGService for question: %s", question)
        answer = rag.ask(question)
        logger.debug("Answer obtained (length %d)", len(answer))
    except Exception as e:
        logger.exception("LLM question answering failed")
        raise HTTPException(status_code=500, detail=f"LLM error: {e}")

    # return the answer as JSON
    return {"question": question, "answer": answer}

    # build the retrieval index
    rag = RAGService()
    try:
        logger.debug("Building index for %s", dest_path)
        rag.build_index_from_file(str(dest_path))
        logger.debug("Index built successfully for %s", dest_path)
    except Exception as e:
        logger.exception("indexing failed for %s", dest_path)
        raise HTTPException(status_code=500, detail=f"Indexing error: {e}")

    try:
        logger.debug("Requesting answer from RAGService for question: %s", question)
        answer = rag.ask(question)
        logger.debug("Answer obtained (length %d)", len(answer))
    except Exception as e:
        logger.exception("LLM question answering failed")
        raise HTTPException(status_code=500, detail=f"LLM error: {e}")

    # return the answer as JSON
    return {"question": question, "answer": answer}
