from fastapi import APIRouter, UploadFile, File
import logging
from app.core.parser.dependency_extractor import extract_dependencies
from app.services.dependency_service import build_dependency_graph, graph_to_json
from fastapi import Form
import os
from pydantic import BaseModel

class FileRequest(BaseModel):
    filename: str
BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(__file__)))
UPLOAD_DIR = os.path.join(BASE_DIR, "data", "uploads")



router = APIRouter()

@router.post("/dependencies")

async def get_dependencies(request: FileRequest):
    filename = request.filename
    try:
        file_path = os.path.join(UPLOAD_DIR, filename)
        
        

        logging.info(f"Reading file from: {file_path}")

        with open(file_path, "r", encoding="utf-8", errors="ignore") as f:
            code_text = f.read()

        if not code_text.strip():
            logging.warning("File is empty or invalid.")
            return {"nodes": [], "edges": [], "error": "File is empty"}

        main_program = filename.split(".")[0].upper()
        logging.info(f"Main program extracted: {main_program}")

        deps = extract_dependencies(code_text)
        logging.info(f"Extracted dependencies: {deps}")

        graph = build_dependency_graph(main_program, deps)
        logging.info(f"Dependency graph nodes: {len(graph.nodes())}, edges: {len(graph.edges())}")

        return graph_to_json(graph)

    except Exception as e:
        logging.error(f"Dependency extraction failed: {str(e)}")
        return {"nodes": [], "edges": [], "error": str(e)}    