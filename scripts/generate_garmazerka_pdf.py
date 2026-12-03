import os
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
    HRFlowable,
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

FONT_REGULAR = "Arial"
FONT_BOLD = "Arial-Bold"
FONT_ITALIC = "Arial-Italic"

pdfmetrics.registerFont(TTFont("Arial", "C:/Windows/Fonts/arial.ttf"))
pdfmetrics.registerFont(TTFont("Arial-Bold", "C:/Windows/Fonts/arialbd.ttf"))
pdfmetrics.registerFont(TTFont("Arial-Italic", "C:/Windows/Fonts/ariali.ttf"))

PDF_PATH = os.path.join(
    os.path.dirname(__file__), "..", "public", "oferta-garmazerka-swiateczna-2026.pdf"
)


class BrandedCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        print(f"Total pages generated: {num_pages}")
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_decorations(num_pages)
            super().showPage()
        super().save()

    def draw_page_decorations(self, page_count):
        self.saveState()
        # Top banner line (Burgundy)
        self.setFillColor(colors.HexColor("#960C3F"))
        self.rect(0, A4[1] - 8, A4[0], 8, stroke=0, fill=1)

        # Gold accent line
        self.setFillColor(colors.HexColor("#D9A261"))
        self.rect(0, A4[1] - 11, A4[0], 3, stroke=0, fill=1)

        # Footer
        self.setFont(FONT_REGULAR, 8)
        self.setFillColor(colors.HexColor("#960C3F"))
        footer_text = (
            "Bistro Poleczka · Wrocław, ul. Stefana Jaracza 77B · "
            "kontakt@bistropoleczka.pl · tel. 71 880 87 08"
        )
        self.drawCentredString(A4[0] / 2.0, 18, footer_text)

        if page_count > 1:
            page_str = f"Strona {self._pageNumber} z {page_count}"
            self.drawRightString(A4[0] - 36, 18, page_str)
        self.restoreState()


def build_pdf():
    doc = SimpleDocTemplate(
        PDF_PATH,
        pagesize=A4,
        leftMargin=40,
        rightMargin=40,
        topMargin=32,
        bottomMargin=34,
    )

    styles = getSampleStyleSheet()

    primary_color = colors.HexColor("#960C3F")
    secondary_color = colors.HexColor("#CA5254")
    gold_color = colors.HexColor("#D9A261")
    dark_text = colors.HexColor("#2D151E")
    muted_text = colors.HexColor("#6B5B61")
    cream_bg = colors.HexColor("#FFFDF6")
    soft_border = colors.HexColor("#E8D8DD")

    title_style = ParagraphStyle(
        "DocTitle",
        parent=styles["Normal"],
        fontName=FONT_BOLD,
        fontSize=22,
        leading=26,
        textColor=primary_color,
        alignment=1,
        spaceAfter=2,
    )

    subtitle_style = ParagraphStyle(
        "DocSubtitle",
        parent=styles["Normal"],
        fontName=FONT_BOLD,
        fontSize=14,
        leading=18,
        textColor=secondary_color,
        alignment=1,
        spaceAfter=8,
    )

    deadline_style = ParagraphStyle(
        "DeadlineStyle",
        parent=styles["Normal"],
        fontName=FONT_BOLD,
        fontSize=10.5,
        leading=14,
        textColor=primary_color,
        alignment=1,
    )

    category_title = ParagraphStyle(
        "CatTitle",
        parent=styles["Normal"],
        fontName=FONT_BOLD,
        fontSize=11.5,
        leading=15,
        textColor=primary_color,
        spaceBefore=8,
        spaceAfter=4,
    )

    item_name_style = ParagraphStyle(
        "ItemName",
        parent=styles["Normal"],
        fontName=FONT_REGULAR,
        fontSize=9.5,
        leading=13,
        textColor=dark_text,
    )

    item_price_style = ParagraphStyle(
        "ItemPrice",
        parent=styles["Normal"],
        fontName=FONT_BOLD,
        fontSize=9.5,
        leading=13,
        textColor=primary_color,
        alignment=2,
    )

    contact_info_style = ParagraphStyle(
        "ContactInfo",
        parent=styles["Normal"],
        fontName=FONT_BOLD,
        fontSize=9.5,
        leading=13,
        textColor=primary_color,
        alignment=1,
        spaceBefore=4,
    )

    note_style = ParagraphStyle(
        "NoteStyle",
        parent=styles["Normal"],
        fontName=FONT_ITALIC,
        fontSize=8.5,
        leading=12,
        textColor=muted_text,
        alignment=1,
        spaceAfter=4,
    )

    categories = [
        (
            "Zupy i dania na ciepło",
            [
                ("1. Barszcz czerwony Wege", "34 zł / 1 l"),
                ("2. Gołąbki z pęczakiem, grzybami i wieprzowiną lub Wege", "18 zł / szt."),
                ("3. Krokiety z kapustą i grzybami", "13 zł / szt."),
                ("4. Krokiety z mięsem", "15 zł / szt."),
            ],
        ),
        (
            "Mięsa pieczone i pasztety",
            [
                ("5. Schab ze śliwką", "85 zł / kg"),
                ("6. Karkówka pieczona", "90 zł / kg"),
                ("7. Boczek rolowany", "80 zł / kg"),
                ("8. Pasztet", "foremka mała: 32 zł / 500 g<br/>foremka duża: 60 zł / kg"),
            ],
        ),
        (
            "Sałatki i dodatki",
            [
                ("9. Sałatka jarzynowa", "30 zł / 500 g"),
                ("10. Sałatka ziemniaczana", "32 zł / 500 g"),
                ("11. Sałatka ziemniaczana ze śledziem", "34 zł / 500 g"),
                ("12. Ćwikła", "16 zł / 200 g"),
            ],
        ),
        (
            "Śledzie i przystawki",
            [
                ("13. Śledzie w sosie śmietanowym", "42 zł / 500 g"),
                ("14. Śledzie z porem i orzechem włoskim", "46 zł / 500 g"),
                ("15. Śledzie z suszonymi pomidorami i czerwoną cebulą", "46 zł / 500 g"),
                ("16. Boczniaki a'la śledzie z suszonymi pomidorami i czerwoną cebulą", "36 zł / 400 g"),
            ],
        ),
    ]

    story = []

    story.append(Paragraph("Bistro Poleczka", title_style))
    story.append(
        Paragraph("Oferta Świąteczna 2026 — Garmażerka na wynos", subtitle_style)
    )

    # Highlighted deadline banner box
    deadline_table = Table(
        [[Paragraph("Zamów do 14.12 &nbsp;·&nbsp; Odbierz 23.12 do godziny 18:00", deadline_style)]],
        colWidths=[doc.width],
    )
    deadline_table.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, -1), cream_bg),
                ("BOX", (0, 0), (-1, -1), 1, gold_color),
                ("TOPPADDING", (0, 0), (-1, -1), 7),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 7),
            ]
        )
    )
    story.append(deadline_table)
    story.append(Spacer(1, 8))
    story.append(
        HRFlowable(
            width="100%",
            thickness=1.2,
            color=gold_color,
            spaceBefore=2,
            spaceAfter=4,
        )
    )

    for cat_title, items in categories:
        story.append(Paragraph(cat_title, category_title))
        rows = [
            [
                Paragraph(name, item_name_style),
                Paragraph(price, item_price_style),
            ]
            for name, price in items
        ]
        table = Table(rows, colWidths=[doc.width * 0.62, doc.width * 0.38])
        table.setStyle(
            TableStyle(
                [
                    ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
                    ("LEFTPADDING", (0, 0), (-1, -1), 6),
                    ("RIGHTPADDING", (0, 0), (-1, -1), 6),
                    ("TOPPADDING", (0, 0), (-1, -1), 4.5),
                    ("BOTTOMPADDING", (0, 0), (-1, -1), 4.5),
                    ("LINEBELOW", (0, 0), (-1, -2), 0.5, soft_border),
                    ("BOX", (0, 0), (-1, -1), 0.75, soft_border),
                    ("BACKGROUND", (0, 0), (-1, -1), colors.white),
                ]
            )
        )
        story.append(table)
        story.append(Spacer(1, 4))

    story.append(Spacer(1, 8))
    story.append(
        HRFlowable(
            width="100%",
            thickness=0.8,
            color=gold_color,
            spaceBefore=2,
            spaceAfter=6,
        )
    )
    story.append(
        Paragraph(
            "Odbiór osobisty w lokalu Bistro Poleczka, ul. Stefana Jaracza 77B, Wrocław.",
            note_style,
        )
    )
    story.append(
        Paragraph(
            "Zamówienia prosimy składać mailowo: <b>kontakt@bistropoleczka.pl</b> "
            "lub telefonicznie: <b>71 880 87 08</b>",
            contact_info_style,
        )
    )

    doc.build(story, canvasmaker=BrandedCanvas)
    print("PDF generated successfully:", PDF_PATH)


if __name__ == "__main__":
    build_pdf()
