import os
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

from app.main import app
from app.services.rag_service import RAGService


client = TestClient(app)


@pytest.fixture(autouse=True)
def cleanup_paths(tmp_path, monkeypatch):
    """Ensure that uploads and output directories are isolated during tests.

    We monkeypatch the module constants so the test run does not touch the
    real "data" tree and can clean up afterwards.  The temporary directories
    are automatically removed by pytest.  The fixture returns the two paths
    so individual tests can make assertions about them.
    """
    uploads = tmp_path / "uploads"
    output = tmp_path / "docs"
    uploads.mkdir()
    output.mkdir()

    monkeypatch.setattr("app.api.upload.UPLOAD_DIR", uploads)
    monkeypatch.setattr("app.api.upload.OUTPUT_DIR", output)

    return uploads, output


def test_summarize_endpoint(cleanup_paths, monkeypatch):
    uploads, output = cleanup_paths

    # stub out expensive operations
    monkeypatch.setattr(RAGService, "build_index_from_file", lambda self, path: None)
    monkeypatch.setattr(RAGService, "summarize", lambda self: "Generated summary text")

    sample = b"IDENTIFICATION DIVISION.\nPROGRAM-ID. TEST.\n."
    response = client.post(
        "/summarize",
        files={"file": ("test.cbl", sample, "text/plain")},
    )

    assert response.status_code == 200
    # PDF file begins with the PDF header
    assert response.content.startswith(b"%PDF")

    # verify the file was created in the monkeypatched output directory
    output_pdf = output / "test.cbl_summary.pdf"
    assert output_pdf.exists()
