import logging

from app.core.parser.cobol_parser import CobolParser
from app.core.Embeddings.embedding_model import EmbeddingModel
from app.core.vectore_store.faiss_manager import FAISSManager
from app.core.retrieval.retriever import CobolRetriever
from app.core.llm.groq_client import GroqClient
from app.core.llm.cobol_prompt import CobolPromptBuilder
from app.core.llm.summary_prompt import CobolSummaryPrompt

logger = logging.getLogger(__name__)


class RAGService:

    def __init__(self):
        self.embedding_model = EmbeddingModel()
        self.llm = GroqClient()
        self.faiss_manager = None
        self.retriever = None

    def build_index_from_file(self, file_path: str):
        # always read COBOL sources as UTF-8. many of our sample programs
        # contain non-breaking spaces (0xC2 0xA0) and other Unicode
        # punctuation; opening with the system default encoding on Windows
        # can mangle those bytes (producing stray "Â" characters) and break
        # our regexes.  if the file genuinely isn't UTF-8 we'll fall back to
        # a latin1/cp1252 decode, which at least preserves byte values.
        try:
            with open(file_path, "r", encoding="utf-8") as f:
                code_text = f.read()
        except UnicodeDecodeError:
            # fallback; permit lossy decode but keep as many characters as
            # possible.  this mirrors the behaviour of tools like iconv.
            with open(file_path, "r", encoding="cp1252", errors="replace") as f:
                code_text = f.read()

        logger.info("🔍 Parsing COBOL code from %s", file_path)
        parser = CobolParser(code_text)
        parsed = parser.parse()
        logger.info("✅ Parsing complete – %d paragraphs extracted",
                    len(parsed.get("paragraphs", {})))

        # high‑level chunking note (paragraphs act as chunks)
        logger.info("📦 Chunking underway: converting paragraphs into semantic chunks")

        # delegate chunk creation to reusable manager
        from app.core.chunking.chunk_manager import ChunkManager
        chunk_manager = ChunkManager(parsed)
        chunks = chunk_manager.create_chunks()
        logger.info("📦 Chunking complete: %d semantic chunks produced", len(chunks))

        # prepare texts/metadata for embedding
        texts = [c["content"] for c in chunks]
        metadata = chunks


        if not texts:
            # nothing to index, propagate a clear error
            logger.error("no paragraphs to embed for %s", file_path)
            raise ValueError("No paragraphs extracted from file; cannot build index")

        logger.debug("Generating embeddings for %d chunks", len(texts))
        embeddings = self.embedding_model.embed_documents(texts)
        logger.debug("Embeddings shape: %s", getattr(embeddings, 'shape', None))

        # embedding_model may still return an empty array if something odd happens
        if embeddings.size == 0:
            logger.error("embedding model returned empty array")
            raise ValueError("Embedding model returned empty result")

        dimension = len(embeddings[0])

        self.faiss_manager = FAISSManager(dimension=dimension)
        self.faiss_manager.add_embeddings(embeddings, metadata)

        self.retriever = CobolRetriever(self.faiss_manager)


    def _is_summary_request(self, question: str) -> bool:
        summary_keywords = [
            "summary",
            "summarize",
            "explain this program",
            "program overview",
            "documentation",
            "describe the program"
        ]

        question_lower = question.lower()

        return any(keyword in question_lower for keyword in summary_keywords)    


    
    
    def ask(self, question: str, top_k: int = 3) -> str:

        logger.debug("Retrieving top %d results for question '%s'", top_k, question)
        results = self.retriever.retrieve(question, top_k=top_k)
        logger.debug("Retrieved %d results", len(results))
        context = self.retriever.format_context(results)

        # 🔥 Intent-based routing
        if self._is_summary_request(question):
            prompt = CobolSummaryPrompt.build_summary_prompt(context)
        else:
            prompt = CobolPromptBuilder.build_prompt(context, question)

        answer = self.llm.generate(prompt)

        return answer

    def summarize(self, top_k: int = 3) -> str:
        """Produce a summary of the currently indexed program.

        This is a thin wrapper around :meth:`ask` that supplies a generic
        summary prompt. It relies on the ``_is_summary_request`` checker so
        that the same retrieval and LLM codepaths are used.
        """

        # Asking the model for "summary" will trigger the summary prompt
        # builder because ``_is_summary_request`` looks for keywords
        return self.ask("summary", top_k=top_k)