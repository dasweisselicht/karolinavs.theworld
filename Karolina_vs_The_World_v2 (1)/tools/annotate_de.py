"""German → Russian word-by-word annotation.
Usage: python3 annotate_de.py <chapters.json> <key> <out.js> [--report]
"""
import json, sys, glob, collections, spacy
from pathlib import Path
HERE = Path(__file__).parent

LEX = {}
for f in sorted(glob.glob(str(HERE / 'lex_de_*.txt'))):
    for line in open(f, encoding='utf-8'):
        line = line.rstrip('\n')
        if not line.strip() or line.startswith('#'):
            continue
        lemma, pos, forms, ru = [x.strip() for x in line.split('|')]
        bare = lemma.split(' ', 1)[1] if pos == 'n' and lemma[:4] in ('der ', 'die ', 'das ') else lemma
        bare = bare.split('#')[0]
        LEX.setdefault((bare.lower(), pos), (lemma.split('#')[0], forms, ru))

FORCE = {}
for line in open(str(HERE / 'fix_de.txt'), encoding='utf-8'):
    line = line.strip()
    if line and not line.startswith('#'):
        surf, lemma, pos = [x.strip() for x in line.split('|')]
        FORCE[surf.lower()] = (lemma.lower(), pos)

POSMAP = {'NOUN': 'n', 'VERB': 'v', 'AUX': 'aux', 'ADJ': 'adj', 'ADV': 'adv', 'ADP': 'prep', 'SCONJ': 'conj',
          'CCONJ': 'conj', 'DET': 'det', 'PRON': 'pron', 'NUM': 'num', 'INTJ': 'intj', 'PART': 'part', 'PROPN': 'prop',
          'X': 'intj'}
POSRU = {'n': 'существительное', 'v': 'глагол', 'aux': 'вспомогательный / модальный глагол', 'adj': 'прилагательное',
         'adv': 'наречие', 'prep': 'предлог', 'conj': 'союз', 'det': 'артикль / местоимение-определитель',
         'pron': 'местоимение', 'num': 'числительное', 'intj': 'междометие', 'part': 'частица', 'prop': 'имя собственное'}
FALLBACK = ['v', 'n', 'adj', 'adv', 'aux', 'prep', 'conj', 'pron', 'det', 'num', 'intj', 'part', 'prop']
CASE = {'Nom': 'Nominativ', 'Acc': 'Akkusativ', 'Dat': 'Dativ', 'Gen': 'Genitiv'}
GEN = {'Masc': 'м. р.', 'Fem': 'ж. р.', 'Neut': 'ср. р.'}
NUM = {'Sing': 'Singular', 'Plur': 'Plural'}


def lookup(lemma, pos):
    lemma = lemma.lower()
    if (lemma, pos) in LEX:
        return pos, LEX[(lemma, pos)]
    for p in FALLBACK:
        if (lemma, p) in LEX:
            return p, LEX[(lemma, p)]
    return None, None


def grammar(t, pos):
    m = t.morph.to_dict()
    g = []
    if pos in ('v', 'aux'):
        vf, tense, mood = m.get('VerbForm'), m.get('Tense'), m.get('Mood')
        if vf == 'Inf':
            g.append('Infinitiv' + (' (zu + Inf.)' if t.tag_ == 'VVIZU' else ''))
        elif vf == 'Part':
            g.append('Partizip II')
        elif mood == 'Imp':
            g.append('Imperativ')
        elif vf == 'Fin':
            if mood == 'Sub':
                g.append('Konjunktiv II' if tense == 'Past' else 'Konjunktiv I')
            else:
                g.append('Präteritum' if tense == 'Past' else 'Präsens')
            if m.get('Person'):
                g.append(f"{m['Person']}-е лицо")
            if m.get('Number'):
                g.append(NUM[m['Number']])
    elif pos in ('n', 'adj', 'det', 'pron', 'num', 'prop'):
        if pos == 'adj' and m.get('Degree') in ('Cmp', 'Sup'):
            g.append('Komparativ' if m['Degree'] == 'Cmp' else 'Superlativ')
        if pos == 'pron' and m.get('PronType') == 'Prs' and m.get('Reflex') == 'Yes':
            g.append('возвратное')
        if pos in ('det', 'pron') and m.get('Poss') == 'Yes':
            g.append('притяжательное')
        if m.get('Case'):
            g.append(CASE.get(m['Case'], m['Case']))
        if m.get('Gender') and pos not in ('n', 'prop'):
            g.append(GEN.get(m['Gender'], ''))
        if m.get('Number'):
            g.append(NUM[m['Number']])
    return ' · '.join(x for x in g if x)


def main():
    src, key, out = sys.argv[1:4]
    report = '--report' in sys.argv
    meta = json.load(open(src, encoding='utf-8'))
    chapters = meta['chapters'] if isinstance(meta, dict) else meta
    nlp = spacy.load('de_core_news_md')
    table, index = [], {}
    misses = collections.Counter()

    def add(entry):
        k = json.dumps(entry, ensure_ascii=False)
        if k not in index:
            index[k] = len(table)
            table.append(entry)
        return index[k]

    out_ch = []
    for ch in chapters:
        paras = []
        for p in ch['paragraphs']:
            doc = nlp(p)
            seq = []
            for t in doc:
                text = t.text
                if not any(c.isalpha() for c in text):
                    seq.append(text + t.whitespace_)
                    continue
                low = text.lower()
                pos = POSMAP.get(t.pos_, 'x')
                lemma = t.lemma_
                if pos == 'aux' and t.lemma_.lower() in ('sein', 'haben', 'werden') and not any(c.dep_ == 'oc' for c in t.children):
                    pos = 'v'  # full verb / copula, not an auxiliary
                note = ''
                # separable verbs
                if t.dep_ == 'svp' and t.head.pos_ in ('VERB', 'AUX'):
                    head_lemma = FORCE.get(t.head.text.lower(), (t.head.lemma_.lower(), 'v'))[0]
                    cand = low + head_lemma
                    if (cand, 'v') in LEX:
                        lemma, pos, note = cand, 'v', f'отделяемая приставка глагола {cand}'
                else:
                    if low in FORCE:
                        lemma, pos = FORCE[low]
                    for c in t.children:
                        if c.dep_ == 'svp':
                            cand = c.text.lower() + lemma.lower()
                            if (cand, 'v') in LEX:
                                lemma, pos, note = cand, 'v', f'глагол с отделяемой приставкой {c.text}-'
                p2, e = lookup(lemma, pos)
                if not e:
                    p2, e = lookup(low, pos)
                if not e:
                    misses[(lemma, t.pos_, text)] += 1
                    seq.append(text + t.whitespace_)
                    continue
                lem, forms, ru = e
                gram = note if note.startswith('отделяемая') else ' · '.join(x for x in [grammar(t, p2), note] if x)
                entry = [lem, POSRU[p2], gram, ru, forms]
                seq.append([text, add(entry)])
                if t.whitespace_:
                    seq.append(t.whitespace_)
            merged = []
            for x in seq:
                if isinstance(x, str) and merged and isinstance(merged[-1], str):
                    merged[-1] += x
                else:
                    merged.append(x)
            paras.append(merged)
        out_ch.append({k: v for k, v in ch.items() if k != 'paragraphs'} | {'paragraphs': paras})
    data = {'lang': 'de', 'entries': table, 'chapters': out_ch}
    with open(out, 'w', encoding='utf-8') as f:
        f.write('window.KVW_TEXTS = window.KVW_TEXTS || {};\n')
        f.write(f'window.KVW_TEXTS[{json.dumps(key)}] = ')
        json.dump(data, f, ensure_ascii=False, separators=(',', ':'))
        f.write(';\n')
    total = sum(1 for c in out_ch for p in c['paragraphs'] for x in p if isinstance(x, list))
    print(f'{key}: {total} annotated tokens, {len(table)} entries, {sum(misses.values())} misses ({len(misses)} unique)')
    if report:
        for (l, p, s), n in sorted(misses.items(), key=lambda x: x[0][0].lower()):
            print(f'  {s}|{l}|{p} x{n}')


if __name__ == '__main__':
    main()
