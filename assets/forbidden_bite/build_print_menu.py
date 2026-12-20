"""Build the printable Forbidden Bite menu snapshot.

Requires Node.js and reportlab. The web print view always uses the current menu.
"""
from pathlib import Path
from datetime import datetime
from xml.sax.saxutils import escape
import json
import subprocess

from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import (
    BaseDocTemplate, Frame, PageTemplate, Paragraph, Spacer, KeepTogether,
    NextPageTemplate, PageBreak, Table, TableStyle,
)

ROOT = Path(__file__).resolve().parents[2]
ASSETS = ROOT / "assets" / "forbidden_bite"
OUTPUT = ASSETS / "forbidden-bite-print-menu.pdf"
MENU = json.loads((ASSETS / "menu.json").read_text(encoding="utf-8"))
NODE = """
const fs=require('node:fs'),vm=require('node:vm');
const window={setInterval(){},addEventListener(){}},document={addEventListener(){}};
vm.runInNewContext(fs.readFileSync(process.argv[1],'utf8'),{window,document,Date,Intl});
process.stdout.write(JSON.stringify(window.ForbiddenBiteMonthlyMenu.current()));
"""
MONTH = json.loads(subprocess.run(
    ["node", "-e", NODE, str(ASSETS / "monthly-menu.js")],
    check=True, capture_output=True, encoding="utf-8",
).stdout)
W, H = letter
JADE = colors.HexColor("#17483d")
GOLD = colors.HexColor("#967127")
INK = colors.HexColor("#302d27")
MUTED = colors.HexColor("#59584f")
RED = colors.HexColor("#963a31")
PALE = colors.HexColor("#f5eedc")
LINE = colors.HexColor("#d9cba9")
STAMP = datetime.now().strftime("%B %Y")

def style(name, font, size, leading, color, **kwargs):
    return ParagraphStyle(name, fontName=font, fontSize=size, leading=leading,
                          textColor=color, **kwargs)

BODY = style("body", "Times-Roman", 10.5, 14, INK)
SMALL = style("small", "Helvetica", 8.5, 11.5, MUTED)
NAME = style("name", "Helvetica-Bold", 10, 13, JADE)
PRICE = style("price", "Helvetica-Bold", 9, 12, GOLD, alignment=2)
HEAD = style("head", "Times-Bold", 17, 19, RED)
NOTE = style("note", "Times-Italic", 10, 13, MUTED)

def para(text, sty=BODY):
    return Paragraph(escape(str(text)), sty)

def chrome(canvas, doc, label):
    canvas.saveState()
    canvas.setStrokeColor(GOLD)
    canvas.setLineWidth(.8)
    canvas.line(42, H-42, W-42, H-42)
    canvas.setFont("Helvetica-Bold", 8)
    canvas.setFillColor(JADE)
    canvas.drawString(44, H-32, "FORBIDDEN BITE")
    canvas.setFont("Helvetica", 8)
    canvas.setFillColor(MUTED)
    canvas.drawRightString(W-44, H-32, label.upper())
    canvas.setStrokeColor(LINE)
    canvas.line(42, 40, W-42, 40)
    canvas.drawString(44, 27, "Fictional concept  |  Sample prices in USD  |  " + STAMP)
    canvas.drawRightString(W-44, 27, str(doc.page))
    canvas.restoreState()

def cover(canvas, doc):
    canvas.saveState()
    canvas.setStrokeColor(GOLD)
    canvas.setLineWidth(1.3)
    canvas.roundRect(28, 28, W-56, H-56, 17, stroke=1, fill=0)
    canvas.setStrokeColor(LINE)
    canvas.roundRect(36, 36, W-72, H-72, 12, stroke=1, fill=0)
    canvas.setFillColor(GOLD)
    canvas.setFont("Helvetica-Bold", 10)
    canvas.drawCentredString(W/2, H-125, "CHINESE COMFORT  |  SHARED TABLES")
    canvas.setFillColor(JADE)
    canvas.setFont("Times-Bold", 39)
    canvas.drawCentredString(W/2, H-192, "Forbidden Bite")
    canvas.setFillColor(RED)
    canvas.setFont("Times-Italic", 16)
    canvas.drawCentredString(W/2, H-223, "Big flavors, best shared.")
    canvas.setStrokeColor(GOLD)
    canvas.line(145, H-250, W-145, H-250)
    canvas.setFillColor(JADE)
    canvas.setFont("Helvetica-Bold", 10)
    canvas.drawString(92, H-296, "THE STORY BEHIND THE TABLE")
    story = ("In the fictional Forbidden Bite story, Lucas learned to cook beside his "
             "grandmother, who kept her best soup recipes in a worn notebook. One cold "
             "evening, Lucas shared a ginger broth with Daniel, a dumpling maker back "
             "from the market. Anya brought chrysanthemum tea, and friends stayed "
             "long after dinner. That first supper club grew into a table of noodles, "
             "dumplings, hot pots, seafood, and sweets.")
    p = Paragraph(escape(story), style("story", "Times-Roman", 14, 21, INK))
    _, height = p.wrap(W-184, 250)
    p.drawOn(canvas, 92, H-315-height)
    canvas.setFillColor(PALE)
    canvas.roundRect(80, 105, W-160, 88, 9, fill=1, stroke=0)
    canvas.setFillColor(JADE)
    canvas.setFont("Helvetica-Bold", 10)
    canvas.drawString(96, 165, "MENU SNAPSHOT")
    canvas.setFillColor(MUTED)
    canvas.setFont("Times-Roman", 11)
    canvas.drawString(96, 144, STAMP + "  |  Fictional menu, prices in USD")
    canvas.drawString(96, 126, "lwyz.org/projects/restaurant-menu-sheet.html")
    canvas.linkURL("https://www.lwyz.org/projects/restaurant-menu-sheet.html",
                   (94, 122, W-94, 137), relative=0, thickness=0)
    canvas.restoreState()

def menu_page(canvas, doc):
    chrome(canvas, doc, "Dining menu")

def games(canvas, doc):
    chrome(canvas, doc, "Table games")
    canvas.saveState()
    canvas.setFillColor(JADE)
    canvas.setFont("Times-Bold", 24)
    canvas.drawString(46, H-83, "Table games")
    canvas.setFillColor(MUTED)
    canvas.setFont("Times-Italic", 11)
    canvas.drawString(46, H-101, "A pencil and a partner are all you need.")
    x, top, cell = 47, H-151, 57
    canvas.setFillColor(JADE)
    canvas.setFont("Helvetica-Bold", 11)
    canvas.drawString(x, top+11, "MENU BINGO")
    labels = ["Dumpling","Spicy","Tea","Crunchy","Seafood","Hot pot","Greens","Noodles",
              "Sweet","Pork belly","Ginger","Rice bowl","Crab","Shared","Golden","Free"]
    for i, label in enumerate(labels):
        row, col = divmod(i, 4)
        left, bottom = x+col*cell, top-(row+1)*cell
        canvas.setStrokeColor(LINE)
        canvas.rect(left, bottom, cell, cell, fill=0, stroke=1)
        canvas.setFillColor(INK)
        canvas.setFont("Helvetica", 8)
        canvas.drawCentredString(left+cell/2, bottom+cell/2-3, label)
    canvas.setFillColor(MUTED)
    canvas.setFont("Times-Roman", 10)
    canvas.drawString(x, top-4*cell-15, "Mark dishes or flavors. Four in a row wins.")
    tx, ty, size = 345, top-155, 145
    canvas.setFillColor(JADE)
    canvas.setFont("Helvetica-Bold", 11)
    canvas.drawString(tx, top+11, "TIC-TAC-TOE")
    canvas.setStrokeColor(GOLD)
    for n in (1, 2):
        canvas.line(tx+n*size/3, ty, tx+n*size/3, ty+size)
        canvas.line(tx, ty+n*size/3, tx+size, ty+n*size/3)
    canvas.setFillColor(MUTED)
    canvas.setFont("Times-Roman", 10)
    canvas.drawString(tx, ty-15, "Take turns. Three in a row wins.")
    y = top-4*cell-63
    canvas.setFillColor(JADE)
    canvas.setFont("Helvetica-Bold", 11)
    canvas.drawString(47, y, "UNSCRAMBLE THE MENU")
    canvas.setFillColor(INK)
    canvas.setFont("Helvetica", 10)
    for i, word in enumerate(["GNILPMUD","RACB","LEODNOS","AET","RKO P LYELB"]):
        canvas.drawString(47, y-20-i*18, word + "   __________________")
    canvas.setFillColor(JADE)
    canvas.setFont("Helvetica-Bold", 11)
    canvas.drawString(345, y, "BUILD A HOT POT")
    canvas.setFillColor(INK)
    canvas.setFont("Times-Roman", 10)
    for i, line in enumerate(["Broth: ginger, tomato, mushroom, mala",
                              "Protein: crab, pork belly, beef, tofu",
                              "Greens: bok choy, napa, lotus root",
                              "Finish: glass noodles, udon, rice cakes",
                              "Name: __________________________"]):
        canvas.drawString(345, y-20-i*18, line)
    canvas.setFillColor(JADE)
    canvas.setFont("Helvetica-Bold", 11)
    canvas.drawString(47, 163, "CUT-OUT TABLE TRINKETS")
    canvas.setStrokeColor(GOLD)
    canvas.setDash(3, 3)
    canvas.roundRect(47, 94, 244, 56, 5, fill=0, stroke=1)
    canvas.roundRect(316, 94, 244, 56, 5, fill=0, stroke=1)
    canvas.setDash()
    canvas.setFillColor(RED)
    canvas.setFont("Times-Italic", 11)
    canvas.drawCentredString(169, 126, "A fortune for the table")
    canvas.drawCentredString(438, 126, "Lucky dumpling token")
    canvas.setFillColor(MUTED)
    canvas.setFont("Helvetica", 8)
    canvas.drawCentredString(169, 109, "Good things are better shared.")
    canvas.drawCentredString(438, 109, "Cut out and keep as a souvenir.")
    canvas.setFillColor(MUTED)
    canvas.setFont("Helvetica", 8)
    canvas.drawString(47, 75, "Answers: Dumpling · Crab · Noodles · Tea · Pork Belly")
    canvas.restoreState()

def dish_parts(dish, width):
    price = "$" + format(dish["price"], "g")
    title = Table([[para(dish["name"], NAME), para(price, PRICE)]],
                  colWidths=[width-45, 45], hAlign="LEFT")
    title.setStyle(TableStyle([
        ("VALIGN", (0,0), (-1,-1), "TOP"),
        ("LEFTPADDING", (0,0), (-1,-1), 0),
        ("RIGHTPADDING", (0,0), (-1,-1), 0),
        ("TOPPADDING", (0,0), (-1,-1), 0),
        ("BOTTOMPADDING", (0,0), (-1,-1), 0),
    ]))
    parts = [title, Spacer(1, 3), para(dish.get("description", ""))]
    if dish.get("options"):
        parts += [Spacer(1, 3), para("Choices: " + " · ".join(dish["options"]), SMALL)]
    return parts + [Spacer(1, 11)]

def main():
    doc = BaseDocTemplate(str(OUTPUT), pagesize=letter, title="Forbidden Bite Menu",
                         author="Forbidden Bite", leftMargin=46, rightMargin=46)
    width = (W-92-24)/2
    cover_frame = Frame(46, 48, W-92, H-96, id="cover", showBoundary=0)
    frames = [Frame(46, 53, width, H-111, id="left", showBoundary=0,
                    leftPadding=0, rightPadding=0),
              Frame(46+width+24, 53, width, H-111, id="right", showBoundary=0,
                    leftPadding=0, rightPadding=0)]
    game_frame = Frame(46, 48, W-92, H-96, id="games", showBoundary=0)
    doc.addPageTemplates([
        PageTemplate(id="cover", frames=[cover_frame], onPage=cover),
        PageTemplate(id="menu", frames=frames, onPage=menu_page),
        PageTemplate(id="games", frames=[game_frame], onPage=games),
    ])
    story = [Spacer(1, 1), NextPageTemplate("menu"), PageBreak()]
    sections = [s for s in MENU["sections"] if s["name"] != "Limited-Time Deals"]
    sections += [
        {"name": MONTH["title"], "description": MONTH["intro"], "items": MONTH["monthlySpecialties"]},
        {"name": "Limited-Time Deals", "description": "Available in the current monthly edition.",
         "items": MONTH["limitedTimeDeals"]},
    ]
    offer = MENU["guest_offer"]
    story += [KeepTogether([para(offer["title"], HEAD), Spacer(1, 4),
                            para(offer["description"], NOTE), Spacer(1, 3),
                            para("Choose one: " + " · ".join(x["name"] for x in offer["choices"]), SMALL),
                            Spacer(1, 14)])]
    for section in sections:
        items = section["items"]
        if not items:
            continue
        intro = [para(section["name"], HEAD), Spacer(1, 4)]
        if section.get("description"):
            intro += [para(section["description"], NOTE), Spacer(1, 4)]
        story.append(KeepTogether(intro + dish_parts(items[0], width)))
        story.extend(KeepTogether(dish_parts(item, width)) for item in items[1:])
    story += [NextPageTemplate("games"), PageBreak(), Spacer(1, 1)]
    doc.build(story)
    print(OUTPUT)

if __name__ == "__main__":
    main()
