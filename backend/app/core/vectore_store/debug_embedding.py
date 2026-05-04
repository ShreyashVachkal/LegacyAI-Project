# app/core/vector_store/debug_embedding.py

import json
from app.core.parser.cobol_parser import CobolParser
from app.core.chunking.chunk_manager import ChunkManager
from app.core.Embeddings.embedding_model import EmbeddingModel
from app.core.vectore_store.faiss_manager import FAISSManager
import time




# 1️⃣ Load COBOL file
with open("data/raw/PAYROLLSYS.cbl") as f:
    code = f.read()

# 2️⃣ Parse
parser = CobolParser(code)
parsed = parser.parse()

# 3️⃣ Chunk
chunk_manager = ChunkManager(parsed)
chunks = chunk_manager.chunk_by_paragraph()
print(f"Total Paragraph Chunks: {len(chunks)}")
texts = [chunk["content"] for chunk in chunks]
metadata = chunks
# 4️⃣ Embed


start = time.time()

embedding_model = EmbeddingModel()
embeddings = embedding_model.embed_documents(texts)

end = time.time()

print(f"Embedding Time: {round(end - start, 2)} seconds")




# 5️⃣ Initialize FAISS
dimension = len(embeddings[0])
faiss_manager = FAISSManager(dimension)

faiss_manager.add_embeddings(embeddings, metadata)

# 6️⃣ Test Search
query = "calculate gross pay"
query_vector = embedding_model.embed_text(query)

results = faiss_manager.search(query_vector, top_k=3)

print("\nTop Results:\n")
for r in results:
    print("\nParagraph:", r["name"])
    print("Content Preview:", r["content"][:200])