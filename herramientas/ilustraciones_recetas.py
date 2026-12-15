"""Ilustraciones de las recetas caseras, montadas con piezas reutilizables.

Uso (desde la carpeta del proyecto):  python herramientas/ilustraciones_recetas.py
Escribe img/recetas/<id>.svg para cada receta de RECETAS (abajo). Mismo estilo
plano que el resto: viewBox 120x90, sin contornos, fondo transparente.
Para una receta nueva: añade su id a RECETAS combinando piezas.
"""
import os, math

H = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90">'
OUT = os.path.join(os.path.dirname(__file__), "..", "img", "recetas")


# ---------- Recipientes ----------
def plato(cx=60, cy=64, rx=48, ry=17):
    return (f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="#ffffff" stroke="#e2dccf" stroke-width="2"/>'
            f'<ellipse cx="{cx}" cy="{cy-1}" rx="{rx*.72:.1f}" ry="{ry*.66:.1f}" fill="#f6f2e9"/>')

def cuenco(color="#ffffff", borde="#ebe5d8", relleno=None, linea="#efe9dc"):
    s = (f'<path d="M20 50L100 50Q98 82 60 82Q22 82 20 50Z" fill="{color}"/>'
         f'<ellipse cx="60" cy="50" rx="40" ry="8" fill="{borde}"/>')
    if relleno:
        s += f'<ellipse cx="60" cy="50" rx="35" ry="6.5" fill="{relleno}"/>'
    return s + f'<path d="M30 64Q60 74 90 64" fill="none" stroke="{linea}" stroke-width="3" stroke-linecap="round"/>'

def sarten(color="#2f2d2a"):
    return (f'<rect x="86" y="50" width="30" height="7" rx="3.5" fill="{color}" transform="rotate(-10 86 54)"/>'
            f'<ellipse cx="54" cy="56" rx="40" ry="22" fill="{color}"/>')

def fuente_horno():
    return ('<rect x="14" y="40" width="92" height="40" rx="10" fill="#e7e0d2"/>'
            '<rect x="8" y="50" width="10" height="10" rx="3" fill="#e7e0d2"/><rect x="102" y="50" width="10" height="10" rx="3" fill="#e7e0d2"/>')

def vaso(x=40, w=40, top=24, color="#fff7f8", borde="#e6d8cc"):
    return (f'<path d="M{x} {top}L{x+w} {top}L{x+w-5} 78Q{x+w-6} 81 {x+w-10} 81L{x+10} 81Q{x+6} 81 {x+5} 78Z" '
            f'fill="{color}" stroke="{borde}" stroke-width="2"/>')

def tabla():
    return ('<rect x="10" y="44" width="92" height="34" rx="8" fill="#c99a62"/><rect x="10" y="40" width="92" height="34" rx="8" fill="#ddb37c"/>'
            '<rect x="100" y="52" width="14" height="10" rx="5" fill="#ddb37c"/>'
            '<g stroke="#cfa16a" stroke-width="1.5" stroke-linecap="round"><line x1="20" y1="50" x2="50" y2="50"/><line x1="60" y1="64" x2="92" y2="64"/></g>')


# ---------- Alimentos ----------
def filete_ternera(x, y, s=1):
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="M-20 -2Q-22 -12 -8 -13Q6 -16 16 -9Q24 -3 20 6Q14 13 0 12Q-16 12 -20 -2Z" fill="#8a4a2e"/>'
            '<path d="M-14 -3Q-12 -9 -2 -9" fill="none" stroke="#a9654a" stroke-width="2" stroke-linecap="round"/>'
            '<g stroke="#5e2f1c" stroke-width="2" stroke-linecap="round"><line x1="-12" y1="6" x2="0" y2="-8"/><line x1="-2" y1="8" x2="10" y2="-6"/><line x1="8" y1="8" x2="16" y2="-2"/></g></g>')

def pechuga(x, y, s=1, plancha=True):
    g = f'<g transform="translate({x} {y}) scale({s})"><path d="M-22 2Q-20 -10 -4 -11Q14 -12 22 -4Q26 4 16 9Q0 13 -14 10Q-24 8 -22 2Z" fill="#e7b57d"/>'
    g += '<path d="M-14 -3Q-6 -8 6 -7" fill="none" stroke="#f3cf9f" stroke-width="2.5" stroke-linecap="round"/>'
    if plancha:
        g += '<g stroke="#b9824a" stroke-width="2" stroke-linecap="round"><line x1="-14" y1="8" x2="-4" y2="-8"/><line x1="-4" y1="9" x2="6" y2="-8"/><line x1="6" y1="9" x2="15" y2="-5"/></g>'
    return g + '</g>'

def muslo(x, y, r=0):
    return (f'<g transform="translate({x} {y}) rotate({r})"><ellipse cx="0" cy="0" rx="13" ry="9" fill="#d9963f"/>'
            '<ellipse cx="-3" cy="-3" rx="6" ry="3" fill="#ecb766"/><rect x="10" y="-2.5" width="12" height="5" rx="2.5" fill="#f3ead8"/>'
            '<circle cx="22" cy="-2.5" r="3" fill="#f3ead8"/><circle cx="22" cy="2.5" r="3" fill="#f3ead8"/></g>')

def salmon(x, y, s=1):
    return (f'<g transform="translate({x} {y}) scale({s})"><rect x="-18" y="-9" width="36" height="18" rx="6" fill="#f2946e"/>'
            '<g stroke="#fbd0bd" stroke-width="2" stroke-linecap="round"><path d="M-10 -8Q-6 0 -10 8"/><path d="M-1 -8Q3 0 -1 8"/><path d="M8 -8Q12 0 8 8"/></g>'
            '<rect x="-18" y="5" width="36" height="4" rx="2" fill="#9a9d9f"/></g>')

def pescado_blanco(x, y, s=1):
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="M-20 0Q-16 -10 0 -10Q16 -10 20 0Q16 10 0 10Q-16 10 -20 0Z" fill="#f5efe3"/>'
            '<path d="M-20 0Q-16 -10 0 -10Q16 -10 20 0" fill="none" stroke="#e2b862" stroke-width="3"/>'
            '<g stroke="#e8dfcd" stroke-width="1.5" stroke-linecap="round"><path d="M-8 -6Q-5 0 -8 6"/><path d="M2 -6Q5 0 2 6"/></g></g>')

def pez_entero(x, y, s=1, color="#c8ccd0"):
    return (f'<g transform="translate({x} {y}) scale({s})"><ellipse cx="0" cy="0" rx="24" ry="10" fill="{color}"/>'
            f'<path d="M20 0L32 -10L30 0L32 10Z" fill="{color}"/><path d="M-6 -9Q2 -16 10 -9" fill="{color}"/>'
            '<circle cx="-16" cy="-2" r="2.5" fill="#2b3a44"/><circle cx="-15.4" cy="-2.6" r=".8" fill="#fff"/>'
            '<path d="M-10 -7Q-6 0 -10 7" fill="none" stroke="#e7ebee" stroke-width="2"/>'
            '<g fill="#f6d34a"><ellipse cx="0" cy="0" rx="3" ry="5"/><ellipse cx="8" cy="0" rx="3" ry="5"/></g></g>')

def gamba(x, y, r=0, s=1):
    return (f'<g transform="translate({x} {y}) rotate({r}) scale({s})"><path d="M-8 4Q-10 -6 0 -8Q10 -8 9 2Q8 6 4 5Q5 0 1 -2Q-4 -2 -3 4Z" fill="#f2785a"/>'
            '<path d="M-3 4L-8 9L-2 7Z" fill="#f2785a"/><g stroke="#f7a68e" stroke-width="1.2"><line x1="-4" y1="-5" x2="-2" y2="-1"/><line x1="1" y1="-7" x2="2" y2="-3"/><line x1="6" y1="-5" x2="5" y2="-1"/></g></g>')

def patatas_gajos(pos):
    s = ""
    for x, y, r in pos:
        s += (f'<g transform="translate({x} {y}) rotate({r})"><path d="M-9 3Q-8 -6 0 -6Q8 -6 9 3Z" fill="#e9b75a"/>'
              '<path d="M-9 3Q-8 -6 0 -6Q8 -6 9 3" fill="none" stroke="#b9772f" stroke-width="2"/>'
              '<circle cx="-2" cy="-1" r="1" fill="#f5d38c"/></g>')
    return s

def patatas_dados(pos, c="#efd27e"):
    return "".join(f'<rect x="{x-5}" y="{y-4}" width="10" height="8" rx="3" fill="{c}"/>' for x, y in pos)

def patatas_rodajas(pos):
    return "".join(f'<ellipse cx="{x}" cy="{y}" rx="9" ry="5" fill="#f0cf74"/><ellipse cx="{x}" cy="{y-1}" rx="6" ry="3" fill="#f7e09f"/>' for x, y in pos)

def patatas_fritas(x, y):
    s = ""
    for i, (dx, r) in enumerate([(-8, -14), (-3, -4), (2, 6), (7, 14), (-5, 10), (4, -10)]):
        s += f'<rect x="{x+dx-2}" y="{y-16}" width="4.5" height="20" rx="1.5" fill="{"#f3c552" if i % 2 else "#e9b440"}" transform="rotate({r} {x+dx} {y})"/>'
    return s

def arroz(x, y, rx=18, ry=9, c="#ffffff"):
    s = f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{c}"/><ellipse cx="{x}" cy="{y-2}" rx="{rx*.8:.1f}" ry="{ry*.6:.1f}" fill="{c}"/>'
    for dx, dy in [(-8, -2), (-2, -5), (5, -3), (10, 0), (-11, 2), (2, 2)]:
        s += f'<ellipse cx="{x+dx}" cy="{y+dy}" rx="2" ry=".9" fill="#ece6da"/>'
    return s

def judias(pos, c="#3f9a52"):
    return f'<g stroke="{c}" stroke-width="3" stroke-linecap="round">' + "".join(
        f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}"/>' for x1, y1, x2, y2 in pos) + '</g>'

def hojas(pos, c="#8cc56a"):
    return "".join(f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{c}"/>' for x, y, rx, ry in pos)

def hoja(x, y, r=0, c="#4aa35e", w=2.5, h=5):
    return f'<ellipse cx="{x}" cy="{y}" rx="{w}" ry="{h}" fill="{c}" transform="rotate({r} {x} {y})"/>'

def tomate_cherry(x, y, r=4.5):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="#e5484d"/><circle cx="{x-1.4}" cy="{y-1.4}" r="{r*.3:.1f}" fill="#f28a8d"/>'

def rodaja_pepino(x, y, r=5):
    return (f'<circle cx="{x}" cy="{y}" r="{r}" fill="#4f9a4a"/><circle cx="{x}" cy="{y}" r="{r-1.4:.1f}" fill="#d6ecb8"/>'
            f'<g fill="#a6cf86"><circle cx="{x-1.5}" cy="{y}" r=".7"/><circle cx="{x+1.5}" cy="{y}" r=".7"/><circle cx="{x}" cy="{y-1.5}" r=".7"/></g>')

def zanahoria_rallada(pos):
    return '<g stroke="#f08a24" stroke-width="1.6" stroke-linecap="round">' + "".join(
        f'<line x1="{x}" y1="{y}" x2="{x+4}" y2="{y-2}"/>' for x, y in pos) + '</g>'

def rodaja_zanahoria(x, y, r=4):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="#f08a24"/><circle cx="{x}" cy="{y}" r="{r*.45:.1f}" fill="#f6a855"/>'

def huevo_frito(x, y, s=1):
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="M-14 0Q-15 -9 -5 -10Q4 -14 11 -7Q17 -1 12 6Q4 11 -6 9Q-14 7 -14 0Z" fill="#ffffff"/>'
            '<circle cx="-1" cy="-1" r="6" fill="#f6a91f"/><circle cx="-3" cy="-3" r="2" fill="#fbd27a"/></g>')

def huevo_cocido(x, y, s=1):
    return f'<g transform="translate({x} {y}) scale({s})"><ellipse cx="0" cy="0" rx="8" ry="6" fill="#ffffff"/><circle cx="0" cy="0" r="3.6" fill="#f6b92b"/></g>'

def limon(x, y, r=0):
    return (f'<g transform="translate({x} {y}) rotate({r})"><path d="M-9 0A9 9 0 0 1 9 0Z" fill="#f6d34a"/><path d="M-7 0A7 7 0 0 1 7 0Z" fill="#fff3b0"/>'
            '<g stroke="#f6d34a" stroke-width="1"><line x1="0" y1="0" x2="0" y2="-7"/><line x1="0" y1="0" x2="-5" y2="-5"/><line x1="0" y1="0" x2="5" y2="-5"/></g></g>')

def romero(x, y, r=0):
    s = f'<g transform="translate({x} {y}) rotate({r})"><line x1="0" y1="0" x2="0" y2="-24" stroke="#5d7f45" stroke-width="1.6" stroke-linecap="round"/>'
    for i in range(6):
        yy = -3 - i * 4
        s += hoja(-2.5, yy, -50, "#6c9550", 1.2, 3.2) + hoja(2.5, yy, 50, "#6c9550", 1.2, 3.2)
    return s + '</g>'

def pimiento_verde(x, y, r=0, s=1):
    return (f'<g transform="translate({x} {y}) rotate({r}) scale({s})"><path d="M-16 -2Q-4 -8 12 -4Q18 0 12 4Q-4 8 -16 2Z" fill="#3f9a52"/>'
            '<path d="M-10 -2Q0 -5 10 -2" fill="none" stroke="#6cc07a" stroke-width="1.6" stroke-linecap="round"/>'
            '<path d="M-16 0L-21 -3" stroke="#2f6e3b" stroke-width="2.4" stroke-linecap="round"/></g>')

def tomate_salsa(x, y, rx=30, ry=12):
    return (f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="#c9442f"/>'
            f'<g fill="#a8321f"><circle cx="{x-10}" cy="{y-2}" r="2"/><circle cx="{x+8}" cy="{y+3}" r="2"/><circle cx="{x+14}" cy="{y-3}" r="1.6"/></g>')

def albondiga(x, y, r=6):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="#b07448"/><circle cx="{x-2}" cy="{y-2}" r="{r*.35:.1f}" fill="#cf9567"/>'

def pan_tostado(x, y, s=1):
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="M-22 10L-22 -6Q-22 -14 -12 -14Q-8 -20 0 -20Q8 -20 12 -14Q22 -14 22 -6L22 10Q22 13 19 13L-19 13Q-22 13 -22 10Z" fill="#b9773b"/>'
            '<path d="M-19 9L-19 -5Q-19 -11 -11 -11Q-7 -17 0 -17Q7 -17 11 -11Q19 -11 19 -5L19 9Z" fill="#e2b06e"/></g>')

def cuchara(x, y, r=12):
    return (f'<g transform="rotate({r} {x} {y})"><rect x="{x-3}" y="{y}" width="6" height="40" rx="3" fill="#c7a56b"/>'
            f'<ellipse cx="{x}" cy="{y-2}" rx="7" ry="9" fill="#c7a56b"/></g>')

def fideos(x, y):
    return ('<g fill="none" stroke="#f6eccd" stroke-width="2" stroke-linecap="round">'
            f'<path d="M{x-26} {y}Q{x-14} {y-6} {x-2} {y}Q{x+10} {y+5} {x+24} {y-1}"/>'
            f'<path d="M{x-22} {y+3}Q{x-8} {y-3} {x+6} {y+3}Q{x+16} {y+6} {x+26} {y+2}"/>'
            f'<path d="M{x-18} {y-3}Q{x-4} {y-8} {x+12} {y-2}"/></g>')

def macarrones(pos):
    return "".join(f'<g transform="rotate({r} {x} {y})"><rect x="{x-6}" y="{y-3}" width="12" height="6" rx="3" fill="#f0cf73"/>'
                   f'<ellipse cx="{x+6}" cy="{y}" rx="1.5" ry="2.6" fill="#d9b14f"/></g>' for x, y, r in pos)

def aceituna(x, y, c="#3c3a2c"):
    return f'<ellipse cx="{x}" cy="{y}" rx="3" ry="2.2" fill="{c}"/>'

def queso_cuna(x, y, s=1, c="#f7c948"):
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="M-14 10L-14 -2L14 -10L14 10Z" fill="{c}"/>'
            '<path d="M-14 -2L14 -10L20 -6L-8 2Z" fill="#fde08a"/><path d="M14 -10L20 -6L20 10L14 10Z" fill="#e3ae2a"/>'
            '<g fill="#e3ae2a"><circle cx="-6" cy="4" r="2.4"/><circle cx="5" cy="0" r="1.8"/></g></g>')

def fresa(x, y, s=1):
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="M0 -10C10 -12 14 -4 11 4C8 11 3 15 0 16C-3 15 -8 11 -11 4C-14 -4 -10 -12 0 -10Z" fill="#e5484d"/>'
            '<g fill="#ffd98a"><ellipse cx="-4" cy="-2" rx="1" ry="1.4"/><ellipse cx="4" cy="-3" rx="1" ry="1.4"/><ellipse cx="0" cy="5" rx="1" ry="1.4"/></g>'
            '<path d="M-7 -10L-3 -15L0 -11L3 -15L7 -10L2 -8L0 -11L-2 -8Z" fill="#3f9a52"/></g>')

def arandano(x, y, r=3.2):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="#4b5fb0"/><circle cx="{x-.8}" cy="{y-.8}" r="{r*.3:.1f}" fill="#7d8fd6"/>'

def frambuesa(x, y):
    return "".join(f'<circle cx="{x+dx}" cy="{y+dy}" r="1.8" fill="#d6455b"/>' for dx, dy in [(0, 0), (-2.4, 1.6), (2.4, 1.6), (-1.2, -2), (1.2, -2), (0, 3)])

def rodaja_kiwi(x, y, r=7):
    return (f'<circle cx="{x}" cy="{y}" r="{r}" fill="#7cb342"/><circle cx="{x}" cy="{y}" r="{r*.7:.1f}" fill="#c5e17a"/><circle cx="{x}" cy="{y}" r="{r*.2:.1f}" fill="#fff8d6"/>'
            f'<g fill="#3a3a2a"><circle cx="{x-2}" cy="{y-1.5}" r=".7"/><circle cx="{x+2}" cy="{y+1.5}" r=".7"/><circle cx="{x+1.8}" cy="{y-2}" r=".7"/></g>')

def nuez(x, y):
    return (f'<path d="M{x-5} {y}Q{x-5} {y-5} {x} {y-5}Q{x+5} {y-5} {x+5} {y}Q{x+5} {y+5} {x} {y+5}Q{x-5} {y+5} {x-5} {y}Z" fill="#b98a55"/>'
            f'<path d="M{x} {y-5}L{x} {y+5}M{x-4} {y-1}Q{x-2} {y+1} {x-4} {y+3}M{x+4} {y-1}Q{x+2} {y+1} {x+4} {y+3}" stroke="#94693d" stroke-width="1" fill="none"/>')

def rodaja_platano(x, y, r=5):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="#f6e7a8"/><circle cx="{x}" cy="{y}" r="{r*.3:.1f}" fill="#e2cd7e"/>'

def tortita_arroz(x, y, rx=16, ry=7):
    return (f'<ellipse cx="{x}" cy="{y+2}" rx="{rx}" ry="{ry}" fill="#e7d3a6"/><ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="#f4e6c4"/>'
            + "".join(f'<ellipse cx="{x+dx}" cy="{y+dy}" rx="1.6" ry="1" fill="#e7d3a6"/>' for dx, dy in [(-8, -2), (-2, 2), (5, -3), (9, 2), (-11, 2)]))

def palomita(x, y):
    return (f'<g><circle cx="{x}" cy="{y}" r="4.2" fill="#fff8e8"/><circle cx="{x+3}" cy="{y-2}" r="3.4" fill="#fffdf6"/>'
            f'<circle cx="{x-3}" cy="{y-2}" r="3" fill="#fbf0d4"/><circle cx="{x}" cy="{y+2}" r="1.6" fill="#f2c94c"/></g>')

def brocheta(x1, y1, x2, y2, piezas):
    s = f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="#b08250" stroke-width="2.4" stroke-linecap="round"/>'
    for i, p in enumerate(piezas):
        t = (i + 1) / (len(piezas) + 1)
        x, y = x1 + (x2 - x1) * t, y1 + (y2 - y1) * t
        s += {"pollo": f'<rect x="{x-6}" y="{y-6}" width="12" height="12" rx="3" fill="#e7b57d"/><rect x="{x-6}" y="{y+2}" width="12" height="3" rx="1" fill="#c48a52"/>',
              "pimiento": f'<rect x="{x-5}" y="{y-6}" width="10" height="12" rx="2" fill="#3f9a52"/>',
              "tomate": tomate_cherry(x, y, 5.5),
              "berenjena": f'<rect x="{x-5}" y="{y-6}" width="10" height="12" rx="3" fill="#6a3d74"/><rect x="{x-3.5}" y="{y-4.5}" width="7" height="9" rx="2" fill="#efe3c8"/>'}[p]
    return s

def anillas_calamar(pos):
    return "".join(f'<ellipse cx="{x}" cy="{y}" rx="7" ry="5" fill="none" stroke="#f3e9d6" stroke-width="3.4"/>'
                   f'<path d="M{x-6} {y+2}Q{x} {y+6} {x+6} {y+2}" fill="none" stroke="#d9a35c" stroke-width="1.6"/>' for x, y in pos)

def guindilla(x, y, r=0):
    return f'<g transform="rotate({r} {x} {y})"><path d="M{x-10} {y}Q{x} {y-5} {x+10} {y-1}Q{x} {y+3} {x-10} {y}Z" fill="#d93a2b"/><path d="M{x+10} {y-1}l3 -2" stroke="#3f8f4f" stroke-width="2" stroke-linecap="round"/></g>'

def cazuela_barro(relleno="#f2785a"):
    return ('<path d="M18 48L102 48Q100 80 60 80Q20 80 18 48Z" fill="#b8612f"/><ellipse cx="60" cy="48" rx="42" ry="9" fill="#9e5127"/>'
            f'<ellipse cx="60" cy="48" rx="38" ry="7" fill="{relleno}"/><path d="M30 62Q60 72 90 62" fill="none" stroke="#cf7a46" stroke-width="3" stroke-linecap="round"/>')

def chocolate_bano(x, y, s=1):
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="M0 -10C10 -12 14 -4 11 4C8 11 3 15 0 16C-3 15 -8 11 -11 4C-14 -4 -10 -12 0 -10Z" fill="#e5484d"/>'
            '<path d="M-11.6 2C-8 4 -4 2 0 4C4 6 8 3 11.5 2C10 10 4 15 0 16C-3 15 -9 11 -11.6 2Z" fill="#5a3220"/>'
            '<path d="M-7 -10L-3 -15L0 -11L3 -15L7 -10L2 -8L0 -11L-2 -8Z" fill="#3f9a52"/></g>')


def gajo_naranja(x, y, r=0):
    return (f'<g transform="translate({x} {y}) rotate({r})"><path d="M-8 2Q0 -10 8 2Z" fill="#f39a2b"/><path d="M-6 1.5Q0 -7 6 1.5Z" fill="#fbc16a"/></g>')

def mejillon(x, y, r=0):
    return (f'<g transform="translate({x} {y}) rotate({r})"><path d="M-12 0Q-4 -9 12 -2Q2 7 -12 0Z" fill="#2c2f45"/>'
            '<path d="M-9 0Q-2 -5 8 -1Q0 3 -9 0Z" fill="#f2a65a"/></g>')

def dados(pos, c, w=7, h=6):
    return "".join(f'<rect x="{x-w/2}" y="{y-h/2}" width="{w}" height="{h}" rx="1.6" fill="{c}"/>' for x, y in pos)

def puntos(pos, c, r=1):
    return "".join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/>' for x, y in pos)

def remolino(c="#fbf6ec"):
    return f'<path d="M48 49Q60 44 70 49Q62 53 56 50" fill="none" stroke="{c}" stroke-width="2.4" stroke-linecap="round"/>'


# ---------- Recetas ----------
RECETAS = {
    "filete-ternera-patata": plato() + patatas_gajos([(82, 58, -10), (90, 66, 20), (76, 68, 5), (86, 50, 40)]) + filete_ternera(48, 62, 1.1) + romero(30, 70, -60),
    "pollo-plancha-patata-asada": plato() + patatas_gajos([(82, 58, -10), (90, 66, 20), (76, 68, 5)]) + pechuga(46, 62, 1.05) + huevo_cocido(88, 52, 1) + hoja(30, 58, -30, "#3f9a52"),
    "pollo-plancha-arroz": plato() + arroz(80, 60, 20, 10) + pechuga(46, 62, 1.05) + hoja(84, 52, 30, "#3f9a52") + hoja(76, 54, -40, "#4aa35e") + limon(28, 58, -30),
    "salmon-horno-patatas": fuente_horno() + '<rect x="20" y="36" width="80" height="34" rx="8" fill="#f2ead8"/>' + patatas_rodajas([(32, 52), (44, 60), (34, 64)])
        + judias([(76, 44, 92, 50), (74, 52, 90, 58), (78, 60, 94, 64)]) + salmon(58, 50, 1) + limon(62, 40, 0) + hoja(48, 44, 20, "#5d8f3c", 1.6, 4),
    "merluza-plancha-ensalada": plato() + hojas([(78, 58, 12, 7), (88, 64, 10, 6), (74, 66, 10, 6)]) + rodaja_pepino(80, 56, 4.5) + tomate_cherry(90, 60, 4) + zanahoria_rallada([(70, 62), (76, 66), (84, 68)])
        + pescado_blanco(44, 62, 1.05) + hoja(44, 56, 30, "#3f9a52", 1.6, 3) + hoja(48, 57, -30, "#3f9a52", 1.6, 3),
    "tortilla-patatas": plato() + '<ellipse cx="60" cy="58" rx="32" ry="13" fill="#e4a838"/><ellipse cx="60" cy="54" rx="32" ry="12" fill="#f6c94e"/>'
        + '<path d="M60 54L92 54L92 58Q92 62 88 63L60 58Z" fill="#f7e3a1"/><path d="M60 54L92 54" stroke="#e9c06a" stroke-width="1"/>'
        + '<g fill="#f0d98e"><circle cx="76" cy="57" r="1.5"/><circle cx="84" cy="59" r="1.5"/></g>' + '<g fill="#e9b63e"><circle cx="46" cy="52" r="2"/><circle cx="56" cy="50" r="1.6"/><circle cx="68" cy="48" r="1.8"/></g>',
    "lomo-pimientos": plato() + '<g><ellipse cx="44" cy="60" rx="14" ry="8" fill="#e3b08e"/><ellipse cx="44" cy="59" rx="10" ry="5" fill="#f1cdb2"/><g stroke="#b77b55" stroke-width="2" stroke-linecap="round"><line x1="36" y1="64" x2="44" y2="54"/><line x1="44" y1="66" x2="52" y2="56"/></g></g>'
        + '<g><ellipse cx="56" cy="68" rx="12" ry="7" fill="#e3b08e"/><ellipse cx="56" cy="67" rx="8" ry="4" fill="#f1cdb2"/></g>'
        + pimiento_verde(80, 56, -10) + pimiento_verde(84, 66, 8) + pimiento_verde(74, 62, 20, .9),
    "pollo-horno-patatas": fuente_horno() + '<rect x="20" y="36" width="80" height="34" rx="8" fill="#e9c785"/>' + patatas_dados([(30, 46), (84, 44), (88, 60), (34, 62)], "#f2cf6f")
        + "".join(rodaja_zanahoria(x, y, 4.5) for x, y in [(44, 64), (76, 62), (92, 50), (26, 54)]) + muslo(50, 48, -10) + muslo(70, 56, 15) + romero(62, 46, 70),
    "arroz-con-pollo": sarten("#3a3733") + '<ellipse cx="54" cy="53" rx="36" ry="18" fill="#f1b642"/>'
        + "".join(f'<ellipse cx="{x}" cy="{y}" rx="1.8" ry=".9" fill="#f8d47a"/>' for x, y in [(36, 50), (46, 58), (60, 46), (70, 60), (40, 62), (64, 54), (76, 50)])
        + muslo(48, 50, -20) + muslo(66, 58, 30) + judias([(30, 54, 38, 50), (72, 44, 80, 46), (60, 64, 68, 66)], "#4f9a4a") + pimiento_verde(40, 62, 10, .5) + limon(80, 56, 20),
    "huevos-rotos-jamon": plato() + patatas_fritas(54, 66) + patatas_fritas(70, 66) + huevo_frito(50, 56, 1) + huevo_frito(68, 60, .9)
        + '<g fill="#c04a4f"><path d="M74 50Q82 46 88 52Q84 56 76 54Z"/><path d="M36 64Q42 58 48 64Q42 68 36 66Z"/></g><g fill="#f3e6e6"><path d="M77 51Q82 49 86 52" stroke="#f3e6e6" stroke-width="1" fill="none"/></g>',
    "arroz-tres-delicias": cuenco("#ffffff", "#ebe5d8") + '<path d="M24 50Q34 32 60 32Q86 32 96 50Z" fill="#fbf6ea"/>'
        + "".join(f'<ellipse cx="{x}" cy="{y}" rx="2" ry="1" fill="#ece6da"/>' for x, y in [(40, 44), (52, 38), (66, 40), (78, 44), (58, 46)])
        + '<g fill="#f6c94e"><rect x="44" y="40" width="8" height="3" rx="1"/><rect x="68" y="44" width="8" height="3" rx="1"/></g>'
        + '<g fill="#f2a3a3"><rect x="56" y="36" width="5" height="5" rx="1"/><rect x="38" y="46" width="5" height="5" rx="1"/><rect x="76" y="40" width="5" height="5" rx="1"/></g>'
        + '<g fill="#f08a24"><rect x="62" y="44" width="3.5" height="3.5" rx=".8"/><rect x="48" y="45" width="3.5" height="3.5" rx=".8"/></g>'
        + '<g fill="#f3d24e"><circle cx="50" cy="38" r="1.6"/><circle cx="72" cy="38" r="1.6"/><circle cx="84" cy="46" r="1.6"/></g>'
        + '<g stroke="#4aa35e" stroke-width="1.6" stroke-linecap="round"><line x1="60" y1="42" x2="62" y2="40"/><line x1="44" y1="42" x2="46" y2="40"/></g>',
    "gambas-ajillo": cazuela_barro("#f1c04a") + "".join(gamba(x, y, r, 1) for x, y, r in [(44, 46, -20), (60, 44, 10), (76, 48, 30), (54, 52, 160), (70, 52, 200)])
        + guindilla(40, 52, 10) + hoja(64, 48, 30, "#3f9a52", 1.4, 3) + hoja(50, 44, -30, "#3f9a52", 1.4, 3),
    "albondigas-tomate": cazuela_barro("#c9442f") + "".join(albondiga(x, y, 6.5) for x, y in [(44, 46), (58, 44), (72, 47), (52, 52), (66, 52), (80, 50)])
        + hoja(60, 40, 30, "#3f9a52", 1.6, 3.4) + hoja(48, 42, -40, "#3f9a52", 1.6, 3.4),
    "pollo-curry-coco": cuenco("#ffffff", "#ebe5d8", "#f0b040") + '<path d="M48 50Q56 46 64 49" fill="none" stroke="#fff3d6" stroke-width="2.2" stroke-linecap="round"/>'
        + '<g fill="#e7b57d"><rect x="40" y="45" width="8" height="7" rx="2"/><rect x="66" y="46" width="8" height="7" rx="2"/><rect x="56" y="50" width="7" height="6" rx="2"/></g>'
        + hoja(76, 50, 60, "#3f8f4f", 2.2, 4) + hoja(50, 52, -50, "#3f8f4f", 2.2, 4) + arroz(74, 44, 13, 6),
    "sopa-pollo-fideos": cuenco("#ffffff", "#ebe5d8", "#f3d791") + fideos(60, 50) + "".join(rodaja_zanahoria(x, y, 3) for x, y in [(46, 48), (70, 50), (58, 52)])
        + '<g fill="#efe0c4"><rect x="52" y="45" width="6" height="4" rx="1.5"/><rect x="74" y="46" width="6" height="4" rx="1.5"/></g>' + hoja(64, 47, 40, "#4aa35e", 1.4, 3) + hoja(40, 50, -30, "#4aa35e", 1.4, 3)
        + '<g fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity=".8"><path d="M52 34Q48 28 52 22"/><path d="M66 34Q62 28 66 22"/></g>',
    "crema-zanahoria-patata": cuenco("#ffffff", "#ebe5d8", "#f2903a") + '<path d="M46 50Q56 45 66 49Q72 52 78 49" fill="none" stroke="#fff6e8" stroke-width="2.4" stroke-linecap="round"/>'
        + '<g fill="#4f7d35"><circle cx="54" cy="47" r="1"/><circle cx="62" cy="52" r="1"/><circle cx="70" cy="47" r="1"/></g>'
        + '<path d="M90 30Q98 18 106 22Q108 28 100 36Q94 40 90 30Z" fill="#f08a24"/>' + hoja(106, 18, 40, "#4aa35e", 2.5, 6) + hoja(110, 22, 80, "#4aa35e", 2.5, 6),
    "pasta-atun-tomate": plato() + macarrones([(42, 60, -20), (52, 56, 30), (64, 58, -10), (74, 62, 20), (48, 66, 10), (62, 66, -30), (78, 56, 60), (56, 62, 80)])
        + '<path d="M44 54Q52 46 62 50Q74 46 80 54Q74 60 62 58Q50 62 44 54Z" fill="#c9442f" opacity=".85"/>'
        + '<g fill="#d9b79a"><rect x="54" y="50" width="6" height="4" rx="1.6"/><rect x="66" y="52" width="6" height="4" rx="1.6"/></g>' + aceituna(50, 54, "#2b2b22") + aceituna(74, 54, "#2b2b22") + hoja(60, 48, 40, "#3f9a52", 1.6, 3.4),
    "pisto-berenjena": cazuela_barro("#c24a2f") + '<g fill="#6a3d74"><rect x="40" y="43" width="7" height="6" rx="2"/><rect x="62" y="45" width="7" height="6" rx="2"/><rect x="74" y="49" width="6" height="5" rx="2"/></g>'
        + '<g fill="#3f9a52"><rect x="50" y="46" width="6" height="4" rx="1.5"/><rect x="70" y="42" width="6" height="4" rx="1.5"/></g>' + huevo_frito(58, 46, .75),
    "dorada-horno": fuente_horno() + '<rect x="20" y="36" width="80" height="34" rx="8" fill="#f2ead8"/>' + patatas_rodajas([(30, 46), (90, 48), (34, 62), (86, 62), (60, 64)])
        + pimiento_verde(46, 64, 0, .7) + pez_entero(58, 50, 1.1) + hoja(70, 44, 30, "#3f9a52", 1.4, 3) + hoja(40, 48, -30, "#3f9a52", 1.4, 3),
    "judias-patata-huevo": plato() + judias([(30, 62, 50, 56), (34, 68, 54, 62), (40, 72, 58, 66), (32, 56, 48, 52)], "#4f9a4a") + patatas_dados([(64, 58), (74, 62), (66, 68)], "#f1d68a")
        + huevo_cocido(84, 56) + huevo_cocido(88, 66, .9) + '<g fill="#c9442f" opacity=".6"><circle cx="48" cy="60" r="1"/><circle cx="70" cy="64" r="1"/></g>',
    "revuelto-espinacas-gambas": plato() + '<path d="M32 62Q34 48 50 50Q60 44 72 50Q88 50 88 62Q86 72 60 72Q34 72 32 62Z" fill="#f6d35a"/>'
        + '<g fill="#f9e38c"><circle cx="44" cy="58" r="3"/><circle cx="66" cy="54" r="3"/><circle cx="76" cy="64" r="3"/></g>'
        + "".join(hoja(x, y, r, "#3f8f4f", 3, 5) for x, y, r in [(40, 64, -40), (54, 56, 60), (70, 62, -20), (82, 58, 40), (58, 68, 80)])
        + gamba(48, 60, 20, .85) + gamba(66, 64, -30, .85) + gamba(78, 54, 60, .8),
    "ensalada-quinoa-pollo": cuenco() + '<path d="M24 50Q34 34 60 34Q86 34 96 50Z" fill="#f2e4c3"/>'
        + "".join(f'<circle cx="{x}" cy="{y}" r="1.2" fill="#e2cfa0"/>' for x, y in [(36, 46), (46, 42), (58, 40), (70, 42), (82, 46), (52, 47), (66, 47)])
        + '<g fill="#e7b57d"><rect x="40" y="40" width="9" height="7" rx="2"/><rect x="66" y="38" width="9" height="7" rx="2"/></g>' + rodaja_pepino(56, 42, 4.5) + rodaja_pepino(78, 44, 4)
        + tomate_cherry(48, 46, 3.5) + tomate_cherry(72, 47, 3.5) + '<g fill="#ffffff"><rect x="60" y="45" width="5" height="5" rx="1"/><rect x="34" y="44" width="5" height="5" rx="1"/></g>' + aceituna(86, 44, "#2b2b22"),
    "hamburguesa-casera": plato() + patatas_fritas(88, 66) + '<path d="M28 52Q28 34 52 34Q76 34 76 52Z" fill="#d9964c"/><g fill="#fbeccc"><ellipse cx="44" cy="42" rx="1.6" ry="1"/><ellipse cx="54" cy="39" rx="1.6" ry="1"/><ellipse cx="62" cy="44" rx="1.6" ry="1"/></g>'
        + '<path d="M26 54Q34 50 40 55Q48 50 54 55Q62 50 68 55Q74 50 78 54L78 57L26 57Z" fill="#7fbf5e"/><rect x="28" y="55" width="48" height="4" rx="2" fill="#e5484d"/>'
        + '<path d="M28 58L76 58L72 63L32 63Z" fill="#f6c94e"/><rect x="26" y="60" width="52" height="8" rx="4" fill="#7a4228"/><path d="M28 68L76 68Q76 74 70 74L34 74Q28 74 28 68Z" fill="#d9964c"/>',
    "brochetas-pollo": plato() + brocheta(26, 70, 94, 50, ["pollo", "pimiento", "tomate", "pollo", "berenjena", "pollo"]) + brocheta(28, 78, 92, 62, ["pimiento", "pollo", "tomate", "pollo", "pimiento"]),
    "calamares-plancha": plato() + anillas_calamar([(44, 58), (56, 54), (52, 64), (66, 62), (40, 66)]) + patatas_dados([(80, 58), (88, 64), (78, 66)], "#f1d68a") + limon(84, 52, 10)
        + hoja(50, 60, 30, "#3f9a52", 1.4, 3) + hoja(62, 58, -30, "#3f9a52", 1.4, 3),
    "tostada-tomate": plato() + pan_tostado(48, 58, 1) + '<path d="M30 52Q36 46 46 49Q56 44 64 50Q66 58 58 62Q44 64 34 60Q28 58 30 52Z" fill="#e2563e" opacity=".9"/>'
        + '<g fill="#f08a6e"><circle cx="40" cy="54" r="1.4"/><circle cx="54" cy="52" r="1.4"/></g><path d="M36 56Q48 52 60 56" fill="none" stroke="#c9b13a" stroke-width="1.6" opacity=".7"/>'
        + '<path d="M74 52Q84 46 94 54Q92 62 80 62Q72 60 74 52Z" fill="#b8303a"/><path d="M76 54Q84 50 92 55" fill="none" stroke="#f4dede" stroke-width="2"/>',
    "yogur-kiwi-nueces": cuenco("#dce7f7", "#c7d6ee", "#fbfaf6", "#eef3fb") + rodaja_kiwi(48, 46, 6) + rodaja_kiwi(66, 44, 6) + nuez(76, 50) + nuez(56, 52)
        + '<g fill="#e4cf9f"><ellipse cx="40" cy="50" rx="2" ry="1.2"/><ellipse cx="62" cy="50" rx="2" ry="1.2"/><ellipse cx="72" cy="46" rx="2" ry="1.2"/></g>',
    "huevos-revueltos-tostada": plato() + pan_tostado(60, 60, 1.05) + '<path d="M40 54Q42 44 54 46Q62 40 72 46Q82 46 80 56Q76 62 60 62Q42 62 40 54Z" fill="#f6d35a"/>'
        + '<g fill="#f9e38c"><circle cx="50" cy="51" r="3"/><circle cx="66" cy="49" r="3"/><circle cx="72" cy="56" r="2.6"/></g>'
        + '<g stroke="#4aa35e" stroke-width="1.6" stroke-linecap="round"><line x1="54" y1="48" x2="57" y2="46"/><line x1="62" y1="55" x2="65" y2="53"/><line x1="46" y1="56" x2="49" y2="54"/></g>',
    "porridge-arandanos": cuenco("#f7e4c8", "#ecd3ad", "#efdcb4", "#fbefdc") + "".join(arandano(x, y) for x, y in [(48, 46), (54, 49), (62, 45), (68, 49), (58, 51)])
        + '<path d="M38 50Q48 47 56 51" fill="none" stroke="#c9822d" stroke-width="2" stroke-linecap="round" opacity=".8"/>' + cuchara(92, 30, 30),
    "tostada-cacahuete-platano": plato() + pan_tostado(60, 60, 1.1) + '<path d="M40 56L40 46Q40 40 48 40Q52 36 60 36Q68 36 72 40Q80 40 80 46L80 56Z" fill="#c88a4a"/>'
        + "".join(rodaja_platano(x, y, 5) for x, y in [(48, 48), (60, 44), (72, 48), (54, 54), (66, 54)]),
    "palomitas-caseras": '<path d="M34 34L86 34L78 82L42 82Z" fill="#ffffff"/>' + "".join(f'<path d="M{x} 34L{x+6} 34L{x+5} 82L{x+1} 82Z" fill="#e5484d"/>' for x in (42, 56, 70))
        + "".join(palomita(x, y) for x, y in [(40, 32), (50, 28), (60, 30), (70, 28), (80, 32), (45, 22), (56, 20), (66, 22), (75, 24), (61, 13)]),
    "tabla-queso-aceitunas": tabla() + queso_cuna(36, 52, .9) + '<g fill="#c04a4f"><path d="M58 46Q68 40 76 48Q70 54 60 52Z"/><path d="M62 56Q72 50 80 58Q74 64 64 62Z"/></g>'
        + '<g fill="none" stroke="#f3e6e6" stroke-width="1.2"><path d="M61 47Q68 44 74 48"/><path d="M65 57Q72 54 78 58"/></g>'
        + '<ellipse cx="90" cy="54" rx="9" ry="6" fill="#ffffff"/>' + aceituna(87, 53, "#556b2f") + aceituna(92, 55, "#2b2b22") + aceituna(90, 51, "#556b2f") + nuez(48, 64) + nuez(56, 68),
    "huevo-bastones": plato() + "".join(f'<rect x="{x}" y="38" width="5" height="26" rx="2.5" fill="{c}" transform="rotate({r} {x} 64)"/>' for x, c, r in [(70, "#f08a24", 20), (78, "#9ccc72", 30), (86, "#f08a24", 40), (74, "#9ccc72", 10)])
        + huevo_cocido(40, 60, 1.3) + huevo_cocido(56, 66, 1.2),
    "tortitas-arroz-queso": plato() + tortita_arroz(44, 60) + tortita_arroz(74, 56) + '<ellipse cx="44" cy="58" rx="11" ry="4.5" fill="#fbfbf7"/><ellipse cx="74" cy="54" rx="11" ry="4.5" fill="#fbfbf7"/>'
        + rodaja_pepino(40, 57, 4) + rodaja_pepino(48, 58, 4) + rodaja_pepino(70, 53, 4) + rodaja_pepino(78, 54, 4) + '<g fill="#5d8f3c"><circle cx="44" cy="55" r=".8"/><circle cx="74" cy="51" r=".8"/></g>',
    "batido-fresa": vaso(40, 40, 22, "#fbe1e5", "#ecc7cd") + '<path d="M42.6 34L77.4 34L74 77Q73 79 70 79L50 79Q47 79 46 77Z" fill="#f4a7b4"/>'
        + '<rect x="64" y="8" width="4" height="34" rx="2" fill="#5bb0c9" transform="rotate(12 66 25)"/>' + fresa(44, 26, .9) + rodaja_platano(78, 26, 6),
    # Genéricas para las recetas que crea Enrique en la app (una por tipo)
    "_tuya-desayuno": plato() + pan_tostado(46, 60, 1) + '<path d="M70 44L94 44L91 66Q90 70 86 70L78 70Q74 70 73 66Z" fill="#ffffff"/><path d="M93 50Q101 50 101 56Q101 62 92 62" fill="none" stroke="#ffffff" stroke-width="3"/><ellipse cx="82" cy="45" rx="11" ry="2.6" fill="#8a5a33"/>',
    "_tuya-plato": plato() + arroz(46, 60) + pechuga(70, 56) + hojas([(54, 66, 6, 3), (62, 68, 5, 2.6)]),
    "_tuya-picoteo": cuenco("#ffffff", "#ebe5d8", "#f4e6c4") + "".join(aceituna(x, y, c) for x, y, c in [(48, 46, "#556b2f"), (58, 44, "#2b2b22"), (68, 47, "#556b2f"), (62, 50, "#2b2b22")]),
    "_tuya-postre": cuenco("#f6efe2", "#e8dcc6", "#fbfaf6") + fresa(52, 44, .8) + arandano(64, 47) + arandano(70, 45) + '<ellipse cx="60" cy="48" rx="5" ry="2" fill="#f3e6c0"/>',
    # De tu diario
    "tortitas-maiz-nueces": plato() + tortita_arroz(44, 60, 17, 7.5) + tortita_arroz(76, 56, 17, 7.5) + nuez(40, 56) + nuez(50, 59) + nuez(72, 52) + nuez(82, 55) + nuez(60, 70),
    "tortitas-maiz-pavo": plato() + tortita_arroz(44, 60, 17, 7.5) + tortita_arroz(76, 56, 17, 7.5)
        + '<path d="M32 57Q38 50 46 54Q54 50 56 57Q50 62 42 61Q35 62 32 57Z" fill="#f2b8b0"/><path d="M64 53Q70 46 78 50Q86 46 88 53Q82 58 74 57Q67 58 64 53Z" fill="#f2b8b0"/>'
        + '<g fill="none" stroke="#e39b92" stroke-width="1"><path d="M37 56Q44 53 51 56"/><path d="M69 52Q76 49 83 52"/></g>' + tomate_cherry(60, 70, 5),
    "bizcocho-maiz": plato() + '<path d="M34 62L34 44Q34 38 40 38L80 38Q86 38 86 44L86 62Z" fill="#d9952f"/>'
        + '<path d="M36 46Q36 41 41 41L79 41Q84 41 84 46L84 61L36 61Z" fill="#f6cf5c"/>'
        + '<path d="M34 44Q40 34 60 34Q80 34 86 44Q80 40 60 40Q40 40 34 44Z" fill="#b8741f"/>'
        + '<g fill="#e8b643"><circle cx="46" cy="50" r="1.2"/><circle cx="58" cy="54" r="1.2"/><circle cx="70" cy="48" r="1.2"/><circle cx="76" cy="56" r="1.2"/><circle cx="52" cy="57" r="1.2"/></g>'
        + limon(94, 66, 20),
    "natillas": cuenco("#f6efe2", "#e8dcc6", "#f7d77a", "#fbf6ec") + '<g fill="#b07a3d"><circle cx="50" cy="48" r=".9"/><circle cx="58" cy="46" r=".9"/><circle cx="66" cy="49" r=".9"/><circle cx="62" cy="51" r=".9"/><circle cx="54" cy="51" r=".9"/></g>'
        + '<g transform="rotate(-25 92 30)"><rect x="76" y="26" width="34" height="7" rx="3.5" fill="#8a5428"/></g>' + '<ellipse cx="60" cy="48" rx="7" ry="3" fill="#f3e6c0"/>',
    "yogur-coco-frutos-rojos": cuenco("#ffffff", "#ebe5d8", "#fbfaf6") + "".join(arandano(x, y) for x, y in [(46, 47), (52, 50), (70, 47)]) + frambuesa(60, 46) + frambuesa(76, 50)
        + '<g fill="#7aa64a"><ellipse cx="56" cy="51" rx="2" ry="1.1"/><ellipse cx="64" cy="51" rx="2" ry="1.1"/><ellipse cx="42" cy="51" rx="2" ry="1.1"/></g>',
    "fresas-chocolate": plato() + chocolate_bano(42, 58, 1) + chocolate_bano(62, 54, 1) + chocolate_bano(80, 60, 1) + fresa(56, 68, .7),
    "pina-asada": plato() + "".join(f'<g transform="translate({x} {y})"><ellipse cx="0" cy="0" rx="15" ry="7" fill="#e9a530"/><ellipse cx="0" cy="-1" rx="13" ry="6" fill="#f8d250"/>'
                                    '<ellipse cx="0" cy="-1" rx="3.5" ry="1.6" fill="#e9a530"/><g stroke="#c9862a" stroke-width="1.6"><line x1="-9" y1="-4" x2="-4" y2="2"/><line x1="0" y1="-6" x2="4" y2="2"/></g></g>' for x, y in [(46, 60), (72, 58), (60, 68)])
        + '<g fill="#b07a3d"><circle cx="44" cy="58" r=".9"/><circle cx="72" cy="56" r=".9"/><circle cx="62" cy="66" r=".9"/></g>',
    # Menús de la guía de la AEG
    "solomillo-pure": plato() + '<ellipse cx="78" cy="62" rx="18" ry="8" fill="#f1dca0"/><ellipse cx="76" cy="60" rx="12" ry="5" fill="#fbefc9"/>' + filete_ternera(46, 62, 1) + hoja(84, 56, 30) + hoja(90, 60, 70),
    "arroz-salteado-verduras": sarten() + arroz(54, 54, 28, 12) + rodaja_zanahoria(42, 52, 3) + rodaja_zanahoria(64, 58, 3) + judias([(46, 58, 52, 54), (66, 50, 72, 53)])
        + dados([(56, 49), (38, 57), (70, 60)], "#e5484d", 5, 4),
    "macarrones-sarraceno-tomate": plato() + tomate_salsa(60, 62, 32, 12) + macarrones([(48, 60, 20), (60, 57, -15), (72, 62, 30), (54, 66, -40), (68, 55, 10)]) + hoja(60, 52, 10) + hoja(64, 51, 60),
    "ensalada-patata-atun": cuenco(relleno="#f4ecd8") + patatas_dados([(46, 49), (58, 47), (72, 49), (52, 52)]) + dados([(64, 51), (40, 47)], "#c98a6b", 8, 5) + huevo_cocido(66, 45, .8) + aceituna(52, 46, "#556b2f"),
    "acelgas-jamon": plato() + hojas([(46, 60, 14, 7), (62, 64, 12, 6), (74, 58, 13, 6)], "#3f8a4a")
        + '<g stroke="#f3efe3" stroke-width="2" stroke-linecap="round"><line x1="36" y1="62" x2="54" y2="58"/><line x1="64" y1="60" x2="84" y2="56"/></g>'
        + '<g fill="#c0464f"><path d="M50 54Q56 50 62 54Q58 58 52 57Z"/><path d="M68 66Q74 62 80 66Q76 70 70 69Z"/></g>',
    "ensalada-mozzarella-aguacate": plato() + puntos([(44, 60), (60, 56), (76, 62)], "#fbfbf7", 6) + tomate_cherry(52, 67, 5) + tomate_cherry(70, 68, 5)
        + hoja(52, 56, 60, "#a7c957", 3.5, 8) + hoja(68, 58, 60, "#a7c957", 3.5, 8) + hoja(60, 64, -30, "#4aa35e"),
    "arroz-conejo": cazuela_barro("#e7b34a") + muslo(46, 47, -10) + muslo(70, 49, 20) + '<g fill="#d93a2b"><rect x="56" y="42" width="10" height="3" rx="1.5"/><rect x="38" y="51" width="9" height="3" rx="1.5"/></g>' + romero(90, 48, 30),
    "fideos-espelta-cerdo": cazuela_barro("#d98b4a") + fideos(60, 47) + dados([(48, 46), (70, 49), (60, 51)], "#a9653f", 7, 5),
    "sopa-pescado-fideos": cuenco("#ffffff", "#ebe5d8", "#f2c58a") + fideos(60, 49) + gamba(70, 47, 0, .7) + dados([(48, 48), (58, 45)], "#f6f2e9", 7, 5) + cuchara(92, 30, 30),
    "ensalada-cesar": cuenco(relleno="#cfe7a6") + hojas([(46, 47, 10, 4), (66, 46, 11, 4), (58, 51, 9, 3.5)], "#8cc56a") + dados([(52, 46), (70, 50)], "#e7b57d", 8, 6)
        + dados([(60, 44), (44, 51), (76, 47)], "#e2b06e", 5, 5) + puntos([(56, 49), (64, 50), (48, 45)], "#fbf3d6", 1.3),
    "pollo-limon": plato() + pechuga(50, 61, 1) + limon(82, 58) + limon(80, 70, 180) + hoja(34, 58, -30) + hoja(38, 66, 20),
    "berenjena-horno": fuente_horno() + "".join(f'<ellipse cx="{x}" cy="60" rx="22" ry="12" fill="#6a3d74"/><ellipse cx="{x}" cy="59" rx="19" ry="9" fill="#e9d9a8"/>'
        f'<ellipse cx="{x}" cy="59" rx="13" ry="5" fill="#c9442f"/><ellipse cx="{x+2}" cy="58" rx="7" ry="2.6" fill="#f7e7a8"/>' for x in (38, 82)),
    "merluza-espinacas": plato() + hojas([(72, 62, 14, 7), (82, 68, 10, 5)], "#2f7a3f") + pescado_blanco(46, 60, 1) + limon(86, 54),
    "bacalao-papillote": plato() + '<path d="M24 64Q60 30 96 64Q60 78 24 64Z" fill="#f3ead6"/><path d="M24 64Q60 54 96 64" fill="none" stroke="#ddcfb2" stroke-width="2"/>'
        + pescado_blanco(60, 60, .8) + rodaja_zanahoria(44, 63, 3) + rodaja_zanahoria(76, 63, 3) + hoja(60, 52, 80),
    "wok-fideos-pollo": sarten() + fideos(54, 52) + fideos(54, 58) + dados([(44, 54), (62, 52), (54, 60)], "#e7b57d", 8, 6) + dados([(70, 56), (38, 58)], "#3f9a52", 6, 3) + dados([(50, 50)], "#e5484d", 6, 3),
    "endivias-yogur-nueces": plato() + "".join(f'<g transform="rotate({r} {x} {y})"><path d="M{x-16} {y}Q{x} {y-14} {x+16} {y}Q{x} {y+6} {x-16} {y}Z" fill="#e8f0c8"/><path d="M{x-12} {y}Q{x} {y-7} {x+12} {y}" fill="none" stroke="#c7d98d" stroke-width="1.4"/>'
        f'<ellipse cx="{x}" cy="{y-2}" rx="7" ry="2.6" fill="#fbfbf7"/></g>' for x, y, r in [(44, 62, -12), (62, 58, 6), (78, 66, -4)]) + nuez(46, 58) + nuez(78, 61),
    "polenta-bolonesa": plato() + '<rect x="34" y="50" width="52" height="18" rx="5" fill="#f2c94c"/><rect x="34" y="50" width="52" height="5" rx="2.5" fill="#f7d978"/>' + tomate_salsa(60, 52, 22, 6) + hoja(60, 47, 70),
    "crema-patata-puerro": cuenco("#ffffff", "#ebe5d8", "#efe6bf") + remolino() + '<g fill="none" stroke="#7fb35a" stroke-width="1.6"><circle cx="66" cy="50" r="2.5"/><circle cx="52" cy="51" r="2"/><circle cx="72" cy="48" r="1.8"/></g>' + cuchara(92, 30, 30),
    "espaguetis-pesto": plato() + '<ellipse cx="60" cy="60" rx="28" ry="11" fill="#8fbf4f"/>' + fideos(60, 60) + fideos(60, 56) + puntos([(52, 56), (66, 60), (60, 54)], "#efe6c6", 1.6) + hoja(74, 52, 40, "#3f9a52", 3, 5.5),
    "pizza-sarraceno": tabla() + '<ellipse cx="56" cy="58" rx="34" ry="17" fill="#8c5e3a"/><ellipse cx="56" cy="57" rx="29" ry="13" fill="#c9442f"/>'
        + puntos([(44, 54), (60, 52), (70, 60), (50, 62)], "#fbfbf7", 4.5) + hoja(56, 58, 30, "#3f9a52") + hoja(66, 54, -20, "#3f9a52") + aceituna(40, 60) + aceituna(74, 55),
    "ensalada-canonigos-naranja": plato() + "".join(hoja(x, y, r, "#3f8a4a", 3.5, 5.5) for x, y, r in [(42, 60, -30), (50, 56, 20), (58, 64, 70), (70, 56, -10), (78, 64, 40), (64, 60, 0)])
        + gajo_naranja(50, 66, 10) + gajo_naranja(72, 60, -20) + gajo_naranja(60, 54, 0),
    "ensalada-quinoa-escarola": cuenco(relleno="#f3e6c4") + puntos([(44, 49), (50, 47), (56, 50), (62, 46), (68, 49), (74, 47), (52, 52), (66, 52)], "#e3cf9a", 1.3)
        + hojas([(48, 45, 8, 3), (70, 44, 9, 3)], "#c8e39a") + tomate_cherry(60, 48, 3.6) + tomate_cherry(76, 50, 3.2),
    "poke-atun": cuenco(relleno="#ffffff") + dados([(46, 48), (52, 46)], "#d9485a", 7, 6) + hoja(64, 47, 70, "#a7c957", 3, 7) + rodaja_pepino(74, 49, 4) + rodaja_zanahoria(58, 51, 3) + puntos([(48, 51), (55, 50), (70, 45)], "#f7f3e8", .8),
    "arroz-cubana": plato() + arroz(46, 60, 18, 9) + tomate_salsa(68, 66, 14, 6) + huevo_frito(76, 56, .9),
    "estofado-rape": cazuela_barro("#d9824a") + patatas_dados([(48, 47), (70, 49)], "#f2d58a") + dados([(58, 45), (40, 50)], "#f6f2e9", 8, 6) + rodaja_zanahoria(62, 50, 3) + hoja(78, 46, 40),
    "ensalada-pasta-espelta": cuenco(relleno="#f4ecd8") + macarrones([(48, 48, 10), (62, 46, -20), (70, 50, 30)]) + tomate_cherry(56, 50, 3.6) + aceituna(42, 49) + hoja(76, 46, 40),
    "pastel-patata-carne": fuente_horno() + '<rect x="20" y="42" width="80" height="34" rx="8" fill="#9b5a3a"/><rect x="20" y="42" width="80" height="22" rx="8" fill="#f2cf6e"/>'
        + puntos([(34, 50), (52, 47), (70, 52), (86, 48), (44, 56), (78, 57)], "#d9a03e", 2.2),
    "mejillones-vapor": cuenco("#ffffff", "#ebe5d8", "#f2e3b8") + mejillon(46, 47, -10) + mejillon(62, 44, 10) + mejillon(72, 50, -20) + mejillon(54, 52, 15) + limon(86, 36, 20),
    "hamburguesa-conejo": plato() + '<ellipse cx="60" cy="64" rx="22" ry="6" fill="#d9a05a"/><ellipse cx="60" cy="58" rx="23" ry="6" fill="#8a4a2e"/>'
        + '<path d="M36 54Q48 50 60 54Q72 50 84 54L84 56L36 56Z" fill="#8cc56a"/><ellipse cx="60" cy="52" rx="19" ry="3" fill="#e5484d"/>'
        + '<path d="M38 50Q38 34 60 34Q82 34 82 50Z" fill="#e2a85a"/>' + puntos([(52, 40), (62, 38), (70, 43), (56, 45)], "#fbf0d4", 1),
    "crema-chirivia-zanahoria": cuenco(relleno="#f3a95a") + remolino("#fde3c2") + puntos([(56, 47), (60, 46), (64, 47)], "#6c9550", 1.3) + cuchara(92, 30, 30),
    "ensalada-espinacas-huevo": plato() + hojas([(46, 60, 12, 6), (62, 64, 11, 5), (74, 58, 12, 6), (56, 56, 9, 4.5)], "#2f7a3f") + huevo_cocido(50, 60, 1) + huevo_cocido(70, 62, 1) + nuez(62, 54),
    "ensalada-rucula-naranja": plato() + "".join(hoja(x, y, r, "#4f8f3a", 1.8, 7) for x, y, r in [(42, 60, -50), (50, 56, 30), (58, 64, 80), (70, 56, -20), (80, 62, 50), (64, 60, 10)])
        + gajo_naranja(52, 64, -10) + gajo_naranja(74, 60, 15) + dados([(60, 56), (46, 58)], "#f3ead0", 6, 2.5),
    "bocadillo-espelta-pavo": tabla() + '<path d="M18 56Q18 44 30 44L86 44Q98 44 98 56Z" fill="#c08a4a"/><path d="M18 58L98 58Q98 66 86 66L30 66Q18 66 18 58Z" fill="#c08a4a"/>'
        + '<path d="M20 56L96 56L96 59L20 59Z" fill="#f2b8b0"/><path d="M22 55Q30 52 38 55Q46 52 54 55Q62 52 70 55Q78 52 86 55Q92 53 96 55" fill="none" stroke="#8cc56a" stroke-width="2"/>'
        + '<g stroke="#9c6a35" stroke-width="1.4" stroke-linecap="round"><line x1="34" y1="47" x2="40" y2="50"/><line x1="54" y1="47" x2="60" y2="50"/><line x1="74" y1="47" x2="80" y2="50"/></g>',
    "estofado-ternera-patata": cazuela_barro("#b5562e") + dados([(44, 47), (64, 50), (54, 44)], "#7a3b26", 9, 7) + patatas_dados([(38, 52), (72, 46)], "#f2d58a") + rodaja_zanahoria(58, 52, 3.5) + rodaja_zanahoria(48, 44, 3) + hoja(80, 50, 30, "#5c7a3a"),
    "macarrones-sg-ternera-queso": plato() + tomate_salsa(60, 62, 32, 12) + macarrones([(46, 60, 20), (58, 57, -15), (72, 62, 30), (54, 66, -40), (66, 55, 10)]) + puntos([(50, 58), (62, 62), (70, 58), (56, 64)], "#7a3b26", 2) + puntos([(48, 55), (60, 54), (68, 60), (74, 57)], "#f7e08a", 1.4),
    "paella-suave": sarten("#3a3733") + '<ellipse cx="54" cy="53" rx="36" ry="18" fill="#f1b642"/>'
        + "".join(f'<ellipse cx="{x}" cy="{y}" rx="1.8" ry=".9" fill="#f8d47a"/>' for x, y in [(36, 50), (46, 58), (60, 46), (70, 60), (40, 62), (64, 54), (76, 50)])
        + muslo(46, 50, -20) + muslo(68, 56, 30) + judias([(30, 54, 38, 50), (72, 44, 80, 46), (56, 64, 64, 66)], "#4f9a4a") + romero(82, 58, 20),
    "merluza-plancha-zanahoria": plato() + pescado_blanco(46, 60, 1) + rodaja_zanahoria(78, 58, 4.5) + rodaja_zanahoria(88, 64, 4.5) + rodaja_zanahoria(76, 68, 4.5) + limon(88, 52) + hoja(70, 62, 30, "#3f9a52"),
    "pure-calabacin-patata-calabaza": cuenco("#ffffff", "#ebe5d8", "#e7b94a") + '<path d="M46 50Q56 45 66 49Q72 52 78 49" fill="none" stroke="#fbeec0" stroke-width="2.4" stroke-linecap="round"/>'
        + '<g fill="#5f8a3a"><circle cx="54" cy="47" r="1"/><circle cx="62" cy="52" r="1"/><circle cx="70" cy="47" r="1"/></g>'
        + '<rect x="92" y="22" width="9" height="22" rx="4.5" fill="#4f8a3a" transform="rotate(30 96 33)"/>',
    "merienda-tortitas-fruta": plato() + tortita_arroz(44, 60) + fresa(74, 54, .8) + rodaja_kiwi(82, 68, 6) + arandano(64, 66) + arandano(68, 70),
}

if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    for nombre, cuerpo in RECETAS.items():
        with open(os.path.join(OUT, nombre + ".svg"), "w", encoding="utf-8") as f:
            f.write(H + cuerpo + "</svg>\n")
    print(len(RECETAS), "ilustraciones escritas en", os.path.normpath(OUT))
