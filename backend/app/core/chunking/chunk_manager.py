# app/core/chunking/chunk_manager.py

import logging
from typing import Dict, List

logger = logging.getLogger(__name__)


class ChunkManager:
    """
    Converts parsed COBOL structure into semantic chunks
    for embedding and retrieval.
    """

    def __init__(self, parsed_data: Dict):
        self.parsed_data = parsed_data
        self.program_id = parsed_data.get("program_id")

    # ----------------------------------------
    # 1️⃣ Paragraph-Level Chunking (Primary)
    # ----------------------------------------
    def chunk_by_paragraph(self) -> List[Dict]:
        paragraphs = self.parsed_data.get("paragraphs", {})
        paragraph_dependencies = (
            self.parsed_data
            .get("dependencies", {})
            .get("paragraph_call_map", {})
        )

        chunks = []
        chunk_id = 0

        logger.info("Chunking is executing: %d paragraphs to process", len(paragraphs))
        for para_name, content in paragraphs.items():

            calls = paragraph_dependencies.get(para_name, {}).get("calls", [])
            performs = paragraph_dependencies.get(para_name, {}).get("performs", [])

            metadata = {
                "program_id": self.program_id,
                "chunk_type": "paragraph",
                "paragraph_name": para_name,
                "calls": calls,
                "performs": performs
            }

            # 🔥 Semantic Enrichment Layer
            enriched_content = f"""
    Program ID: {self.program_id}

    Paragraph Name: {para_name}

    Business Context:
    This paragraph contains business logic related to {para_name.replace('-', ' ').lower()}.

    Dependencies:
    Calls Programs: {', '.join(calls) if calls else 'None'}
    Performs Paragraphs: {', '.join(performs) if performs else 'None'}

    COBOL Code:
    {content.strip()}
    """

            chunks.append({
                "chunk_id": chunk_id,
                "type": "paragraph",
                "name": para_name,
                "content": enriched_content.strip(),
                "metadata": metadata
            })

            chunk_id += 1

        return chunks

    # ----------------------------------------
    # 2️⃣ Division-Level Chunking (Secondary)
    # ----------------------------------------
    def chunk_by_division(self) -> List[Dict]:
        divisions = self.parsed_data.get("divisions", {})

        chunks = []
        chunk_id = 0

        logger.debug("Creating division chunks (%d)", len(divisions))
        for division_name, content in divisions.items():
            chunks.append({
                "chunk_id": chunk_id,
                "type": "division",
                "name": division_name,
                "content": content.strip(),
                "metadata": {
                    "program_id": self.program_id,
                    "chunk_type": "division"
                }
            })

            chunk_id += 1

        return chunks

    # ----------------------------------------
    # 3️⃣ Working Storage Chunk
    # ----------------------------------------
    def chunk_working_storage(self) -> Dict:
        variables = self.parsed_data.get("working_storage_variables", [])

        return {
            "chunk_id": -1,
            "type": "working_storage",
            "name": "WORKING-STORAGE",
            "content": "\n".join(variables),
            "metadata": {
                "program_id": self.program_id,
                "chunk_type": "working_storage"
            }
        }

    # ----------------------------------------
    # 4️⃣ Unified Chunk Creation
    # ----------------------------------------
    def create_chunks(self) -> List[Dict]:
        logger.info("Chunking workflow starting")
        chunks = []

        # Primary chunks: Paragraphs
        para_chunks = self.chunk_by_paragraph()
        logger.debug("Paragraph chunks returned: %d", len(para_chunks))
        chunks.extend(para_chunks)

        # Secondary chunks: Divisions
        div_chunks = self.chunk_by_division()
        logger.debug("Division chunks returned: %d", len(div_chunks))
        chunks.extend(div_chunks)

        # Add working storage
        ws = self.chunk_working_storage()
        logger.debug("Working storage chunk size lines: %d", len(ws.get("content","").splitlines()))
        chunks.append(ws)

        return chunks