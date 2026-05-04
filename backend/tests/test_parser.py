import json
from app.core.parser.cobol_parser import CobolParser


def test_parser_full():
    # decode as UTF-8; Windows defaults can insert stray characters
    with open("data/raw/PAYROLLSYS.cbl", encoding="utf-8") as f:
        code = f.read()

    parser = CobolParser(code)
    result = parser.parse()

    with open("parser_output.json", "w", encoding="utf-8") as out:
        json.dump(result, out, indent=4)

    assert result["program_id"] == "PAYROLLSYS"


def test_parser_regression_retrieval():
    """Regression test for RETRIEVAL.cbl (previously produced no paragraphs)."""
    with open("data/uploads/RETRIEVAL.cbl", encoding="utf-8") as f:
        code = f.read()
    parser = CobolParser(code)
    result = parser.parse()
    assert result.get("paragraphs"), "expected paragraphs to be extracted"