import logging
import re
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors

logger = logging.getLogger(__name__)


def generate_pdf(text: str, output_path: str) -> None:
    """Generate clean, professional PDF from markdown-like text"""

    logger.debug("Generating styled PDF at %s", output_path)

    # Normalize dashes
    text = text.replace('\u2010', '-').replace('\u2011', '-').replace('\u2013', '-').replace('\u2014', '-')

    doc = SimpleDocTemplate(output_path, pagesize=letter)
    styles = getSampleStyleSheet()

    # 🔥 Styles
    title_style = ParagraphStyle(
        name="TitleStyle",
        parent=styles["Heading1"],
        fontSize=18,
        spaceAfter=12,
        textColor=colors.darkblue
    )

    heading_style = ParagraphStyle(
        name="HeadingStyle",
        parent=styles["Heading2"],
        fontSize=14,
        spaceAfter=8,
        textColor=colors.darkred
    )

    body_style = ParagraphStyle(
        name="BodyStyle",
        parent=styles["Normal"],
        fontSize=10,
        leading=14,
        spaceAfter=6
    )

    content = []

    # Title
    content.append(Paragraph("Legacy System Technical Analysis & Modernization Report", title_style))
    content.append(Spacer(1, 15))

    lines = text.split("\n")

    table_data = []
    in_table = False

    for line in lines:
        line = line.strip()

        if not line:
            if in_table:
                content.append(create_table(table_data))
                table_data = []
                in_table = False
            content.append(Spacer(1, 10))
            continue

        # ❌ Remove markdown symbols
        line = re.sub(r"\*\*|##|---", "", line).strip()

        # 📊 Detect table row (| col | col |)
        if "|" in line and line.count("|") >= 2:
            in_table = True
            row = [cell.strip() for cell in line.split("|") if cell.strip()]
            table_data.append(row)
            continue

        else:
            if in_table:
                content.append(create_table(table_data))
                table_data = []
                in_table = False

        # 🎯 Heading detection (1. 2. 3.)
        if re.match(r"^\d+\.", line):
            content.append(Paragraph(line, heading_style))

        # 🎯 Bold headings converted earlier
        elif line.isupper() or line.endswith(":"):
            content.append(Paragraph(line, heading_style))

        else:
            content.append(Paragraph(line, body_style))

    # If table at end
    if table_data:
        content.append(create_table(table_data))

    doc.build(content)

    logger.debug("PDF generation complete: %s", output_path)


def create_table(data):
    """Create styled table"""
    table = Table(data)

    table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.grey),
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
        ("GRID", (0, 0), (-1, -1), 0.5, colors.black),
        ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
        ("ALIGN", (0, 0), (-1, -1), "LEFT"),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
    ]))

    return table