# app/core/parser/dependency_extractor.py

'''from typing import Dict, List


class DependencyExtractor:
    """
    Builds system-level dependency model using:
    - COBOL parsed data
    - JCL parsed data
    """

    def __init__(self, cobol_data: Dict, jcl_data: Dict = None):
        self.cobol_data = cobol_data
        self.jcl_data = jcl_data

    # ----------------------------
    # Extract COBOL Dependencies
    # ----------------------------
    def extract_cobol_dependencies(self) -> Dict:
        dependencies = self.cobol_data.get("dependencies", {})

        return {
            "external_calls": dependencies.get("external_calls", []),
            "copybooks": dependencies.get("copybooks", []),
            "internal_paragraph_calls": dependencies.get("internal_performs", [])
        }

    # ----------------------------
    # Extract JCL Execution Dependencies
    # ----------------------------
    def extract_jcl_dependencies(self) -> List[str]:
        if not self.jcl_data:
            return []

        steps = self.jcl_data.get("steps", [])
        return [step["program"] for step in steps]

    # ----------------------------
    # Build Unified Dependency Model
    # ----------------------------
    def build_system_dependency_model(self) -> Dict:
        program_id = self.cobol_data.get("program_id")

        cobol_deps = self.extract_cobol_dependencies()
        jcl_programs = self.extract_jcl_dependencies()

        return {
            "program": program_id,
            "external_program_calls": cobol_deps["external_calls"],
            "copybooks_used": cobol_deps["copybooks"],
            "internal_paragraph_calls": cobol_deps["internal_paragraph_calls"],
            "executed_via_jcl": program_id in jcl_programs,
            "jcl_program_list": jcl_programs
        }'''

import re

def extract_dependencies(code_text):
    dependencies = {
        "program_calls": [],
        "copybooks": [],
        "files": []
    }

    # CALL statements
    dependencies["program_calls"] = re.findall(
        r"CALL\s+'([A-Z0-9-]+)'", code_text, re.IGNORECASE
    )

    # COPYBOOKS
    dependencies["copybooks"] = re.findall(
        r"COPY\s+([A-Z0-9-]+)", code_text, re.IGNORECASE
    )

    # FILES
    file_matches = re.findall(
        r"SELECT\s+([A-Z0-9-]+)\s+ASSIGN\s+TO\s+'([^']+)'",
        code_text,
        re.IGNORECASE
    )

    dependencies["files"] = file_matches

    return dependencies