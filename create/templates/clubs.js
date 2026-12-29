// Colours and short codes for well-known clubs, shown on a plain shield until the user adds that club's crest.
// No club artwork is kept here: crests belong to the clubs, so the user adds their own files.
// code | shield | trim | letters | names, the first being the usual one
{
const LIST = `
ARS|#db0007|#ffffff|#ffffff|Arsenal
AVL|#670e36|#95bfe5|#ffffff|Aston Villa,Villa
BOU|#c8102e|#0b0b0b|#ffffff|Bournemouth
BRE|#d20000|#ffffff|#ffffff|Brentford
BHA|#0057b8|#ffffff|#ffffff|Brighton,Brighton and Hove Albion
BUR|#6c1d45|#99d6ea|#ffffff|Burnley
CHE|#034694|#ffffff|#ffffff|Chelsea
COV|#59a9e6|#ffffff|#0b1a30|Coventry,Coventry City
CRY|#1b458f|#c4122e|#ffffff|Crystal Palace
EVE|#003399|#ffffff|#ffffff|Everton
FUL|#ffffff|#0b0b0b|#0b0b0b|Fulham
IPS|#0044aa|#ffffff|#ffffff|Ipswich,Ipswich Town
LEE|#ffffff|#1d428a|#1d428a|Leeds,Leeds United
LEI|#003090|#fdbe11|#ffffff|Leicester,Leicester City
LIV|#c8102e|#f6eb61|#ffffff|Liverpool
MCI|#6cabdd|#ffffff|#1c2c5b|Man City,Manchester City
MUN|#da291c|#fbe122|#ffffff|Man United,Man Utd,Manchester United,Manchester Utd,Man U
NEW|#1a1a1a|#ffffff|#ffffff|Newcastle,Newcastle United
NFO|#dd0000|#ffffff|#ffffff|Nottingham Forest,Nottm Forest,Forest
SOU|#d71920|#ffffff|#ffffff|Southampton
SUN|#eb172b|#ffffff|#ffffff|Sunderland
TOT|#ffffff|#132257|#132257|Tottenham,Tottenham Hotspur,Spurs
WHU|#7a263a|#1bb1e7|#ffffff|West Ham,West Ham United
WOL|#fdb913|#231f20|#231f20|Wolves,Wolverhampton,Wolverhampton Wanderers
RMA|#ffffff|#c9a227|#1c2f6b|Real Madrid
BAR|#a50044|#004d98|#ffffff|Barcelona,Barca
ATM|#cb3524|#272e61|#ffffff|Atletico Madrid,Atletico,Atletico de Madrid
ATH|#ee2523|#ffffff|#ffffff|Athletic Club,Athletic Bilbao
BET|#00954c|#ffffff|#ffffff|Real Betis,Betis
RSO|#0067b1|#ffffff|#ffffff|Real Sociedad
SEV|#ffffff|#d81e05|#d81e05|Sevilla
VAL|#ffffff|#ee3524|#0b0b0b|Valencia
VIL|#ffe667|#005187|#005187|Villarreal
FCB|#dc052d|#0066b2|#ffffff|Bayern Munich,Bayern,Bayern Munchen
BVB|#fde100|#0b0b0b|#0b0b0b|Borussia Dortmund,Dortmund
B04|#0b0b0b|#e32221|#ffffff|Bayer Leverkusen,Leverkusen
RBL|#ffffff|#dd0741|#dd0741|RB Leipzig,Leipzig
SGE|#0b0b0b|#e1000f|#ffffff|Eintracht Frankfurt,Frankfurt
JUV|#ffffff|#0b0b0b|#0b0b0b|Juventus,Juve
MIL|#fb090b|#0b0b0b|#ffffff|AC Milan,Milan
INT|#0068a8|#0b0b0b|#ffffff|Inter,Inter Milan,Internazionale
NAP|#12a0d7|#ffffff|#ffffff|Napoli
ROM|#8e1f2f|#f0bc42|#ffffff|Roma,AS Roma
LAZ|#87d8f7|#ffffff|#15366f|Lazio
ATA|#1e71b8|#0b0b0b|#ffffff|Atalanta
FIO|#482e92|#ffffff|#ffffff|Fiorentina
PSG|#004170|#da291c|#ffffff|Paris Saint-Germain,Paris SG,Paris Saint Germain
OM|#ffffff|#2faee0|#1d6fa5|Marseille,Olympique Marseille,Olympique de Marseille
OL|#ffffff|#da001a|#14387f|Lyon,Olympique Lyonnais
ASM|#e51b22|#ffffff|#ffffff|Monaco,AS Monaco
SLB|#e20613|#ffffff|#ffffff|Benfica
FCP|#00428c|#ffffff|#ffffff|Porto
SCP|#008057|#ffffff|#ffffff|Sporting,Sporting CP,Sporting Lisbon
AJA|#ffffff|#d2122e|#d2122e|Ajax
PSV|#ed1c24|#ffffff|#ffffff|PSV Eindhoven
FEY|#e30613|#0b0b0b|#ffffff|Feyenoord
CEL|#018749|#ffffff|#ffffff|Celtic
RAN|#1b458f|#ffffff|#ffffff|Rangers
GAL|#a90432|#fdb912|#fdb912|Galatasaray
FEN|#002d72|#ffed00|#ffed00|Fenerbahce
BJK|#0b0b0b|#ffffff|#ffffff|Besiktas
NAS|#ffe000|#1d3f8f|#1d3f8f|Al Nassr
HIL|#0a4ea2|#ffffff|#ffffff|Al Hilal
ITT|#ffd500|#0b0b0b|#0b0b0b|Al Ittihad
AHL|#00704a|#ffffff|#ffffff|Al Ahli
MIA|#f7b5cd|#0b0b0b|#0b0b0b|Inter Miami
FLA|#c52613|#0b0b0b|#ffffff|Flamengo
PAL|#006437|#ffffff|#ffffff|Palmeiras
BOC|#103f79|#f3b229|#f3b229|Boca Juniors,Boca
RIV|#ffffff|#e3121b|#e3121b|River Plate`;
const plain = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ı/g, 'i').replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim(), short = t => plain(t).replace(/\b(fc|afc|cf)\b/g, ' ').replace(/\s+/g, ' ').trim() || plain(t);
const known = new Map(); LIST.trim().split('\n').forEach(l => { const [code, bg, trim, ink, names] = l.split('|'), n = names.split(','), club = { code, bg, trim, ink, name: n[0], id: 'club:' + plain(n[0]) }; [code, ...n].forEach(x => known.set(short(x), club)); });
const NOISE = /\b(logo|logos|crest|badge|escudo|emblem|icon|png|svg|hd|new|transparent|football|club|copy|\d+|\d+px|\d+x\d+)\b/g;
window.Clubs = {
  find: name => known.get(short(name)) || null,
  // What a crest is stored under. Every spelling of a known club shares one.
  key: name => known.get(short(name))?.id || String(name || '').trim().toLowerCase(),
  // The club a crest file is for, going by its name, such as "manchester-united-logo.png".
  fromFile(file) {
    const base = String(file).replace(/\.[a-z0-9]+$/i, ''), full = short(base), t = full.replace(NOISE, ' ').replace(/\s+/g, ' ').trim(); if (known.has(full)) return known.get(full).name; if (known.has(t)) return known.get(t).name;
    const hit = [...known.keys()].filter(k => k.includes(' ') && ` ${full} `.includes(` ${k} `)).sort((a, b) => b.length - a.length)[0]; return hit ? known.get(hit).name : t.replace(/\b[a-z]/g, m => m.toUpperCase());
  }
};
}
