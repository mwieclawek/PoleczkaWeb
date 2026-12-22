import os
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    PageBreak,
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
    os.path.dirname(__file__), "..", "public", "oferta-okolicznosciowa-2026-2027.pdf"
)


class NumberedCanvas(canvas.Canvas):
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

        page_str = f"Strona {self._pageNumber} z {page_count}"
        self.drawRightString(A4[0] - 36, 18, page_str)
        self.restoreState()


def build_pdf():
    doc = SimpleDocTemplate(
        PDF_PATH,
        pagesize=A4,
        leftMargin=36,
        rightMargin=36,
        topMargin=28,
        bottomMargin=30,
    )

    styles = getSampleStyleSheet()

    primary_color = colors.HexColor("#960C3F")
    secondary_color = colors.HexColor("#CA5254")
    gold_color = colors.HexColor("#D9A261")
    dark_text = colors.HexColor("#2D151E")
    muted_text = colors.HexColor("#6B5B61")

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
        fontSize=15,
        leading=18,
        textColor=secondary_color,
        alignment=1,
        spaceAfter=6,
    )

    group_info_style = ParagraphStyle(
        "GroupInfo",
        parent=styles["Normal"],
        fontName=FONT_ITALIC,
        fontSize=8.5,
        leading=11,
        textColor=muted_text,
        alignment=1,
        spaceAfter=4,
    )

    pkg_header_style = ParagraphStyle(
        "PkgHeader",
        parent=styles["Normal"],
        fontName=FONT_BOLD,
        fontSize=14,
        leading=17,
        textColor=primary_color,
        spaceAfter=2,
    )

    pkg_meta_style = ParagraphStyle(
        "PkgMeta",
        parent=styles["Normal"],
        fontName=FONT_BOLD,
        fontSize=10.5,
        leading=13,
        textColor=gold_color,
        spaceAfter=4,
    )

    category_title = ParagraphStyle(
        "CatTitle",
        parent=styles["Normal"],
        fontName=FONT_BOLD,
        fontSize=9.8,
        leading=12,
        textColor=primary_color,
        spaceBefore=4,
        spaceAfter=1,
    )

    category_rule = ParagraphStyle(
        "CatRule",
        parent=styles["Normal"],
        fontName=FONT_ITALIC,
        fontSize=8.2,
        leading=10,
        textColor=muted_text,
        spaceAfter=1.5,
    )

    item_style = ParagraphStyle(
        "ItemStyle",
        parent=styles["Normal"],
        fontName=FONT_REGULAR,
        fontSize=8.3,
        leading=9.9,
        textColor=dark_text,
        leftIndent=10,
        firstLineIndent=-10,
    )

    item_style_compact = ParagraphStyle(
        "ItemStyleCompact",
        parent=styles["Normal"],
        fontName=FONT_REGULAR,
        fontSize=7.9,
        leading=9.1,
        textColor=dark_text,
        leftIndent=10,
        firstLineIndent=-10,
    )

    category_title_compact = ParagraphStyle(
        "CatTitleCompact",
        parent=styles["Normal"],
        fontName=FONT_BOLD,
        fontSize=9.2,
        leading=11,
        textColor=primary_color,
        spaceBefore=2.5,
        spaceAfter=0.5,
    )

    category_rule_compact = ParagraphStyle(
        "CatRuleCompact",
        parent=styles["Normal"],
        fontName=FONT_ITALIC,
        fontSize=7.8,
        leading=9.4,
        textColor=muted_text,
        spaceAfter=1,
    )

    contact_info_style = ParagraphStyle(
        "ContactInfo",
        parent=styles["Normal"],
        fontName=FONT_BOLD,
        fontSize=9,
        leading=12,
        textColor=primary_color,
        alignment=1,
        spaceBefore=4,
    )

    packages = [
        {
            "name": "Opcja A",
            "subtitle": "Uroczysty obiad serwowany na talerzach",
            "price": "170 zł / os.",
            "duration": "2,5–3,5 h",
            "compact": False,
            "categories": [
                (
                    "Zupa",
                    "Wybierz 1 – serwowana w wazie:",
                    [
                        "1) Rosół z naleśnikiem razowym lub makaronem",
                        "2) Krem z białych warzyw z grzankami",
                    ],
                ),
                (
                    "Dania główne",
                    "Wybierz 1 – serwowane na talerzach:",
                    [
                        "1) Pieczeń wieprzowa w sosie z kluskami śląskimi",
                        "2) Filet z kurczaka w płatkach kukurydzianych z pieczonymi ziemniakami",
                        "3) Schabowy z ziemniakami z koperkiem",
                        "4) Dorsz w sosie porowym z kremową kaszą pęczak",
                    ],
                ),
                (
                    "Dodatki",
                    "Wybierz 3 – serwowane w miskach:",
                    [
                        "1) Buraczki z cebulką",
                        "2) Surówka z kiszonej kapusty",
                        "3) Surówka z pora, marchewki i jabłka",
                        "4) Colesław biały",
                        "5) Colesław czerwony",
                        "6) Marchewka z groszkiem",
                        "7) Warzywa na gorąco z emulsją maślaną",
                    ],
                ),
                (
                    "Deser",
                    "Wybierz 1 – serwowany na talerzach:",
                    [
                        "1) Owoce pod kruszonką",
                        "2) Sernik",
                        "3) Szarlotka z lodami",
                    ],
                ),
                (
                    "Napoje",
                    "W cenie pakietu (możliwość alkoholu – piwo i wino – po uzgodnieniu):",
                    [
                        "• Woda",
                        "• Kawa",
                        "• Herbata",
                    ],
                ),
            ],
        },
        {
            "name": "Opcja B",
            "subtitle": "Przystawka, obiad na paterach i domowe ciasta",
            "price": "190 zł / os.",
            "duration": "3–4 h",
            "compact": False,
            "categories": [
                (
                    "Przystawka",
                    "Wybierz 1 szt. – serwowana na porcje:",
                    [
                        "1) Tatar ze śledzia z musztardą francuską, jabłkiem i rzodkiewką",
                        "2) Wytrawna tarta z szalotką, kozim serem, tymiankiem i miodem",
                        "3) Sałatka Cezar",
                    ],
                ),
                (
                    "Zupa",
                    "Wybierz 1 – serwowana w wazie:",
                    [
                        "1) Rosół z naleśnikiem razowym lub makaronem",
                        "2) Krem z białych warzyw z grzankami",
                    ],
                ),
                (
                    "Dania mięsne",
                    "Wybierz 2 – serwowane na paterach:",
                    [
                        "1) Pieczeń wieprzowa w sosie",
                        "2) Filet z kurczaka w płatkach kukurydzianych",
                        "3) Schabowy",
                        "4) Dorsz w sosie porowym",
                        "5) Rolada Śląska",
                        "6) De Volaille",
                    ],
                ),
                (
                    "Dodatki skrobiowe",
                    "Wybierz 2 – serwowane na paterach:",
                    [
                        "1) Kluski śląskie",
                        "2) Pieczone ziemniaki",
                        "3) Puree ziemniaczane",
                        "4) Kremowe kaszotto",
                        "5) Frytki",
                    ],
                ),
                (
                    "Dodatki",
                    "Wybierz 3 – serwowane w miskach:",
                    [
                        "1) Buraczki z cebulką",
                        "2) Buraczki zasmażane",
                        "3) Surówka z kiszonej kapusty",
                        "4) Surówka z pora, marchewki i jabłka",
                        "5) Colesław biały",
                        "6) Colesław czerwony",
                        "7) Marchewka z groszkiem",
                        "8) Sałatka zielona z winegretem",
                        "9) Warzywa na gorąco z emulsją maślaną",
                        "10) Grillowane warzywa",
                    ],
                ),
                (
                    "Ciasto",
                    "Wybierz 2 – serwowane na paterach:",
                    [
                        "1) Sernik",
                        "2) Brownie",
                        "3) Drożdżówka z owocami i kruszonką",
                        "4) Szarlotka",
                        "5) Marchewkowe",
                    ],
                ),
                (
                    "Napoje",
                    "W cenie pakietu (możliwość alkoholu – piwo i wino – po uzgodnieniu):",
                    [
                        "• Woda",
                        "• Kawa",
                        "• Herbata",
                        "• Kompot",
                    ],
                ),
            ],
        },
        {
            "name": "Opcja C",
            "subtitle": "Pełne przyjęcie z finger food i zakąskami",
            "price": "210 zł / os.",
            "duration": "4–5 h",
            "compact": True,
            "categories": [
                (
                    "Zupa",
                    "Wybierz 1 – serwowana w wazie:",
                    [
                        "1) Rosół z naleśnikiem razowym lub makaronem",
                        "2) Krem z białych warzyw z grzankami",
                        "3) Krem z zielonych szparagów",
                    ],
                ),
                (
                    "Dania mięsne",
                    "Wybierz 2 – serwowane na paterach:",
                    [
                        "1) Pieczeń wieprzowa w sosie",
                        "2) Filet z kurczaka w płatkach kukurydzianych",
                        "3) Schabowy",
                        "4) Dorsz w sosie porowym",
                        "5) Rolada Śląska",
                        "6) De Volaille",
                    ],
                ),
                (
                    "Dodatki skrobiowe",
                    "Wybierz 2 – serwowane na paterach:",
                    [
                        "1) Kluski śląskie",
                        "2) Pieczone ziemniaki",
                        "3) Puree ziemniaczane",
                        "4) Kremowe kaszotto",
                        "5) Frytki",
                    ],
                ),
                (
                    "Dodatki",
                    "Wybierz 3 – serwowane w miskach:",
                    [
                        "1) Buraczki z cebulką",
                        "2) Buraczki zasmażane",
                        "3) Surówka z kiszonej kapusty",
                        "4) Surówka z pora, marchewki i jabłka",
                        "5) Colesław biały",
                        "6) Colesław czerwony",
                        "7) Sałatka zielona z winegretem",
                        "8) Marchewka z groszkiem",
                        "9) Warzywa na gorąco z emulsją maślaną",
                        "10) Grillowane warzywa",
                    ],
                ),
                (
                    "Ciasto",
                    "Wybierz 2 – serwowane na paterach:",
                    [
                        "1) Sernik",
                        "2) Brownie",
                        "3) Drożdżówka z owocami i kruszonką",
                        "4) Szarlotka",
                        "5) Marchewkowe",
                    ],
                ),
                (
                    "Finger food",
                    "Wybierz 3 szt. – serwowane na paterach:",
                    [
                        "1) Krokieciki z serem bursztyn na dipie ziołowym",
                        "2) Faszerowane daktyle pieczone w boczku",
                        "3) Tartaletki z serkiem śmietankowym i glazurowaną rzodkiewką",
                        "4) Tartaletki z gruszką i serem z niebieską pleśnią",
                        "5) Koreczki z camembertem i figą",
                        "6) Kulki twarogowe z burakiem i orzechem włoskim",
                        "7) Sakiewki z ciasta filo z camembertem i pesto pietruszkowym",
                        "8) Sakiewki z ciasta filo z karmelizowaną cebulą i serem z niebieską pleśnią",
                    ],
                ),
                (
                    "Zakąski",
                    "Wybierz 2 szt. – serwowane na paterach:",
                    [
                        "1) Tabbouleh",
                        "2) Sałatka z pieczonym kurczakiem i selerem naciowym",
                        "3) Sałatka z makaronem orzo, pesto i suszonymi pomidorami",
                        "4) Caprese",
                        "5) Sałatka jarzynowa",
                        "6) Sałatka ziemniaczana",
                        "7) Sałata z octem i śmietaną",
                        "8) Zielona sałatka z winegretem",
                    ],
                ),
                (
                    "Napoje",
                    "W cenie pakietu (możliwość alkoholu – piwo i wino – po uzgodnieniu):",
                    [
                        "• Woda z cytryną",
                        "• Kawa",
                        "• Herbata",
                        "• Kompot",
                    ],
                ),
            ],
        },
    ]

    story = []

    for idx, pkg in enumerate(packages):
        if idx == 0:
            story.append(Paragraph("Bistro Poleczka", title_style))
            story.append(Paragraph("Oferta Okolicznościowa 2026/2027", subtitle_style))
            story.append(
                Paragraph(
                    "Przyjęcia rodzinne i firmowe: chrzciny, komunie, urodziny, rocznice oraz spotkania biznesowe.",
                    group_info_style,
                )
            )
            story.append(
                HRFlowable(
                    width="100%",
                    thickness=1.5,
                    color=gold_color,
                    spaceBefore=2,
                    spaceAfter=8,
                )
            )
        else:
            story.append(PageBreak())

        story.append(Paragraph(f"{pkg['name']} - {pkg['subtitle']}", pkg_header_style))
        story.append(
            Paragraph(
                f"Cena: <b>{pkg['price']}</b> &nbsp;|&nbsp; Czas trwania: <b>{pkg['duration']}</b>",
                pkg_meta_style,
            )
        )
        if idx > 0:
            story.append(
                HRFlowable(
                    width="100%",
                    thickness=1,
                    color=gold_color,
                    spaceBefore=0,
                    spaceAfter=4,
                )
            )

        c_title = category_title_compact if pkg["compact"] else category_title
        c_rule = category_rule_compact if pkg["compact"] else category_rule
        i_style = item_style_compact if pkg["compact"] else item_style

        for title, rule, items in pkg["categories"]:
            story.append(Paragraph(title, c_title))
            story.append(Paragraph(rule, c_rule))
            for item in items:
                story.append(Paragraph(item, i_style))

        if idx == len(packages) - 1:
            story.append(Spacer(1, 6))
            story.append(
                HRFlowable(
                    width="100%",
                    thickness=0.8,
                    color=gold_color,
                    spaceBefore=2,
                    spaceAfter=4,
                )
            )
            story.append(
                Paragraph(
                    "W celu zapytania o dostępność terminu lub rezerwacji prosimy o kontakt mailowy: "
                    "<b>kontakt@bistropoleczka.pl</b> lub telefoniczny: <b>71 880 87 08</b>",
                    contact_info_style,
                )
            )

    doc.build(story, canvasmaker=NumberedCanvas)
    print("PDF generated successfully:", PDF_PATH)


if __name__ == "__main__":
    build_pdf()
