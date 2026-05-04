# app/core/retrieval/retriever.py

import logging
from app.core.Embeddings.embedding_model import EmbeddingModel
from app.core.vectore_store.faiss_manager import FAISSManager
from typing import List, Dict

logger = logging.getLogger(__name__)


class CobolRetriever:
    """
    Handles semantic search over COBOL chunks.
    """

    def __init__(self, faiss_manager: FAISSManager):
        self.embedding_model = EmbeddingModel()
        self.faiss_manager = faiss_manager

    def retrieve(self, query: str, top_k: int = 3) -> List[Dict]:
        logger.debug("Embedding query text: %s", query)
        query_vector = self.embedding_model.embed_text(query)
        results = self.faiss_manager.search(query_vector, top_k)
        logger.debug("Retrieved %d chunks for query", len(results))
        return results

    def format_context(self, retrieved_chunks: List[Dict]) -> str:
        """
        Combine retrieved chunks into context block
        for LLM input.
        """
        context = ""
        logger.debug("Formatting context from %d chunks", len(retrieved_chunks))

        for chunk in retrieved_chunks:
            # be tolerant of different metadata keys ('name' vs 'title')
            name = chunk.get("name") or chunk.get("title") or chunk.get("id") or ""
            content = chunk.get("content") or chunk.get("text") or ""

            if name:
                context += f"\n\nParagraph: {name}\n"
            else:
                context += "\n\nParagraph:\n"

            context += content

        return context.strip()