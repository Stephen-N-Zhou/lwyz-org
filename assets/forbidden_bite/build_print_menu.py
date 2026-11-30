"""Build the current Forbidden Bite printable menu PDF from menu.json."""
from pathlib import Path
import json
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import inch
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.platypus import Paragraph
from reportlab.pdfgen import canvas

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / "assets" / "forbidden_bite" / "menu.json"
OUTPUT = ROOT / "assets" / "forbidden_bite" / "forbidden-bite-print-menu.pdf"
MENU = json.loads(DATA.read_text(encoding="utf-8"))
W, H = letter
JADE = colors.HexColor("#17483d")
DEEP = colors.HexColor("#10352f")
GOLD = colors.HexColor("#b48d3e")
PALE = colors.HexColor("#f7f1e4")
PAPER = colors.HexColor("#fffdf8")
INK = colors.HexColor("#302d27")
MUTED = colors.HexColor("#716b60")
RED = colors.HexColor("#a84937")

styles = {
    "body": ParagraphStyle("body", fontName="Times-Roman", fontSize=8.2, leading=10.7, textColor=MUTED, spaceAfter=0),
    "small": ParagraphStyle("small", fontName="Helvetica", fontSize=7.1, leading=9.1, textColor=MUTED),
    "story": ParagraphStyle("story", fontName="Times-Roman", fontSize=11.4, leading=17, textColor=INK, alignment=TA_LEFT),
    "center": ParagraphStyle("center", fontName="Times-Roman", fontSize=10, leading=14, textColor=MUTED, alignment=TA_CENTER),
    "game": ParagraphStyle("game", fontName="Times-Roman", fontSize=9, leading=12, textColor=MUTED),
}

def para(c, text, x, top, width, style, max_height=300):
    p = Paragraph(text, style)
    _, h = p.wrap(width, max_height)
    p.drawOn(c, x, top - h)
    return h

def ornament(c, x, y, scale=1):
    c.saveState(); c.setStrokeColor(GOLD); c.setLineWidth(1.1 * scale)
    c.circle(x, y, 13 * scale, stroke=1, fill=0)
    c.setFillColor(GOLD); c.circle(x, y, 2.4 * scale, stroke=0, fill=1)
    for ang in range(0, 360, 45):
        import math
        a = math.radians(ang); r1, r2 = 4 * scale, 10 * scale
        c.line(x + math.cos(a)*r1, y + math.sin(a)*r1, x + math.cos(a)*r2, y + math.sin(a)*r2)
    c.restoreState()

def lantern(c, x, y, s=1):
    c.saveState(); c.setStrokeColor(GOLD); c.setFillColor(colors.HexColor("#f3dfaa")); c.setLineWidth(1.2*s)
    c.line(x, y+31*s, x, y+24*s); c.ellipse(x-13*s, y-1*s, x+13*s, y+25*s, stroke=1, fill=1)
    c.line(x-9*s, y+3*s, x+9*s, y+3*s); c.line(x-11*s, y+21*s, x+11*s, y+21*s)
    c.line(x, y-1*s, x, y-9*s); c.line(x-5*s, y-9*s, x+5*s, y-9*s)
    c.restoreState()

def chrome(c, page, label):
    c.saveState()
    c.setFillColor(PAPER); c.rect(0, 0, W, H, stroke=0, fill=1)
    c.setStrokeColor(GOLD); c.setLineWidth(.7); c.line(42, H-42, W-42, H-42)
    c.setFillColor(JADE); c.setFont("Helvetica-Bold", 8); c.drawString(44, H-32, "FORBIDDEN BITE")
    c.setFillColor(MUTED); c.setFont("Helvetica", 7); c.drawRightString(W-44, H-32, label.upper())
    c.setStrokeColor(colors.HexColor("#e5dcc9")); c.line(42, 39, W-42, 39)
    c.setFillColor(MUTED); c.setFont("Helvetica", 7); c.drawString(44, 27, "FICTIONAL RESTAURANT CONCEPT  ·  SAMPLE PRICES IN USD")
    c.drawRightString(W-44, 27, f"{page:02d}")
    c.restoreState()

def section(c, title, items, x, top, width, note=None, accent=JADE, compact=False):
    c.saveState()
    c.setStrokeColor(GOLD); c.setLineWidth(1.2); c.line(x, top-3, x+width, top-3)
    c.setFillColor(accent); c.setFont("Helvetica-Bold", 10 if compact else 11)
    c.drawString(x, top-17, title.upper())
    y = top-25
    if note:
        y -= para(c, escape(note), x, y, width, styles["small"], 60) + 5
    for item in items:
        name = item["name"]; price = f"${item['price']:g}"
        desc = item.get("description", "")
        name_style = ParagraphStyle("dish", fontName="Helvetica-Bold", fontSize=8.3 if compact else 8.6, leading=10.2, textColor=INK)
        price_w = stringWidth(price, "Helvetica-Bold", 8.1)
        name_h = para(c, escape(name), x, y, width-price_w-9, name_style, 45)
        c.setFillColor(GOLD); c.setFont("Helvetica-Bold", 8.1); c.drawRightString(x+width, y-8.1, price)
        y -= max(11, name_h) + 1.2
        if desc:
            y -= para(c, escape(desc), x, y, width, styles["body"], 90) + 3.5
        else:
            y -= 4
        c.setStrokeColor(colors.HexColor("#e8e0d0")); c.setLineWidth(.35); c.line(x, y+1, x+width, y+1)
    c.restoreState()
    return y-10

def game_card(c, x, top, width, title, desc, detail):
    h = 128
    c.saveState(); c.setFillColor(colors.HexColor("#fffaf0")); c.setStrokeColor(colors.HexColor("#ddd0b2")); c.roundRect(x, top-h, width, h, 10, fill=1, stroke=1)
    c.setFillColor(JADE); c.setFont("Helvetica-Bold", 12); c.drawString(x+13, top-23, title)
    para(c, escape(desc), x+13, top-34, width-26, styles["game"], 58)
    c.setFillColor(GOLD); c.setFont("Helvetica-Bold", 7); c.drawString(x+13, top-105, detail.upper())
    c.restoreState()

def cover(c):
    c.setFillColor(PAPER); c.rect(0, 0, W, H, stroke=0, fill=1)
    c.setStrokeColor(GOLD); c.setLineWidth(1.2); c.roundRect(28, 28, W-56, H-56, 18, stroke=1, fill=0)
    c.setStrokeColor(colors.HexColor("#e5d7b8")); c.setLineWidth(.6); c.roundRect(36, 36, W-72, H-72, 14, stroke=1, fill=0)
    for x,y in [(56,H-58),(W-56,H-58),(56,58),(W-56,58)]: ornament(c,x,y,.72)
    lantern(c, W/2, H-145, 1.8)
    c.setFillColor(GOLD); c.setFont("Helvetica-Bold", 9); c.drawCentredString(W/2, H-204, "THE FORBIDDEN BITE TABLE")
    c.setFillColor(JADE); c.setFont("Times-Bold", 36); c.drawCentredString(W/2, H-252, "FORBIDDEN BITE")
    c.setFillColor(RED); c.setFont("Times-Italic", 14); c.drawCentredString(W/2, H-279, "A menu made for passing around")
    c.setStrokeColor(GOLD); c.line(130,H-305,W-130,H-305)
    para(c, "Chinese comfort, vivid flavors, and a little surprise in every course. Settle in for noodles, dumplings, generous shared pots, and a sweet finish.", 93, H-331, W-186, styles["center"], 80)
    c.setFillColor(JADE); c.setFont("Helvetica-Bold", 9); c.drawCentredString(W/2, H-400, "THE STORY BEHIND THE TABLE")
    story = ("In the Forbidden Bite story, Mei Lin learned to cook beside her grandmother, who kept her best soup recipes in a worn notebook. One cold evening, Mei shared a ginger broth with Jun Park, a dumpling maker just back from the market. Anya Zhao brought a pot of chrysanthemum tea. Friends stayed long after dinner, and the first little supper club was born.<br/><br/>"
             "They called it Forbidden Bite because every meal began with a playful promise: take one bite, and you might discover a flavor you did not expect. The handwritten menu grew from noodles, dumplings, and that first broth into a lively table of shared pots, seafood, comforting rice bowls, and small sweets.")
    para(c, story, 92, H-418, W-184, styles["story"], 180)
    c.setFillColor(PALE); c.roundRect(75, 101, W-150, 91, 10, stroke=0, fill=1)
    c.setFillColor(JADE); c.setFont("Helvetica-Bold", 8); c.drawString(91, 172, "CUT-OUT TABLE TRINKETS · KEEP A LITTLE SOUVENIR")
    # A tiny printable fortune, tea tag, and lucky-dumpling token.
    c.setStrokeColor(GOLD); c.setDash(2, 2); c.roundRect(91, 119, 151, 38, 5, stroke=1, fill=0); c.setDash()
    c.setFillColor(RED); c.setFont("Times-Italic", 8); c.drawCentredString(166, 141, "FORTUNE FOR THE TABLE")
    c.setFillColor(INK); c.setFont("Times-Roman", 8); c.drawCentredString(166, 128, "Good things are better shared.")
    c.setFillColor(colors.HexColor("#f0e2b9")); c.setStrokeColor(GOLD); c.setDash(2, 2); c.roundRect(259, 119, 84, 38, 5, stroke=1, fill=1); c.setDash()
    c.setFillColor(JADE); c.setFont("Helvetica-Bold", 7); c.drawCentredString(301, 142, "TEA PAIRING")
    c.setFont("Times-Roman", 8); c.drawCentredString(301, 129, "Jasmine · citrus")
    c.setFillColor(GOLD); c.circle(404, 138, 21, stroke=0, fill=1); c.setFillColor(PAPER); c.circle(404,138,17,stroke=0,fill=1)
    c.setFillColor(JADE); c.setFont("Helvetica-Bold", 6.5); c.drawCentredString(404,141,"LUCKY")
    c.setFont("Helvetica-Bold", 6.5); c.drawCentredString(404,132,"BITE")
    c.setDash(2,2); c.circle(404,138,23,stroke=1,fill=0); c.setDash()
    c.setFillColor(MUTED); c.setFont("Helvetica", 7); c.drawCentredString(W/2, 73, "A fictional restaurant and story · Sample prices in USD · Menu refreshed November 2026")
    c.setFillColor(JADE); c.setFont("Helvetica-Bold", 8); c.drawCentredString(W/2, 55, "MENU  ·  SEASONAL TABLE  ·  TABLE GAMES")

def games(c):
    chrome(c, 6, "A little fun for the table")
    c.setFillColor(JADE); c.setFont("Times-Bold", 24); c.drawCentredString(W/2,H-79,"The Table Games")
    c.setFillColor(MUTED); c.setFont("Times-Italic", 10); c.drawCentredString(W/2,H-98,"A pencil, a partner, and a few spare minutes are all you need.")
    x1,x2=48,W/2+10; width=(W-106)/2; top=H-125
    game_card(c,x1,top,width,"Menu Bingo","Mark a square when you spot that flavor or dish on the menu. First to make four in a row wins. Use the 4×4 board below.","Circle four in a row")
    game_card(c,x2,top,width,"Table Tic-Tac-Toe","Choose Dumpling or Bao. Take turns claiming one square. The first to line up three wins.","Dumpling vs. Bao")
    game_card(c,x1,top-146,width,"Unscramble the Menu","Rearrange the letters. Answers are printed upside down at the bottom of the page.","No peeking")
    game_card(c,x2,top-146,width,"Build a Perfect Hot Pot","Together, circle one broth, protein, green, and noodle. Invent a name for your table's signature pot.","Make it your own")
    # Bingo board.
    bx,by,bw,bh=50,252,250,122; labels=["DUMPLING","SPICY","TEA","CRUNCHY","SEAFOOD","HOT POT","GREEN","NOODLES","SWEET","PORK BELLY","GINGER","RICE BOWL","CRAB","SHARED","GOLDEN","FREE SPACE"]
    c.setFillColor(JADE); c.setFont("Helvetica-Bold",8); c.drawString(bx,by+bh+12,"MENU BINGO · 4 IN A ROW")
    cw,ch=bw/4,bh/4
    for i,label in enumerate(labels):
        row,col=divmod(i,4); x=bx+col*cw; y=by+(3-row)*ch
        c.setFillColor(colors.HexColor("#fffaf0") if i%2==0 else PALE); c.setStrokeColor(GOLD); c.rect(x,y,cw,ch,fill=1,stroke=1)
        c.setFillColor(INK); c.setFont("Helvetica-Bold",5.6); c.drawCentredString(x+cw/2,y+ch/2-2,label)
    # Tic tac toe.
    tx,ty,ts=348,253,128
    c.setFillColor(JADE); c.setFont("Helvetica-Bold",8); c.drawString(tx,ty+135,"DUMPLING VS. BAO")
    c.setStrokeColor(GOLD); c.setLineWidth(1.1)
    for n in (1,2): c.line(tx+n*ts/3,ty,tx+n*ts/3,ty+ts); c.line(tx,ty+n*ts/3,tx+ts,ty+n*ts/3)
    # Puzzle and answer rows.
    c.setFillColor(JADE); c.setFont("Helvetica-Bold",8); c.drawString(50,222,"UNSCRAMBLE")
    c.setFillColor(INK); c.setFont("Helvetica",8)
    for i,puzzle in enumerate(["GNILPMUD", "RACB", "LEDOON", "AET", "KROP YLEB"]): c.drawString(51,205-i*14,f"{i+1}.  {puzzle}  __________________")
    c.setFillColor(JADE); c.setFont("Helvetica-Bold",8); c.drawString(350,222,"BUILD A PERFECT HOT POT")
    c.setFillColor(INK); c.setFont("Helvetica",7.5)
    for i,line in enumerate(["Broth: ginger · tomato · mushroom · mala", "Protein: crab · pork belly · beef · tofu", "Greens: bok choy · napa · lotus root", "Finish: glass noodles · udon · rice cakes", "Your pot's name: _____________________"]): c.drawString(350,205-i*15,line)
    c.setFillColor(MUTED); c.setFont("Helvetica",6.8); c.drawString(50,104,"Answers (read upside down): Dumpling · Crab · Noodle · Tea · Pork Belly")
    c.saveState(); c.translate(250,103); c.rotate(180); c.setFillColor(RED); c.setFont("Times-Italic",9); c.drawCentredString(0,0,"A lucky bite is waiting at the end of every good meal."); c.restoreState()
    c.setFillColor(GOLD); c.setFont("Helvetica-Bold",7); c.drawRightString(W-51,77,"CUT-OUT FORTUNE: share a kind word with your table.")

def main():
    c=canvas.Canvas(str(OUTPUT), pagesize=letter, pageCompression=1)
    c.setTitle("Forbidden Bite - Printable Menu & Table Games")
    c.setAuthor("Forbidden Bite")
    cover(c); c.showPage()
    sections={s["name"]:s for s in MENU["sections"]}
    layouts=[
      ("Small Bites · Noodles · Soups", [("Small Bites", "Noodles", "Soups"),("Noodles", "Soups")]),
      ("Hot Pot · Rice · Seafood", [("Hot Pot & Shared Pots",),("Rice Bowls","Seafood & Sides")]),
      ("Family Table · Sweets · Tea", [("Kids, Combos & Specials", "Desserts"),("Drinks & Tea",)]),
    ]
    # Hand-tuned balanced pages, no section is split across columns.
    pages=[
       ("Small Bites · Noodles · Soups", [["Small Bites","Soups"],["Noodles"]]),
       ("Hot Pot · Rice · Seafood", [["Hot Pot & Shared Pots"],["Rice Bowls","Seafood & Sides"]]),
       ("Family Table · Sweets · Tea", [["Kids, Combos & Specials","Desserts"],["Drinks & Tea"]]),
    ]
    for page,(label,cols) in enumerate(pages,start=2):
        chrome(c,page,label); c.setFillColor(JADE); c.setFont("Times-Bold",20); c.drawCentredString(W/2,H-75,label)
        c.setFillColor(MUTED); c.setFont("Times-Italic",8.5); c.drawCentredString(W/2,H-92,"Prepared for sharing · Please tell your server about food allergies")
        colx=[48,W/2+10]; colw=(W-106)/2
        for ci,names in enumerate(cols):
            y=H-116
            for name in names:
                s=sections[name]; accent=RED if name=="Hot Pot & Shared Pots" else JADE
                y=section(c,name,s["items"],colx[ci],y,colw,s.get("description"),accent,compact=page==4)
        if page==4:
            c.setFillColor(PALE); c.roundRect(colx[1],260,colw,105,8,stroke=0,fill=1)
            c.setFillColor(JADE); c.setFont("Helvetica-Bold",8); c.drawString(colx[1]+12,345,"THE FAMILY TABLE")
            para(c,"Choose one small main, one small appetizer, and one small dessert from the kids menu. The full selection is designed for smaller appetites.",colx[1]+12,332,colw-24,styles["small"],60)
            c.setFillColor(MUTED); c.setFont("Times-Italic",8); c.drawString(colx[1]+12,278,"Warm tea, bright citrus, and a sweet finish.")
        c.showPage()
    # Seasonal feature and current limited deals.
    chrome(c,5,"November seasonal table")
    c.setFillColor(JADE); c.setFont("Times-Bold",22); c.drawCentredString(W/2,H-75,"Christmas Lantern Feast")
    para(c,"A festive table of mandarin, ginger, crisp roast duck, winter seafood, and steaming hot pot - made for sharing through the holiday season.",72,H-93,W-144,styles["center"],45)
    nov_specials=[
      {"name":"Christmas Wreath Dumplings","description":"Pork, napa cabbage, chives, and ginger folded into a shareable ring with black-vinegar dip.","price":16},
      {"name":"Mandarin Snow Beef Noodles","description":"Slow-braised beef, wheat noodles, greens, and a bright mandarin-ginger broth.","price":21},
      {"name":"Cranberry Plum Duck Bao","description":"Crisp roast duck in soft bao with cucumber, scallion, and tart cranberry-plum sauce.","price":15},
      {"name":"Chestnut & Mushroom Clay Pot","description":"Jasmine rice, roasted chestnuts, shiitake, tofu, and ginger glaze served sizzling.","price":19},
      {"name":"Snowfall Sesame Pear","description":"Warm pear, black sesame cream, and crisp rice pearls with a little cinnamon.","price":10},
      {"name":"Pomegranate Lychee Sparkler","description":"Lychee, tart pomegranate, lime, and sparkling water over ice.","price":8},
    ]
    nov_deals=[
      {"name":"Christmas Crab & Pork Belly Hot Pot","description":"Sweet crab, crisp-edged pork belly, napa cabbage, mushrooms, and glass noodles in ginger-scallion broth. Serves 3-4.","price":96},
      {"name":"Holiday Seafood Boil for Two","description":"Crab, shrimp, mussels, corn, and potatoes in roasted-garlic butter with a gentle chili option.","price":88},
      {"name":"Golden Lantern Peking Duck","description":"Crisp roast duck carved for the table with thin pancakes, cucumber, scallions, and plum sauce.","price":98},
      {"name":"Lobster Snowfall Hot Pot","description":"Lobster, shrimp, tofu, shiitake, and winter greens in a clear ginger broth.","price":94},
      {"name":"Chestnut Wagyu Feast","description":"Wagyu, roasted mushrooms, chestnuts, and scallions over jasmine rice in a hot clay pot.","price":86},
    ]
    section(c,"Seasonal specialties",nov_specials,50,H-145,245,"Available during the November Christmas Lantern menu.",JADE,compact=True)
    section(c,"Limited-time feasts",nov_deals,316,H-145,245,"A short-run centerpiece for the table.",RED,compact=True)
    c.setFillColor(PALE); c.roundRect(316,118,245,78,8,stroke=0,fill=1)
    c.setFillColor(JADE); c.setFont("Helvetica-Bold",8); c.drawString(328,177,"HOT POT, MADE YOUR WAY")
    para(c,"Choose a broth, then add crab, pork belly, greens, noodles, and dipping sauces. The website has a ten-question hot pot builder for your table.",328,164,221,styles["small"],55)
    c.showPage(); games(c); c.save()
    print(OUTPUT)

if __name__ == "__main__": main()
