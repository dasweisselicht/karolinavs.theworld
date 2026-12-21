"""English → Russian word-by-word annotation for reader texts.
Usage: python3 annotate_en.py <chapters.json> <out_key> <out.js> [--report]
chapters.json: [{title, ru, paragraphs:[str]}]
"""
import json, re, sys, glob, collections, spacy
from pathlib import Path
HERE = Path(__file__).parent

LEX = {}
for f in sorted(glob.glob(str(HERE / 'lex_en_*.txt'))):
    for line in open(f, encoding='utf-8'):
        line = line.rstrip('\n')
        if not line.strip() or line.startswith('#'):
            continue
        lemma, pos, forms, ru = line.split('|')
        LEX.setdefault((lemma.strip().lower(), pos.strip()), (lemma.strip(), forms.strip(), ru.strip()))

POSMAP = {'NOUN': 'n', 'VERB': 'v', 'AUX': 'aux', 'ADJ': 'adj', 'ADV': 'adv', 'ADP': 'prep', 'SCONJ': 'conj',
          'CCONJ': 'conj', 'DET': 'det', 'PRON': 'pron', 'NUM': 'num', 'INTJ': 'intj', 'PART': 'part', 'PROPN': 'prop'}
POSRU = {'n': 'существительное', 'v': 'глагол', 'aux': 'вспомогательный / модальный глагол', 'adj': 'прилагательное',
         'adv': 'наречие', 'prep': 'предлог', 'conj': 'союз', 'det': 'артикль / определитель', 'pron': 'местоимение',
         'num': 'числительное', 'intj': 'междометие', 'part': 'частица', 'prop': 'имя собственное', 'phr': 'фразовый глагол'}
FALLBACK = ['v', 'n', 'adj', 'adv', 'prep', 'conj', 'pron', 'det', 'aux', 'num', 'intj', 'part', 'prop', 'phr']
FORCE = {'oven': ('oven', 'n'), 'bake': ('bake', 'n'), 'others': ('other', 'pron'), 'save': ('save', 'prep'),
         'feeling': ('feel', 'v'), 'tremble': ('tremble', 'v'), 'silent': ('silent', 'adj'), 'papery': ('papery', 'adj'),
         'noontide': ('noontide', 'n'), 'scrub': ('scrub', 'v'), 'came': ('come', 'v'), 'staying': ('stay', 'v'),
         'awhile': ('awhile', 'adv'), 'santas': ('santa', 'prop'), 'aladin': ('aladin', 'prop')}
CLITICS = {"n’t", "’s", "’d", "’ll", "’m", "’re", "’ve", "n't", "'s", "'d", "'ll", "'m", "'re", "'ve"}


def lookup(lemma, pos):
    lemma = lemma.lower().replace("'", "’")
    if (lemma, pos) in LEX:
        return pos, LEX[(lemma, pos)]
    for p in FALLBACK:
        if (lemma, p) in LEX:
            return p, LEX[(lemma, p)]
    return None, None


def grammar(t, pos):
    m = t.morph.to_dict()
    g = []
    if pos in ('n',):
        g.append('мн. ч.' if m.get('Number') == 'Plur' else 'ед. ч.')
    elif pos in ('v', 'aux'):
        vf, tense = m.get('VerbForm'), m.get('Tense')
        if t.tag_ == 'VB' and m.get('Mood') == 'Imp':
            g.append('повелительное наклонение')
        elif t.tag_ == 'VB':
            g.append('начальная форма (инфинитив)')
        elif t.tag_ == 'VBD':
            g.append('прошедшее время (Past Simple)')
        elif t.tag_ == 'VBN':
            g.append('причастие прошедшего времени (V3)')
        elif t.tag_ == 'VBG':
            g.append('форма на -ing (причастие / герундий)')
        elif t.tag_ == 'VBZ':
            g.append('настоящее время, 3-е л. ед. ч.')
        elif t.tag_ == 'VBP':
            g.append('настоящее время')
        elif t.tag_ == 'MD':
            pass
    elif pos == 'adj':
        if m.get('Degree') == 'Cmp':
            g.append('сравнительная степень')
        elif m.get('Degree') == 'Sup':
            g.append('превосходная степень')
    elif pos == 'adv':
        if t.tag_ == 'RBR':
            g.append('сравнительная степень')
    elif pos == 'pron':
        if m.get('Poss') == 'Yes':
            g.append('притяжательное')
        elif m.get('Reflex') == 'Yes':
            g.append('возвратное')
        elif m.get('Case') == 'Acc':
            g.append('объектный падеж')
        if m.get('Person'):
            g.append(f"{m['Person']}-е лицо")
        if m.get('Number'):
            g.append('мн. ч.' if m['Number'] == 'Plur' else 'ед. ч.')
    return ' · '.join(g)


def main():
    src, key, out = sys.argv[1:4]
    report = '--report' in sys.argv
    meta = json.load(open(src, encoding='utf-8'))
    chapters = meta['chapters'] if isinstance(meta, dict) else meta
    nlp = spacy.load('en_core_web_md')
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
                if pos == 'aux' and t.dep_ not in ('aux', 'auxpass') and t.lemma_.lower() in ('be', 'have', 'do', 'get'):
                    pos = 'v'  # copula / full verb
                entry = None
                # clitics
                if low.replace("'", "’") in {c.replace("'", "’") for c in CLITICS}:
                    cl = low.replace("'", "’")
                    if cl == '’s':
                        cpos = 'part' if t.tag_ == 'POS' else ('pron' if t.pos_ == 'PRON' else 'aux')
                    elif cl == 'n’t':
                        cpos = 'part'
                    else:
                        cpos = 'aux'
                    p2, e = lookup(cl, cpos)
                    if e:
                        lem = {'n’t': 'not', '’ll': 'will', '’m': 'am → be', '’re': 'are → be', '’ve': 'have',
                               '’d': 'would / had', '’s': {'part': '’s (притяжательный)', 'pron': 'us', 'aux': 'is / has'}[cpos]}[cl]
                        entry = [lem, POSRU[p2], 'сокращённая форма', e[2], '']
                if entry is None:
                    # phrasal verb: particle or its head
                    phr = None
                    if t.dep_ == 'prt':
                        phr = (t.head.lemma_.lower() + ' ' + low, t.head)
                    else:
                        for c in t.children:
                            if c.dep_ == 'prt':
                                phr = (t.lemma_.lower() + ' ' + c.text.lower(), t)
                    if phr and (phr[0], 'phr') in LEX:
                        lem, forms, ru = LEX[(phr[0], 'phr')]
                        gram = 'частица фразового глагола' if t.dep_ == 'prt' else grammar(t, 'v')
                        entry = [lem, POSRU['phr'], gram, ru, forms]
                if entry is None:
                    lemma = t.lemma_ if t.pos_ == 'PROPN' else t.lemma_.lower()
                    if low in FORCE:
                        lemma, pos = FORCE[low]
                    p2, e = lookup(lemma, pos)
                    if not e:
                        p2, e = lookup(low, pos)
                    if not e:
                        misses[(lemma, t.pos_, text)] += 1
                        seq.append(text + t.whitespace_)
                        continue
                    lem, forms, ru = e
                    if p2 == 'prop' and t.pos_ == 'PROPN':
                        lem = text if text[0].isupper() else lem
                    entry = [lem, POSRU[p2], grammar(t, p2), ru, forms]
                seq.append([text, add(entry)])
                if t.whitespace_:
                    seq.append(t.whitespace_)
            # merge adjacent strings
            merged = []
            for x in seq:
                if isinstance(x, str) and merged and isinstance(merged[-1], str):
                    merged[-1] += x
                else:
                    merged.append(x)
            paras.append(merged)
        out_ch.append({k: v for k, v in ch.items() if k != 'paragraphs'} | {'paragraphs': paras})
    data = {'lang': 'en', 'entries': table, 'chapters': out_ch}
    if isinstance(meta, dict):
        data |= {k: v for k, v in meta.items() if k != 'chapters'}
    with open(out, 'w', encoding='utf-8') as f:
        f.write('window.KVW_TEXTS = window.KVW_TEXTS || {};\n')
        f.write(f'window.KVW_TEXTS[{json.dumps(key)}] = ')
        json.dump(data, f, ensure_ascii=False, separators=(',', ':'))
        f.write(';\n')
    total = sum(1 for c in out_ch for p in c['paragraphs'] for x in p if isinstance(x, list))
    print(f'{key}: {total} annotated tokens, {len(table)} entries, {sum(misses.values())} misses')
    if report:
        for (l, p, s), n in sorted(misses.items()):
            print(f'  MISS {l}|{p}|{s} x{n}')


if __name__ == '__main__':
    main()
