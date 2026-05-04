import logging
import faiss
import numpy as np
import pickle
from typing import List, Dict
from pathlib import Path

logger = logging.getLogger(__name__)

class FAISSManager:
    """
    Handles FAISS index creation, saving,
    loading and similarity search.
    """

    def __init__(self, dimension: int, index_path: str = None, metadata_path: str = None):
        """
        dimension: size of embedding vectors
        index_path: optional path to save/load FAISS index
        metadata_path: optional path to save/load metadata
        """
        self.dimension = dimension
        self.index = faiss.IndexFlatL2(dimension)
        self.metadata_store = []
        self.index_path = Path(index_path) if index_path else None
        self.metadata_path = Path(metadata_path) if metadata_path else None
        logger.debug("FAISSManager initialized (dim=%d) index_path=%s metadata_path=%s", dimension, self.index_path, self.metadata_path)

        # Load existing index if paths exist
        if self.index_path and self.metadata_path:
            if self.index_path.exists() and self.metadata_path.exists():
                self.load(str(self.index_path), str(self.metadata_path))

    # ---------------------------------------
    # Add Embeddings
    # ---------------------------------------
    def add_embeddings(self, embeddings: List[List[float]], metadata: List[Dict], save: bool = False):
        """
        Add embeddings and metadata to the index.

        Args:
            embeddings: List of embedding vectors
            metadata: Corresponding metadata for each embedding
            save: If True, automatically save index after adding
        """
        logger.debug("Adding %d embeddings to index", len(embeddings))
        vectors = np.array(embeddings).astype("float32")
        self.index.add(vectors)
        self.metadata_store.extend(metadata)

        if save and self.index_path and self.metadata_path:
            logger.debug("Auto-saving index after add")
            self.save(str(self.index_path), str(self.metadata_path))

    # ---------------------------------------
    # Save Index
    # ---------------------------------------
    def save(self, index_path: str = None, metadata_path: str = None):
        """
        Save FAISS index and metadata to disk.
        """
        index_path = index_path or str(self.index_path)
        metadata_path = metadata_path or str(self.metadata_path)

        if not index_path or not metadata_path:
            raise ValueError("index_path and metadata_path must be provided to save the index.")

        logger.debug("Saving FAISS index to %s and metadata to %s", index_path, metadata_path)
        faiss.write_index(self.index, index_path)
        with open(metadata_path, "wb") as f:
            pickle.dump(self.metadata_store, f)

    # ---------------------------------------
    # Load Index
    # ---------------------------------------
    def load(self, index_path: str, metadata_path: str):
        """
        Load FAISS index and metadata from disk.
        """
        logger.debug("Loading FAISS index from %s and metadata from %s", index_path, metadata_path)
        self.index = faiss.read_index(index_path)
        with open(metadata_path, "rb") as f:
            self.metadata_store = pickle.load(f)

    # ---------------------------------------
    # Search
    # ---------------------------------------
    def search(self, query_vector, top_k=3):
        """
        Search for nearest embeddings in the FAISS index.
        """
        logger.debug("Index total vectors: %d", self.index.ntotal)
        logger.debug("Metadata length: %d", len(self.metadata_store))

        query_vector = np.array(query_vector).astype("float32")
        if len(query_vector.shape) == 1:
            query_vector = query_vector.reshape(1, -1)

        distances, indices = self.index.search(query_vector, top_k)

        results = []
        for idx in indices[0]:
            if idx == -1:
                continue
            if idx < len(self.metadata_store):
                results.append(self.metadata_store[idx])

        return results