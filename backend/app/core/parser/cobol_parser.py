# app/core/parser/cobol_parser.py

import logging
import re
from typing import Dict, List, Tuple

logger = logging.getLogger(__name__)


class CobolParser:
    """
    Production-level COBOL parser for structural extraction,
    dependency analysis, and modernization support.
    """

    DIVISION_PATTERN = re.compile(r"^\s*(\w+\s+DIVISION\.)", re.MULTILINE)
    SECTION_PATTERN = re.compile(r"^\s*(\w[\w-]*\s+SECTION\.)", re.MULTILINE)
    PARAGRAPH_PATTERN = re.compile(r"^\s*(\w[\w-]*)\.\s*$", re.MULTILINE)

    CALL_PATTERN = re.compile(r"CALL\s+['\"]?([\w-]+)['\"]?")
    PERFORM_PATTERN = re.compile(r"PERFORM\s+([\w-]+)")
    COPY_PATTERN = re.compile(r"COPY\s+([\w-]+)")
    FILE_SELECT_PATTERN = re.compile(r"SELECT\s+([\w-]+)")
    FD_PATTERN = re.compile(r"FD\s+([\w-]+)")
    PROGRAM_ID_PATTERN = re.compile(r"PROGRAM-ID\.\s+([\w-]+)")

    def __init__(self, code_text: str):
        self.raw_code = code_text
        self.cleaned_code = self._preprocess(code_text)
        self.lines = self.cleaned_code.splitlines()

    # ----------------------------
    # STEP 1: Preprocessing
    # ----------------------------
    def _preprocess(self, code: str) -> str:
        """
        Cleans COBOL code:
        - Removes comment lines
        - Normalizes spacing
        - Converts to uppercase
        """
        # normalize unicode whitespace (e.g. NBSP) to regular space so regexes work
        code = code.replace("\u00A0", " ")
        # collapse other control characters if needed

        lines = code.splitlines()
        cleaned_lines = []

        for line in lines:
            # strip() will trim standard whitespace; after normalization the line may still
            # contain non-breaking spaces so we convert again
            stripped = line.strip()

            # Ignore comment lines starting with * (after stripping)
            if stripped.startswith("*"):
                continue

            # Ignore empty lines
            if not stripped:
                continue

            cleaned_lines.append(line.upper())

        result = "\n".join(cleaned_lines)
        logger.debug("Preprocessed to %d lines", len(cleaned_lines))
        return result

    # ----------------------------
    # STEP 2: Program Metadata
    # ----------------------------
    def extract_program_id(self) -> str:
        match = self.PROGRAM_ID_PATTERN.search(self.cleaned_code)
        pid = match.group(1) if match else None
        logger.debug("Extracted program id: %s", pid)
        return pid

    # ----------------------------
    # STEP 3: Division Extraction
    # ----------------------------
    def extract_divisions(self) -> Dict[str, str]:
        """
        Extracts each division as a full block.
        Returns:
        {
            "IDENTIFICATION DIVISION.": "...block text...",
            "DATA DIVISION.": "...block text..."
        }
        """
        divisions = {}
        matches = list(self.DIVISION_PATTERN.finditer(self.cleaned_code))

        for i, match in enumerate(matches):
            division_name = match.group(1)
            start = match.start()

            end = matches[i + 1].start() if i + 1 < len(matches) else len(self.cleaned_code)

            divisions[division_name] = self.cleaned_code[start:end].strip()

        logger.debug("Divisions found: %s", list(divisions.keys()))
        return divisions

    # ----------------------------
    # STEP 4: Section Extraction
    # ----------------------------
    def extract_sections(self) -> Dict[str, str]:
        sections = {}
        matches = list(self.SECTION_PATTERN.finditer(self.cleaned_code))

        for i, match in enumerate(matches):
            section_name = match.group(1)
            start = match.start()
            end = matches[i + 1].start() if i + 1 < len(matches) else len(self.cleaned_code)

            sections[section_name] = self.cleaned_code[start:end].strip()

        logger.debug("Sections found: %s", list(sections.keys()))
        return sections

    # ----------------------------
    # STEP 5: Paragraph Extraction
    # ----------------------------
    def extract_paragraphs(self) -> Dict[str, str]:
        """
        Extract paragraph blocks only inside PROCEDURE DIVISION.
        """
        paragraphs = {}
        proc_div = self._get_procedure_division()

        matches = list(self.PARAGRAPH_PATTERN.finditer(proc_div))

        for i, match in enumerate(matches):
            para_name = match.group(1)
            start = match.start()
            end = matches[i + 1].start() if i + 1 < len(matches) else len(proc_div)

            paragraphs[para_name] = proc_div[start:end].strip()

        logger.debug("Paragraphs found: %d", len(paragraphs))
        return paragraphs

    def _get_procedure_division(self) -> str:
        divisions = self.extract_divisions()
        for name, content in divisions.items():
            if "PROCEDURE DIVISION." in name:
                return content
        return ""

    # ----------------------------
    # STEP 6: Dependency Extraction
    # ----------------------------
    def extract_calls(self) -> List[str]:
        return list(set(self.CALL_PATTERN.findall(self.cleaned_code)))

    def extract_performs(self) -> List[str]:
        return list(set(self.PERFORM_PATTERN.findall(self.cleaned_code)))

    def extract_copybooks(self) -> List[str]:
        return list(set(self.COPY_PATTERN.findall(self.cleaned_code)))

    # ----------------------------
    # STEP 7: File Handling Extraction
    # ----------------------------
    def extract_files(self) -> Dict[str, List[str]]:
        return {
            "selected_files": list(set(self.FILE_SELECT_PATTERN.findall(self.cleaned_code))),
            "file_descriptions": list(set(self.FD_PATTERN.findall(self.cleaned_code)))
        }

    # ----------------------------
    # STEP 8: Working Storage Variables
    # ----------------------------
    def extract_working_storage(self) -> List[str]:
        ws_section = self.extract_sections().get("WORKING-STORAGE SECTION.", "")
        variables = re.findall(r"^\s*\d+\s+([\w-]+)", ws_section, re.MULTILINE)
        return variables

    # ----------------------------
    # STEP 9: Paragraph Call Mapping
    # ----------------------------
    def map_paragraph_dependencies(self) -> Dict[str, Dict]:
        """
        Map:
        {
            "MAIN-PARA": {
                "calls": [],
                "performs": []
            }
        }
        """
        paragraphs = self.extract_paragraphs()
        mapping = {}

        for name, content in paragraphs.items():
            mapping[name] = {
                "calls": self.CALL_PATTERN.findall(content),
                "performs": self.PERFORM_PATTERN.findall(content)
            }

        return mapping

    # ----------------------------
    # FINAL STRUCTURED OUTPUT
    # ----------------------------
    def parse(self) -> Dict:
        logger.debug("Starting parse of COBOL code")
        return {
            "program_id": self.extract_program_id(),
            "divisions": self.extract_divisions(),
            "sections": self.extract_sections(),
            "paragraphs": self.extract_paragraphs(),
            "dependencies": {
                "external_calls": self.extract_calls(),
                "internal_performs": self.extract_performs(),
                "copybooks": self.extract_copybooks(),
                "files": self.extract_files(),
                "paragraph_call_map": self.map_paragraph_dependencies()
            },
            "working_storage_variables": self.extract_working_storage()
        }