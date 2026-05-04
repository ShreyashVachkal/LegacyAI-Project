# app/core/parser/jcl_parser.py

import logging
import re
from typing import Dict, List

logger = logging.getLogger(__name__)


class JCLParser:
    """
    Parses JCL files to extract:
    - Job name
    - Execution steps
    - Programs executed
    - Dataset references
    """

    JOB_PATTERN = re.compile(r"//(\w+)\s+JOB")
    EXEC_PATTERN = re.compile(r"//(\w+)\s+EXEC\s+PGM=([\w-]+)")
    DD_PATTERN = re.compile(r"//\w+\s+DD\s+DSN=([\w\.\-]+)")

    def __init__(self, jcl_text: str):
        self.raw_text = jcl_text
        self.cleaned_text = self._preprocess(jcl_text)

    def _preprocess(self, text: str) -> str:
        logger.debug("Preprocessing JCL text (%d bytes)", len(text))
        lines = text.splitlines()
        cleaned = []

        for line in lines:
            stripped = line.strip()
            if not stripped:
                continue
            cleaned.append(stripped.upper())

        return "\n".join(cleaned)

    # ----------------------------
    # Extract Job Name
    # ----------------------------
    def extract_job_name(self) -> str:
        match = self.JOB_PATTERN.search(self.cleaned_text)
        job = match.group(1) if match else None
        logger.debug("Extracted job name: %s", job)
        return job

    # ----------------------------
    # Extract Execution Steps
    # ----------------------------
    def extract_steps(self) -> List[Dict]:
        steps = []

        matches = self.EXEC_PATTERN.findall(self.cleaned_text)

        logger.debug("Found %d execution steps", len(matches))
        for step_name, program_name in matches:
            steps.append({
                "step_name": step_name,
                "program": program_name
            })

        return steps

    # ----------------------------
    # Extract Dataset Names
    # ----------------------------
    def extract_datasets(self) -> List[str]:
        return list(set(self.DD_PATTERN.findall(self.cleaned_text)))

    # ----------------------------
    # Final Structured Output
    # ----------------------------
    def parse(self) -> Dict:
        result = {
            "job_name": self.extract_job_name(),
            "steps": self.extract_steps(),
            "datasets": self.extract_datasets()
        }
        logger.debug("JCL parse complete: %s", result)
        return result