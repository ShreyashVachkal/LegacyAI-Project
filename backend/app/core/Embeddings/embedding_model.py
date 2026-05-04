import logging
# third-party libs are chatty at INFO level; suppress them here as well
for noisy in [
    "sentence_transformers",
    "sentence_transformers.SentenceTransformer",
    "transformers",
    "huggingface_hub",
    "httpx",
]:
    logging.getLogger(noisy).setLevel(logging.WARNING)

from sentence_transformers import SentenceTransformer
from typing import List
import numpy as np

logger = logging.getLogger(__name__)


class EmbeddingModel:

    def __init__(self, model_name: str = "sentence-transformers/all-MiniLM-L6-v2"):
        self.model = SentenceTransformer(model_name)

    def embed_text(self, text: str) -> np.ndarray:
        logger.debug("Embedding text of length %d", len(text))
        return self.model.encode([text], convert_to_numpy=True)[0]

    def embed_documents(self, texts: List[str]) -> np.ndarray:
        logger.debug("Embedding %d documents", len(texts))
        # Ensure we pass a list of plain Python strings to the encoder
        if isinstance(texts, np.ndarray):
            texts = texts.tolist()
        texts = [str(t) for t in texts]
        emb = self.model.encode(texts, convert_to_numpy=True)
        logger.debug("Embeddings array shape %s", getattr(emb, 'shape', None))
        return emb