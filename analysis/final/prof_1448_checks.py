"""Checks for the make-up final question bank (site/alt/bank.js).

Run: python3 prof_1448_checks.py        (needs node, to read bank.js)

Three parts:
A. Every question (18 slots of the final, two types of the make-up midterm, their twins, the extra types) has a check here that works the answer out again by
   computation and looks for it in the answer text. A question without a check fails the run.
B. An equation audit: every chain of equalities and inequalities in the written answers is parsed and evaluated on random
   numbers that satisfy the assumptions the proof itself states. Equations that are meant to be false (the assumption of a
   proof by contradiction, "would give 0 = -2") are listed by hand in HYPO and must really be false.
C. The source tables of the three papers add up, the final's agrees with final_1448_questions.csv, the second practice
   paper has 40 marks, and the questions cover the sections of the plan and the examples of the slides.
"""
import csv, itertools, json, math, os, random, re, subprocess, sys
from fractions import Fraction as F

HERE = os.path.dirname(os.path.abspath(__file__))
BANKJS = os.path.join(HERE, '..', '..', 'site', 'alt', 'bank.js')
DUMP = ('global.window={};require(process.argv[1]);process.stdout.write(JSON.stringify('
        '{BANK:window.BANK,MORE:window.MORE,EXTRA:window.EXTRA,RELS:window.RELS,PROF:window.PROF,FORM2:window.FORM2}))')
if os.environ.get('BANK_JSON'):                                               # a changed copy, to test the checks themselves
    D = json.load(open(os.environ['BANK_JSON'], encoding='utf-8'))
else:
    D = json.loads(subprocess.run(['node', '-e', DUMP, os.path.abspath(BANKJS)], capture_output=True, text=True, check=True).stdout)
random.seed(1448)
N, BAD = 0, []
FN = set()                                                                    # letters read as functions, not as products


def check(ok, msg):
    global N
    N += 1
    if not ok:
        BAD.append(msg)


ITEMS = {}
for s in D['BANK'] + D['MORE']:
    for t in [s['orig']] + s['tw']:
        check(t['id'] not in ITEMS, 'duplicate id ' + t['id'])
        ITEMS[t['id']] = t
for x in D['EXTRA']:
    ITEMS[x['id']] = x


def lines(t):
    """the English lines of an answer"""
    return [p[1] for b in t['sol'] if 'st' in b for p in b['st'] if p[1]]


def table(t):
    return next(b['tt'] for b in t['sol'] if 'tt' in b)


def text(t):
    return '\n'.join(lines(t))


DONE = set()


def item(*ids, must=()):
    def deco(f):
        for i in ids:
            DONE.add(i)
            t = ITEMS[i]
            for m in must:
                check(m in text(t), f'{i}: the answer should contain {m!r}')
            try:
                f(i, t)
            except Exception as e:                                             # a broken check is a failed check
                check(False, f'{i}: {type(e).__name__}: {e}')
        return f
    return deco


# ---------------------------------------------------------------- A. one check per question
E = frozenset()


def S(*x):
    return frozenset(x)


def powerset(a):
    a = list(a)
    return S(*[frozenset(c) for r in range(len(a) + 1) for c in itertools.combinations(a, r)])


def truths(t):
    return [w == 'True' for w in re.findall(r'\((?:i|ii|iii)\) (True|False)\.', text(t))]


def read(s):
    """a set as printed, such as {0, {∅}, (1, {2})}: braces give a frozenset, brackets a tuple"""
    toks = re.findall(r'[{}(),]|∅|−?\d+|[a-z]', s)
    assert ''.join(toks) == re.sub(r'\s', '', s), s
    pos = 0

    def one_():
        nonlocal pos
        c = toks[pos]
        pos += 1
        if c in '{(':
            out = [one_()]
            while toks[pos] == ',':
                pos += 1
                out.append(one_())
            assert toks[pos] == ('}' if c == '{' else ')'), s
            pos += 1
            assert c == '(' or len(set(out)) == len(out), 'an element written twice in ' + s
            return frozenset(out) if c == '{' else tuple(out)
        return frozenset() if c == '∅' else c if c.isalpha() else int(c.replace('−', '-'))
    v = one_()
    assert pos == len(toks), s
    return v


def named(name, txt):
    """the set printed after 'name = ' in a text; it ends where its braces close"""
    a = re.search(r'(?<!× )(?<!\w)' + re.escape(name) + r' = (?=\{)', txt).end()
    d = 0
    for j in range(a, len(txt)):
        d += (txt[j] == '{') - (txt[j] == '}')
        if d == 0:
            return read(txt[a:j + 1])
    raise ValueError(name)


SETS = {
    '1a-0': (lambda A: [S(1) in A, S(1) <= A, S(E, S(1)) <= A], S(E, S(1), S(1, 2))),
    '1a-1': (lambda A: [S(2) in A, S(1, 2) <= A, S(1, S(2)) <= A], S(1, S(2), S(1, 2))),
    '1a-2': (lambda A: [S(E) in A, S(E) <= A, S(S(E)) in A], S(E, S(E))),
    '1a-3': (lambda A: [S(1) <= A, S(1, 2) <= A, S(S(1)) <= A], S(1, S(1), S(1, 2))),
    '1a-4': (lambda A: [E in S(E), E == S(E), E in E], E),
    '1a-5': (lambda A: [S(1) in powerset(A), S(S(1)) in powerset(A), 1 in powerset(A)], S(1, S(1))),
}


@item(*SETS)
def _(i, t):
    f, A = SETS[i]
    check(truths(t) == f(A), f'{i}: true/false answers {truths(t)} should be {f(A)}')


MEMBER = {   # what the question asks for, in the letters of the answer
    '1a-6': (['A ∈ B', 'A ⊆ C'], lambda A, B, C: A in B and A <= C), '1a-7': (['A ∈ B', 'B ∈ C', 'A ∉ C'], lambda A, B, C: A in B and B in C and A not in C),
    '1a-8': (['A ∈ B', 'A ⊆ B'], lambda A, B: A in B and A <= B),
}


@item(*MEMBER)
def _(i, t):
    says, f = MEMBER[i]
    ls = text(t)
    check(f(*[named(x, ls) for x in ('AB' if i == '1a-8' else 'ABC')]), f'{i}: the example does not work')
    for m in says:
        check(m in ls and (m in t['q'] or i == '1a-8'), f'{i}: {m}')
    sets = {x: named(x, ls) for x in ('AB' if i == '1a-8' else 'ABC')}
    val = lambda u: sets[u] if u in sets else read(u)
    facts = [(x, '∈', y) for x, y in re.findall(r'since (\S+) is (?:one of )?the elements? of ([ABC])', ls)]
    facts += re.findall(r'(?:since |Also |^)(\S+) (∈|∉|⊆) ([ABC])\b', ls, re.M) + [(b, '∈', a) for a, b in re.findall(r'the only element of ([ABC]) is (\S+),', ls)]
    check(len(facts) == 2 * len(says) and all({'∈': lambda a, b: a in b, '∉': lambda a, b: a not in b, '⊆': lambda a, b: a <= b}[o](val(x), val(y)) for x, o, y in facts), f'{i}: {facts}')
    check(i != '1a-7' or 'and {1} ≠ {{1}}.' in ls, i)


check(len(powerset(S(1, S(1)))) == 4 and 'P(A) = {∅, {1}, {{1}}, {1, {1}}}' in text(ITEMS['1a-5']), '1a-5: P(A)')


@item('1a-9', must=['S₁: Yes. −2 is one of the elements listed in S₁.', 'S₂: No. −2 ∉ N, so −2 ∉ S₂.', 'S₃: Yes. |−2| = 2 = −(−2).',
                    'S₄: No. Every element of S₄ is a set of two numbers, and −2 is not a set.'])
def _(i, t):
    s1, s4 = named('S₁', t['q']), named('S₄', t['q'])
    check('S₂ = {x ∈ N : −x ∈ N}' in t['q'] and 'S₃ = {x ∈ Z : |x| = −x}' in t['q'], i)
    check([-2 in s1, -2 > 0, abs(-2) == 2, -2 in s4] == [True, False, True, False], i)
    check(all(isinstance(x, frozenset) and len(x) == 2 for x in s4), i)


def logic(f):
    """a header such as '(P ⇒ Q) ⇒ (∼Q ⇒ ∼P)' as a function of the truth values of its letters"""
    toks = re.findall(r'[PQR]|[∼∧∨⇒⇔()]', f)
    pos = 0

    def atom():
        nonlocal pos
        c = toks[pos]
        pos += 1
        if c == '∼':
            g = atom()
            return lambda v: not g(v)
        if c == '(':
            g = imp()
            pos += 1
            return g
        return lambda v: v[c]

    def junc():
        nonlocal pos
        g = atom()
        while pos < len(toks) and toks[pos] in '∧∨':
            c = toks[pos]
            pos += 1
            g = (lambda g, h, c: lambda v: (g(v) and h(v)) if c == '∧' else (g(v) or h(v)))(g, atom(), c)
        return g

    def imp():
        nonlocal pos
        g = junc()
        if pos < len(toks) and toks[pos] == '⇒':
            pos += 1
            h = imp()
            return lambda v: (not g(v)) or h(v)
        if pos < len(toks) and toks[pos] == '⇔':
            pos += 1
            h = imp()
            return lambda v: g(v) == h(v)
        return g
    g = imp()
    assert pos == len(toks), f
    return g


@item('1b-0', '1b-1', '1b-2', '1b-3', '1b-4', '1b-5', '1b-6', '1b-7')
def _(i, t):
    tab = table(t)
    heads = tab['h']
    whole = re.search(r'S: (.*?)\.?$', t['q'], re.M)
    letters = [h for h in heads if h in 'PQR']
    order = [''.join(r[:len(letters)]) for r in tab['r']]
    check(order == [''.join(c) for c in itertools.product('TF', repeat=len(letters))], f'{i}: order of the rows')
    cols = {}
    for j, h in enumerate(heads):
        g = logic(whole.group(1) if h == 'S' else h)
        cols[h] = [r[j] for r in tab['r']]
        for r in tab['r']:
            v = {p: r[k] == 'T' for k, p in enumerate(letters)}
            check(('T' if g(v) else 'F') == r[j], f'{i}: column {h}, row {r}')
    last = cols[heads[-1]]
    kind = 'a tautology' if set(last) == {'T'} else 'a contradiction' if set(last) == {'F'} else 'neither'
    if i in ('1b-5', '1b-7'):
        l, r = re.search(r'show that (.*) ≡ (.*?)(?:\.|, where)', t['q']).groups()
        check(cols[l] == cols[r] == last and f'so {l} ≡ {r}.' in text(t) and f'The columns of {l} and {r} are the same' in text(t), i)
    else:
        check(f'is {kind}' in text(t), f'{i}: the conclusion should be {kind}')
        # the statement in the question is the last column
        q = whole.group(1) if whole else re.search(r'whether (.*)\n', t['q']).group(1)
        check(whole or q == heads[-1], f'{i}: last column {heads[-1]} is not the question {q}')


# negations: the answer must be the mechanical negation, checked as strings and on random finite models
NEG = {
    '1c-0': ('∀ε > 0, ∃δ > 0, ∀x ∈ R, (|x| < δ ⇒ x² < ε)', '∃ε > 0, ∀δ > 0, ∃x ∈ R, (|x| < δ ∧ x² ≥ ε)'),
    '1c-1': ('∀ε > 0, ∃N ∈ N, ∀n ∈ N, (n > N ⇒ 1/n < ε)', '∃ε > 0, ∀N ∈ N, ∃n ∈ N, (n > N ∧ 1/n ≥ ε)'),
    '1c-3': ('∀ε > 0, ∃δ > 0, ∀x ∈ D, (|x − 1| < δ ⇒ |f(x) − 3| < ε)', '∃ε > 0, ∀δ > 0, ∃x ∈ D, (|x − 1| < δ ∧ |f(x) − 3| ≥ ε)'),
    '1c-4': ('∀x ∈ R, ∃y ∈ R, x + 1 < y', '∃x ∈ R, ∀y ∈ R, x + 1 ≥ y'),
    '1c-5': ('∃x ∈ R, ∀y ∈ R, (x < y ∨ x² = y)', '∀x ∈ R, ∃y ∈ R, (x ≥ y ∧ x² ≠ y)'),
}


def negate(s):
    body = re.search(r'(?:[∀∃][^,]*, )+', s)
    quant, rest = body.group(0), s[body.end():]
    quant = quant.translate(str.maketrans('∀∃', '∃∀'))
    par = rest.startswith('(')
    rest = rest[1:-1] if par else rest
    flip = lambda u: u.translate(str.maketrans({'<': '≥', '≥': '<', '=': '≠', '≠': '=', '>': '≤', '≤': '>'}))
    if ' ⇒ ' in rest:
        p, q = rest.split(' ⇒ ')
        rest = p + ' ∧ ' + flip(q)
    elif ' ∨ ' in rest:
        rest = ' ∧ '.join(flip(u) for u in rest.split(' ∨ '))
    elif ' ∧ ' in rest:
        rest = ' ∨ '.join(flip(u) for u in rest.split(' ∧ '))
    else:
        rest = flip(rest)
    return quant + ('(' + rest + ')' if par else rest)


@item(*NEG)
def _(i, t):
    q, ans = NEG[i]
    check(q in t['q'], f'{i}: question text')
    check(negate(q) == ans, f'{i}: mechanical negation gives {negate(q)}')
    check(lines(t) == [ans], f'{i}: answer text')


NEG2 = {   # two statements each, and what the negation says in numbers
    '1c-6': (['∃x ∈ R, x² = 4', '∀n ∈ N, n < 4 ∨ n > 7'], ['∀x ∈ R, x² ≠ 4', '∃n ∈ N, n ≥ 4 ∧ n ≤ 7'], [False, True]),
    '1c-7': (['∀x ∈ R, x² > 0', '∃n ∈ Z, n ≥ 2 ∧ n < 5'], ['∃x ∈ R, x² ≤ 0', '∀n ∈ Z, n < 2 ∨ n ≥ 5'], [True, False]),
}


@item(*NEG2)
def _(i, t):
    qs, ans, true = NEG2[i]
    check(t['q'] == f'Negate the following statements:\n(a) {qs[0]}   (b) {qs[1]}', f'{i}: question text')
    check([negate(q) for q in qs] == ans, f'{i}: mechanical negation gives {[negate(q) for q in qs]}')
    check(lines(t) == ['(a) ' + ans[0], '(b) ' + ans[1]], f'{i}: answer text')
    val = {'1c-6': [all(x * x != 4 for x in range(-5, 6)), any(4 <= n <= 7 for n in range(1, 20))],
           '1c-7': [any(x * x <= 0 for x in range(-5, 6)), all(n < 2 or n >= 5 for n in range(-20, 20))]}[i]
    check(val == true, f'{i}: truth values {val}')


for _r in range(300):                                                          # ∀∃∀(A⇒B) against ∃∀∃(A∧∼B) on random models
    A = [[random.random() < .5 for _x in range(3)] for _d in range(3)]
    B = [[random.random() < .5 for _x in range(3)] for _e in range(3)]
    st1 = all(any(all((not A[d][x]) or B[e][x] for x in range(3)) for d in range(3)) for e in range(3))
    st2 = any(all(any(A[d][x] and not B[e][x] for x in range(3)) for d in range(3)) for e in range(3))
    check(st1 != st2, 'negation pattern')


@item('1c-2', must=['There exist integers a and b such that ab is even and a is odd or b is odd.'])
def _(i, t):
    check(any((a * b) % 2 == 0 and (a % 2 or b % 2) for a in range(4) for b in range(4)), i)   # the negation is true


# families of intervals: (lo, hi, closed?, closed?) for A_n against the claimed union and intersection
def iv(s):
    m = re.fullmatch(r'([\[(])(.*), (.*)([\])])', s)
    f = lambda u: F(u.replace('−', '-'))
    return f(m[2]), f(m[3]), m[1] == '[', m[4] == ']'


def inside(x, I):
    lo, hi, cl, cr = I
    return (lo < x or (cl and x == lo)) and (x < hi or (cr and x == hi))


FAM = {
    '1d-0': (lambda n: (F(-1, n), 2 + F(1, n), 1, 1), '[−1, 3]', '[0, 2]', '[−1/n, 2 + 1/n]'),
    '1d-1': (lambda n: (F(-1, n), F(1, n), 1, 1), '[−1, 1]', '{0}', '[−1/n, 1/n]'),
    '1d-2': (lambda n: (F(1, n), 2 + F(1, n), 1, 1), '(0, 3]', '[1, 2]', '[1/n, 2 + 1/n]'),
    '1d-3': (lambda n: (F(1), 2 + F(1, n), 1, 0), '[1, 3)', '[1, 2]', '[1, 2 + 1/n)'),
    '1d-4': (lambda n: (F(1, n), 2 - F(1, n), 1, 1), '(0, 2)', '{1}', '[1/n, 2 − 1/n]'),
    '1d-5': (lambda n: (F(-1, n), 2 - F(1, n), 0, 0), '(−1, 2)', '[0, 1)', '(−1/n, 2 − 1/n)'),
    '1d-7': (lambda n: (F(-1, n), F(1, n), 0, 0), '(−1, 1)', '{0}', '(−1/n, 1/n)'),
}
for i in ('1d-1', '1d-7'):
    check('0 ∈ Aₙ for every n. If x ≠ 0, then 1/n < |x| for n large enough, so x ∉ Aₙ.' in text(ITEMS[i]), f'{i}: the reason for the intersection')


@item(*FAM)
def _(i, t):
    f, uni, inter, q = FAM[i]
    check(('Aₙ = ' + q) in t['q'], f'{i}: question text')
    fam = [f(n) for n in list(range(1, 200)) + [10 ** 4]]
    grid = [F(k, 24) for k in range(-60, 100)]
    for x in grid:
        for claim, got in ((uni, any(inside(x, I) for I in fam)), (inter, all(inside(x, I) for I in fam))):
            want = x == F(claim[1:-1]) if claim[0] == '{' else inside(x, iv(claim))
            check(want == got, f'{i}: x = {x} against {claim}')
    ls = text(t)
    for m in re.findall(r'A₁ = ([\[(][^\])]*[\])])', ls):
        check(iv(m)[:2] == f(1)[:2] and tuple(map(bool, f(1)[2:])) == iv(m)[2:], f'{i}: A₁ = {m}')
    check(re.search(r'⋃ Aₙ = (A₁ = )?' + re.escape(uni), ls), f'{i}: union text')
    check(('⋂ Aₙ = ' + inter) in ls, f'{i}: intersection text')


@item('1d-6', must=['S₁ = [0, 3], S₃ = [2, 5], S₄ = [3, 6].', '⋃ Sᵣ = [0, 6].', '⋂ Sᵣ = {3}.'])
def _(i, t):
    fam = [(F(r - 1), F(r + 2), 1, 1) for r in (1, 3, 4)]
    for k in range(-24, 120):
        x = F(k, 12)
        check(any(inside(x, I) for I in fam) == (0 <= x <= 6), i)
        check(all(inside(x, I) for I in fam) == (x == 3), i)


@item('1d-8', must=['(a) B₁ ∪ B₂ ∪ ⋯ ∪ B₅ = {1, 2, 3, 4, 5, 6}.', '(b) B₁ ∩ B₂ ∩ ⋯ ∩ B₁₀ = ∅, since B₁ ∩ B₃ = {1, 2} ∩ {3, 4} = ∅.',
                    '(c) Bᵢ ∩ Bᵢ₊₁ = {i, i + 1} ∩ {i + 1, i + 2} = {i + 1}.'])
def _(i, t):
    B = {k: {k, k + 1} for k in range(1, 11)}
    check(set().union(*[B[k] for k in range(1, 6)]) == set(range(1, 7)) and not set.intersection(*B.values()) and not B[1] & B[3], i)
    check(all(B[k] & B[k + 1] == {k + 1} for k in range(1, 10)), i)


def even(n):
    return n % 2 == 0


Z = range(-40, 41)
PAR = {
    '2a-0': (lambda x: even(7 * x + 4) == even(x), '7x + 4 is even if and only if x is even'),
    '2a-1': (lambda x: even(5 * x - 11) == (not even(x)), '5x − 11 is even if and only if x is odd'),
    '2a-2': (lambda x: even(11 * x - 7) == (not even(x)), '11x − 7 is even if and only if x is odd'),
    '2a-3': (lambda x: not even(7 * x + 4) or not even(3 * x - 11), 'if 7x + 4 is even, then 3x − 11 is odd'),
    '2a-4': (lambda x: (not even(5 * x + 3)) == even(x), '5x + 3 is odd if and only if x is even'),
    '2a-6': (lambda x: not even(3 * x + 1) or not even(x), 'if 3n + 1 is even, then n is odd'),
    '2a-7': (lambda x: not even(5 * x - 7) or not even(x), 'if 5x − 7 is even, then x is odd'),
    '2a-8': (lambda x: even(5 * x - 7) or even(9 * x + 2), 'if 5x − 7 is odd, then 9x + 2 is even'),
    '2a-9': (lambda x: even(x) or even(3 * x + 7), 'if n is an odd integer, then 3n + 7 is an even integer'),
    '2a-10': (lambda x: even(7 * x + 5) or even(x), 'if 7x + 5 is odd, then x is even'),
    '2a-11': (lambda x: even(x * x) == even(x), 'x² is even if and only if x is even'),
}


@item(*PAR)
def _(i, t):
    f, q = PAR[i]
    check(q in t['q'], f'{i}: question text')
    check(all(f(x) for x in Z), i)


@item('2a-5')
def _(i, t):
    check(all((even(x) == even(y)) == even(x + y) for x in Z for y in Z), i)


@item('2a-12', must=['(⇐) Assume that a is even or b is even. Without loss of generality, a is even.', 'Assume that a and b are odd. Then a = 2k + 1 and b = 2m + 1, where k, m ∈ Z.'])
def _(i, t):
    check(all(even(a * b) == (even(a) or even(b)) for a in Z for b in Z), i)


R7 = range(-7, 8)
CONG = {
    '2b-0': lambda a, b, c, d, n: (a - b) % n or (a * a - b * b) % n == 0,
    '2b-1': lambda a, b, c, d, n: (a - b) % n or (c - d) % n or (a * c - b * d) % n == 0,
    '2b-2': lambda a, b, c, d, n: (a - b) % n or (c - d) % n or (a + c - b - d) % n == 0,
    '2b-3': lambda a, b, c, d, n: (a - b) % n or (a ** 3 - b ** 3) % n == 0,
    '2b-4': lambda a, b, c, d, n: (a - b) % n or (a - c) % n or (b - c) % n == 0,
}


@item(*CONG)
def _(i, t):
    f = CONG[i]
    for _r in range(4000):
        a, b, c, d = (random.choice(R7) for _x in range(4))
        n = random.randint(2, 6)
        check(bool(f(a, b, c, d, n)), f'{i}: a={a} b={b} c={c} d={d} n={n}')


@item('2b-5')
def _(i, t):
    r = [x for x in range(-12, 13) if x]
    check(all(c % a == 0 for a in r for b in r if b % a == 0 for c in range(-24, 25) if c % b == 0), i)


@item('2b-6')
def _(i, t):
    check(all((x * x - 1) % 4 == 0 for x in Z if (x * x - 1) % 2 == 0), i)


@item('2b-7', must=['Assume that 5 | (n − 1) or 5 | (n + 1).', 'Case 1. 5 | (n − 1). Then n = 5a + 1', 'Case 2. 5 | (n + 1). Then n = 5b − 1',
                    '5(5a² + 2a + 1), and 5 | (n² + 4)', '5(5b² − 2b + 1), and 5 | (n² + 4)'])
def _(i, t):
    check(all((n * n + 4) % 5 == 0 or ((n - 1) % 5 and (n + 1) % 5) for n in Z), i)
    check(all(((n - 1) % 5 == 0) == any(n == 5 * a + 1 for a in Z) for n in Z) and all(((n + 1) % 5 == 0) == any(n == 5 * b - 1 for b in Z) for n in Z), i)


@item('2b-8', must=['Assume that 3 | x or 3 | y.', 'In every case, xy is 3 times an integer plus 1 or 2.', 'Without loss of generality, 3 | x. Then x = 3z for some z ∈ Z.', 'Since zy ∈ Z, 3 | xy.', 'Assume that 3 ∤ x and 3 ∤ y. There are four cases, where p, q ∈ Z.',
                    'So 3 ∤ xy.'])
def _(i, t):
    check(all((x * y % 3 == 0) == (x % 3 == 0 or y % 3 == 0) for x in Z for y in Z), i)
    cases = re.findall(r'Case (\d)\. x = 3p \+ (\d) and y = 3q \+ (\d)\. Then xy = .* = 3\((.*)\) \+ (\d)\.', text(t))
    check([c[:3] for c in cases] == [('1', '1', '1'), ('2', '1', '2'), ('3', '2', '1'), ('4', '2', '2')], f'{i}: the four cases')
    check(all(int(c[4]) == int(c[1]) * int(c[2]) % 3 and int(c[4]) in (1, 2) for c in cases), f'{i}: the remainders')


@item('2c-0')
def _(i, t):
    for _r in range(200):
        r = F(random.randint(1, 99), random.randint(1, 99))
        check(0 < r / 2 < r, i)


@item('2c-1', must=['r < r/2 < 0'])
def _(i, t):
    for _r in range(200):
        r = -F(random.randint(1, 99), random.randint(1, 99))
        check(r < r / 2 < 0, i)


@item('2c-2', must=['Then √2 = a/b, where a, b ∈ Z, b ≠ 0', 'So 2 = a²/b², that is, a² = 2b². So a² is even', 'Let a = 2c, where c ∈ Z.',
                    'Then 4c² = 2b², so b² = 2c² is even'])
def _(i, t):
    check(not any(a * a == 2 * b * b for b in range(1, 400) for a in range(b, 2 * b)), i)
    check(all(even(a) for a in Z if even(a * a)), i)


@item('2c-10', must=['Assume, to the contrary, that √3 is rational.', 'Therefore, √3 is irrational.', 'Then √3 = a/b, where a, b ∈ Z, b ≠ 0', 'So 3 = a²/b², that is, a² = 3b². So 3 | a², and hence 3 | a. Let a = 3c, where c ∈ Z.',
                     'Then 9c² = 3b², so b² = 3c². So 3 | b², and hence 3 | b.', 'So 3 divides both a and b'])
def _(i, t):
    check(not any(a * a == 3 * b * b for b in range(1, 400) for a in range(b, 2 * b)), i)
    check(all((a * a % 3 == 0) == (a % 3 == 0) for a in Z), i)
    check('3 | a² if and only if 3 | a' in t['q'], i)


@item('2c-9', must=['a nonzero rational number y such that xy = z is rational', 'where a, b, c, d ∈ Z and a, b, d ≠ 0. So x = z/y = (bc)/(ad)', 'ad ≠ 0, x is rational'])
def _(i, t):
    for _r in range(200):
        a, b, d = (random.choice([x for x in range(-9, 10) if x]) for _x in range(3))
        c = random.randint(-9, 9)
        check(F(c, d) / F(a, b) == F(b * c, a * d), i)


@item('2c-11', must=['5 ∤ xy, and that 5 | x or 5 | y', 'Without loss of generality, 5 | x. Then x = 5k for some k ∈ Z.', 'So xy = 5(ky). Since ky ∈ Z, 5 | xy.'])
def _(i, t):
    check(all((x * y) % 5 == 0 or (x % 5 and y % 5) for x in Z for y in Z), i)


@item('2c-3', must=['(bc − ad)/(bd)'])
def _(i, t):
    for _r in range(200):
        a, c = random.randint(-9, 9), random.randint(-9, 9)
        b, d = random.randint(1, 9), random.randint(1, 9)
        check(F(c, d) - F(a, b) == F(b * c - a * d, b * d), i)


@item('2c-4')
def _(i, t):
    check(all((a * a + 2 * b * b) % 4 for a in Z if even(a) for b in Z if not even(b)), i)


@item('2c-5')
def _(i, t):
    ev = [x for x in range(-10, 11) if even(x)]
    check(all(even(x + y + z) for x in ev for y in ev for z in ev), i)


@item('2c-6')
def _(i, t):
    check(all(not even(5 * n + 3) for n in Z if even(n)), i)


@item('2c-7', must=['a largest positive real number r', 'Then r + 1 is a positive real number, and r + 1 > r.', 'So r + 1 is a positive real number larger than r. This is a contradiction.'])
def _(i, t):
    for _r in range(200):
        r = F(random.randint(1, 99), random.randint(1, 99))
        check(r + 1 > r > 0 and not r / 2 > r, i)                              # r/2 would not do here


@item('2c-8', must=['a largest positive rational number r', 'r = a/b with a, b ∈ N', 'r + 1 = (a + b)/b is a positive rational number, and r + 1 > r',
                    'So r + 1 is a positive rational number larger than r. This is a contradiction.'])
def _(i, t):
    for _r in range(200):
        a, b = random.randint(1, 99), random.randint(1, 99)
        check(F(a, b) + 1 == F(a + b, b) > F(a, b) > 0, i)


def prime(n):
    return n > 1 and all(n % d for d in range(2, int(n ** .5) + 1))


@item('2d-0', must=['19', 'n = 3 is a counterexample'])
def _(i, t):
    check([n for n in range(1, 6) if (2 * n * n + 1) % 3] == [3], i)


@item('2d-1', must=['n(n + 1)/2 = 3 is odd', '(n + 1)(n + 2)/2 = 6 is even'])
def _(i, t):
    bad = [n for n in range(1, 9) if (n * (n + 1) // 2) % 2 and not ((n + 1) * (n + 2) // 2) % 2]
    check(bad[0] == 2, i)


@item('2d-2', must=['16 + 81 + 24 = 121', '121 = 11 · 11'])
def _(i, t):
    v = [2 ** n + 3 ** n + n * (n - 1) * (n - 2) for n in range(5)]
    check(v == [2, 5, 13, 41, 121] and [prime(x) for x in v] == [True] * 4 + [False], i)


@item('2d-3', must=['n² − 1 = 8', '3 ∤ 8'])
def _(i, t):
    check([n for n in range(1, 6, 2) if (n * n - 1) % 3] == [3], i)


@item('2d-4', must=['4 | 8', '4 ∤ 2'])
def _(i, t):
    check((3 * 3 - 1) % 4 == 0 and (3 - 1) % 4 != 0, i)


@item('2d-5', must=['= 27', '1 + 4 + 4 + 8 + 8 = 25'])
def _(i, t):
    g = lambda a, b: [a ** 3, 2 * a * a * b, 2 * a * b, 2 * a * b * b, b ** 3]
    check(g(1, 2) == [1, 4, 4, 8, 8] and 3 ** 3 == 27 and sum(g(1, 1)) == 8, i)


@item('2d-6', must=['n² − n = 0'])
def _(i, t):
    check(all(even(n * n - n) for n in Z), i)


@item('2d-8', must=['Let x = 1. Then (x² − 1)² = (1 − 1)² = 0, and 0 is not greater than 0.', 'So x = 1 is a counterexample, and the statement is false.'])
def _(i, t):
    check((1 - 1) ** 2 == 0 and not 0 > 0 and all((x * x - 1) ** 2 > 0 for x in Z if abs(x) != 1), i)


@item('2d-9', must=['Let x = 0. Then x² − x = 0, so (x² + x)/(x² − x) is not defined.', 'So x = 0 is a counterexample, and the statement is false.'])
def _(i, t):
    check(all(F(x * x + x, x * x - x) == F(x + 1, x - 1) for x in Z if x not in (0, 1)) and F(0 + 1, 0 - 1) == -1, i)


@item('2d-7', must=['n² + 3n = 4 + 6 = 10 is even, but n is not odd', 'n = 2 is a counterexample'])
def _(i, t):
    check(all(even(n * n + 3 * n) for n in Z), i)                              # so every even n breaks the statement


SUMS = {   # term, closed form, the last term and the closed form as printed
    '3a-0': (lambda n: 4 * n - 3, lambda n: 2 * n * n - n, '(4n − 3) = 2n² − n'),
    '3a-1': (lambda n: F(1, (n + 1) * (n + 2)), lambda n: F(n, 2 * n + 4), '1/((n + 1)(n + 2)) = n/(2n + 4)'),
    '3a-2': (lambda n: 3 * n - 2, lambda n: F(n * (3 * n - 1), 2), '(3n − 2) = n(3n − 1)/2'),
    '3a-3': (lambda n: 2 * n - 1, lambda n: n * n, '(2n − 1) = n²'),
    '3a-4': (lambda n: 4 * n - 2, lambda n: 2 * n * n, '(4n − 2) = 2n²'),
    '3a-5': (lambda n: 2 ** (n - 1), lambda n: 2 ** n - 1, '2ⁿ⁻¹ = 2ⁿ − 1'),
    '3a-6': (lambda n: n * n, lambda n: F(n * (n + 1) * (2 * n + 1), 6), 'n² = n(n + 1)(2n + 1)/6'),
    '3a-7': (lambda n: n, lambda n: F(n * (n + 1), 2), '+ n = n(n + 1)/2'),
    '3a-8': (lambda n: F(1, (n + 2) * (n + 3)), lambda n: F(n, 3 * n + 9), '1/((n + 2)(n + 3)) = n/(3n + 9)'),
}


@item(*SUMS, must=['Base step.', 'Inductive step. Assume that', 'for some positive integer k', 'By the Principle of Mathematical Induction'])
def _(i, t):
    f, g, q = SUMS[i]
    check(q in t['q'], f'{i}: question text')
    tot = 0
    for n in range(1, 60):
        tot += f(n)
        check(tot == g(n), f'{i}: n = {n}')


DIV = {
    '3b-0': (lambda n: (n ** 3 - n) % 6 == 0, 1), '3b-1': (lambda n: (4 ** n - 1) % 3 == 0, 0),
    '3b-2': (lambda n: (64 ** n - 1) % 9 == 0, 0), '3b-3': (lambda n: (5 ** n - 1) % 4 == 0, 1),
    '3b-4': (lambda n: (n ** 3 + 2 * n) % 3 == 0, 1), '3b-5': (lambda n: 2 ** n > n * n, 5),
    '3b-7': (lambda n: 3 ** n > n * n, 1), '3b-8': (lambda n: (3 ** (4 * n + 1) - 5 ** (2 * n - 1)) % 7 == 0, 1),
}


@item(*DIV, must=['Base step.', 'Inductive step. Assume that', 'By the Principle of Mathematical Induction'])
def _(i, t):
    f, lo = DIV[i]
    check(all(f(n) for n in range(lo, 80)), i)
    check(f'For n = {lo}:' in text(t), f'{i}: the base step starts at {lo}')
    if i == '3b-5':
        check(not f(4), 'n = 4 fails, so the base step is 5')
    if i == '3b-7':                                                            # the step fails from 1 to 2, so 2 is checked by hand
        for m in ('For n = 1: 3 > 1. For n = 2: 9 > 4.', 'Assume that 3ᵏ > k² for some integer k ≥ 2.', '3ᵏ⁺¹ = 3 · 3ᵏ > 3k² = k² + k² + k² ≥ k² + 2k + 4 > k² + 2k + 1 = (k + 1)².',
                  'So 3ᵏ⁺¹ > (k + 1)².', '3ⁿ > n² for every positive integer n.'):
            check(m in text(t), f'{i}: {m}')
        check(not 3 >= 4 and all(3 * k * k >= k * k + 2 * k + 4 for k in range(2, 60)), i)
    if i == '3b-8':
        check('Since 81m + 8 · 5²ᵏ⁻¹ ∈ Z, 7 | (3⁴ᵏ⁺⁵ − 5²ᵏ⁺¹). By the Principle of Mathematical Induction, 7 | (3⁴ⁿ⁺¹ − 5²ⁿ⁻¹) for every' in text(t), i)


@item('3b-9', must=['a₁ = 1, a₂ = 2, a₃ = 4 and a₄ = 8', 'aₙ = 2ⁿ⁻¹ for every n ∈ N', 'Base step. For n = 1: a₁ = 1 = 2⁰.', 'Assume that aₖ = 2ᵏ⁻¹ for some positive integer k.',
                    'Since k + 1 ≥ 2, aₖ₊₁ = 2aₖ = 2 · 2ᵏ⁻¹ = 2ᵏ', 'By the Principle of Mathematical Induction'])
def _(i, t):
    a = 1
    for n in range(1, 40):
        check(a == 2 ** (n - 1), i)
        a *= 2


@item('3b-10', must=['Base step. For n = 1: the left side is 1, and 2 − 1/1 = 1.', 'Assume that 1 + 1/4 + ⋯ + 1/k² ≤ 2 − 1/k',
                     '1 + 1/4 + ⋯ + 1/k² + 1/(k + 1)² ≤ 2 − 1/k + 1/(k + 1)² < 2 − 1/k + 1/(k(k + 1)).',
                     '2 − 1/k + 1/(k(k + 1)) = 2 − 1/k + 1/k − 1/(k + 1) = 2 − 1/(k + 1).'])
def _(i, t):
    tot = F(0)
    for n in range(1, 60):
        tot += F(1, n * n)
        check(tot <= 2 - F(1, n), i)
        check(F(1, (n + 1) ** 2) < F(1, n * (n + 1)) == F(1, n) - F(1, n + 1), i)


@item('3b-6', must=['a₁ = 1 = 1² and a₂ = 4 = 2²', 'By the Strong Principle'])
def _(i, t):
    a = [0, 1, 4]
    for n in range(3, 40):
        a.append(2 * a[-1] - a[-2] + 2)
        check(a[n] == n * n, i)


@item('3b-11', must=['Base step. 8 = 3 · 1 + 5 · 1, 9 = 3 · 3 + 5 · 0 and 10 = 3 · 0 + 5 · 2.', 'Let k ≥ 10, and assume that every integer i with 8 ≤ i ≤ k can be written as i = 3s + 5t',
                     'So k − 2 = 3a + 5b, where a and b are nonnegative integers', 'and a + 1 and b are nonnegative integers.', 'By the Strong Principle of Mathematical Induction, the statement is true for every integer n ≥ 8.'])
def _(i, t):
    can = lambda n: any((n - 5 * b) % 3 == 0 for b in range(n // 5 + 1))
    check(not can(7) and all(can(n) for n in range(8, 300)), i)
    check(all(8 <= k - 2 <= k for k in range(10, 60)) and not 8 <= 9 - 2, f'{i}: k − 2 is covered by the assumption only from k = 10')


REL = {   # relation, one class: representative, membership test; the text of the class
    '4a-0': (lambda a, b: (2 * a + 3 * b) % 5 == 0, 3, lambda x: x % 5 == 3, '[3] = {5k + 3 : k ∈ Z}', '2a + 3b ≡ 0 (mod 5)'),
    '4a-1': (lambda a, b: (3 * a + 5 * b) % 8 == 0, 3, lambda x: x % 8 == 3, '[3] = {8k + 3 : k ∈ Z}', '3a + 5b ≡ 0 (mod 8)'),
    '4a-2': (lambda a, b: (2 * a + b) % 3 == 0, 1, lambda x: x % 3 == 1, '[1] = {3k + 1 : k ∈ Z}', '2a + b ≡ 0 (mod 3)'),
    '4a-3': (lambda a, b: (5 * a - 2 * b) % 3 == 0, 1, lambda x: x % 3 == 1, '[1] = {3k + 1 : k ∈ Z}', '5a ≡ 2b (mod 3)'),
    '4a-4': (lambda a, b: (2 * a + 2 * b) % 4 == 0, 0, even, '{2k : k ∈ Z}', '2a + 2b ≡ 0 (mod 4)'),
    '4a-5': (lambda a, b: (a * a - b * b) % 5 == 0, 1, lambda x: x % 5 in (1, 4), '{5k + 1 : k ∈ Z} ∪ {5k − 1 : k ∈ Z}', 'a² ≡ b² (mod 5)'),
    '4a-6': (lambda a, b: even(11 * a - 5 * b), 0, even, '{2k : k ∈ Z}', '11x − 5y is even'),
    '4a-7': (lambda a, b: (3 * a + 4 * b) % 7 == 0, 2, lambda x: x % 7 == 2, '[2] = {7k + 2 : k ∈ Z}', '3a + 4b ≡ 0 (mod 7)'),
}


@item(*REL, must=['Reflexive:', 'Symmetric: assume that', 'Transitive: assume that'])
def _(i, t):
    f, r, cl, txt, q = REL[i]
    check(q in t['q'] and f'Determine [{r}]' in t['q'], f'{i}: question text')
    check(txt in text(t), f'{i}: class text')
    W = range(-16, 17)
    M = {(a, b) for a in W for b in W if f(a, b)}
    check(all((a, a) in M for a in W), f'{i}: reflexive')
    check(all((b, a) in M for a, b in M), f'{i}: symmetric')
    check(all((a, c) in M for a, b in M for c in W if (b, c) in M), f'{i}: transitive')
    check(all(f(x, r) == bool(cl(x)) for x in range(-60, 61)), f'{i}: class')


@item('4b-0', '4b-1', '4b-2', '4b-3', '4b-5')
def _(i, t):
    n = '₀₁₂₃₄₅₆₇₈₉'.index(re.match(r'In Z(.):', t['q'])[1])
    a, b = map(int, re.search(r'Compute \[(\d)\] \+ \[(\d)\]', t['q']).groups())
    ls = text(t)
    check(f'[{a}] + [{b}] = [{a + b}] = [{(a + b) % n}]' in ls, f'{i}: sum')
    check(f'[{a}] · [{b}] = [{a * b}] = [{a * b % n}]' in ls, f'{i}: product')
    c, r = map(int, re.search(r'\[(\d)\] · \[x\] = \[(\d)\]', t['q'].split('(ii)')[1]).groups())
    sols = [x for x in range(n) if c * x % n == r]
    if sols:
        check(len(sols) == 1 and f'[x] = [{sols[0]}], since [{c}] · [{sols[0]}] = [{c * sols[0]}] = [{r}]' in ls, f'{i}: solution {sols}')
    else:
        check(f'(ii) No. If [{c}] · [x] = [{r}], then {n} | ({c}x − 1)' in ls, f'{i}: no solution')
        check(f'But {c}x − 1 is odd and every multiple of {n} is even, a contradiction.' in ls if n % 2 == 0 else
              n == 9 and 'so 3 | (3x − 1). Since 3 | 3x, it follows that 3 | 1, a contradiction.' in ls, f'{i}: reason')


@item('4b-4', must=['[5] · [5] = [25] = [1]', '[2] · [3] = [6] = [0]'])
def _(i, t):
    check(25 % 6 == 1 and 6 % 6 == 0, i)


@item('4a-8', must=['Reflexive: let a ∈ Z. Then a − a = 0 = n · 0, so n | (a − a). So a R a.', 'Symmetric: assume that a R b. Then a − b = nk for some k ∈ Z.', 'n | (b − a), and b R a.',
                    'Transitive: assume that a R b and b R c.', 'and a R c.', 'So R is an equivalence relation on Z.'])
def _(i, t):
    W = range(-9, 10)
    for n in range(2, 8):
        M = {(a, b) for a in W for b in W if (a - b) % n == 0}
        check(all((a, a) in M for a in W) and all((b, a) in M for a, b in M) and all((a, c) in M for a, b in M for c in W if (b, c) in M), f'{i}: n = {n}')


@item('4a-9', must=['Let x, y ∈ S.', 'Then x = k√2 and y = ℓ√2, where k, ℓ ∈ Z. So xy = 2kℓ ∈ Z, and x R y.', 'So every two elements of S are related.'])
def _(i, t):
    root = lambda u, v: (u[0] * v[0] + 2 * u[1] * v[1], u[0] * v[1] + u[1] * v[0])   # (a, b) stands for a + b√2
    check(all(root((0, k), (0, m)) == (2 * k * m, 0) for k in Z for m in Z), i)


def props(R, A=(1, 2, 3)):
    return (all((x, x) in R for x in A), all((y, x) in R for x, y in R),
            all((x, w) in R for x, y in R for z, w in R if y == z))


def pairs(s):
    return {tuple(map(int, p)) for p in re.findall(r'\((\d), ?(\d)\)', s)}


WANT = {'4c-0': (0, 1, 1), '4c-1': (1, 1, 0), '4c-2': (1, 0, 1), '4c-3': (0, 1, 0), '4c-4': (0, 0, 1), '4c-5': (1, 0, 0)}


@item(*WANT)
def _(i, t):
    R = pairs(re.search(r'R = \{(.*)\}', text(t))[1])
    check(props(R) == tuple(map(bool, WANT[i])), f'{i}: {R} has {props(R)}')
    q = t['q'].split(' that is ')[1]
    for w, on in zip(('reflexive', 'symmetric', 'transitive'), WANT[i]):
        neg = re.search(r'(?:but not|neither|nor)[a-z ]*\b' + w, q.split(' but ')[-1] if on == 0 else 'x') is not None
        said = w in q.split(' but ')[0]
        check(bool(on) == said and (on or w in q.split(' but ')[1]), f'{i}: {w} in the question')
    say = text(t)
    for p in re.findall(r'\((\d), (\d)\) ∉ R', say):
        check(tuple(map(int, p)) not in R, f'{i}: {p} is in R')
    for run in re.findall(r'((?:\(\d, \d\)(?:, )?)+) ∈ R', say):
        check(pairs(run) <= R, f'{i}: {run} should be in R')
        check('Reflexive' not in say or len(pairs(run)) != 3 or pairs(run) == {(1, 1), (2, 2), (3, 3)}, f'{i}: diagonal')
    for x, y, z, w, u, v in re.findall(r'\((\d), (\d)\), \((\d), (\d)\) give \((\d), (\d)\)', say):
        check(y == z and (x, w) == (u, v) and {(int(x), int(y)), (int(z), int(w)), (int(u), int(v))} <= R, f'{i}: transitive step')


@item('4c-6')
def _(i, t):
    want = {'none': (0, 0, 0), 'all three': (1, 1, 1), 'transitive only': (0, 0, 1), 'symmetric only': (0, 1, 0)}
    rows = re.findall(r'^(R[₁-₄]): ([a-z ]+)\. (.*)$', text(t), re.M)
    check([r[0] for r in rows] == ['R₁', 'R₂', 'R₃', 'R₄'], f'{i}: rows')
    for name, says, why in rows:
        R = named(name, t['q'])
        check(props(R, 'abc') == tuple(map(bool, want[says])), f'{i}: {name} has {props(R, "abc")}')
        facts = [(read(p), mark == '∈') for p, mark in re.findall(r'(\([abc], [abc]\)) (∈|∉) ' + name, why)]
        check(all((p in R) == yes for p, yes in facts), f'{i}: {name}: {facts}')
        out = {p for p, yes in facts if not yes}
        ref, sym, tra = props(R, 'abc')
        check(ref or any(x == y and p == (x, y) for p in out for x, y in [p]), f'{i}: {name}: reflexive')
        check(sym or any((y, x) in R and x != y for x, y in out), f'{i}: {name}: symmetric')
        check(tra or any((x, z) in R and (z, y) in R for x, y in out for z in 'abc'), f'{i}: {name}: transitive')
    R2 = named('R₂', t['q'])
    check({frozenset(y for y in 'abc' if (x, y) in R2) for x in 'abc'} == {S('a', 'c'), S('b')} and 'with the classes {a, c} and {b}' in text(t), f'{i}: classes')


@item('4c-7', must=['z ∉ dom(R), since no pair in R has first coordinate z.'])
def _(i, t):
    R = named('R', t['q'].split('let ')[1])
    say = text(t)
    check(named('dom(R)', say) == {x for x, _y in R} and named('range(R)', say) == {y for _x, y in R} and named('R⁻¹', say) == {(y, x) for x, y in R}, i)
    check(not any(x == 'z' for x, _y in R), i)


for r in D['RELS']:
    R = pairs(r[3])
    check(props(R) == tuple(x == 'نعم' for x in r[:3]), f'RELS {r[3]}')
    miss = pairs(r[4])
    check(not (miss & R), f'RELS {r[3]}: missing pairs are not in R')
    # each missing property has its breaking pair listed
    ref, sym, tra = props(R)
    check(ref or any(x == y for x, y in miss), f'RELS {r[3]}: reflexive')
    check(sym or any((y, x) in R and x != y for x, y in miss), f'RELS {r[3]}: symmetric')
    check(tra or any((x, z) in R and (z, y) in R for x, y in miss for z in (1, 2, 3)), f'RELS {r[3]}: transitive')
check(len({r[0] + r[1] + r[2] for r in D['RELS']}) == 8, 'RELS: eight combinations')

FRAC = {   # f, its inverse, the missing point of the domain and of the codomain, the inverse as printed
    '5a-0': (lambda x: 2 * x / (x - 1), lambda y: y / (y - 2), 1, 2, 'f⁻¹(x) = x/(x − 2)', 'f(x) = 2x/(x − 1)'),
    '5a-1': (lambda x: 3 * x / (x - 2), lambda y: 2 * y / (y - 3), 2, 3, 'f⁻¹(x) = 2x/(x − 3)', 'f(x) = 3x/(x − 2)'),
    '5a-2': (lambda x: (5 * x + 1) / (x - 2), lambda y: (2 * y + 1) / (y - 5), 2, 5, 'f⁻¹(x) = (2x + 1)/(x − 5)', 'f(x) = (5x + 1)/(x − 2)'),
    '5a-3': (lambda x: (2 * x + 1) / (x + 3), lambda y: (1 - 3 * y) / (y - 2), -3, 2, 'f⁻¹(x) = (1 − 3x)/(x − 2)', 'f(x) = (2x + 1)/(x + 3)'),
    '5a-4': (lambda x: x / (x - 1), lambda y: y / (y - 1), 1, 1, 'f⁻¹(x) = x/(x − 1)', 'f(x) = x/(x − 1)'),
    '5a-5': (lambda x: 7 * x - 2, lambda y: (y + 2) / 7, None, None, 'f⁻¹(x) = (x + 2)/7', 'f(x) = 7x − 2'),
}


def neat(v):
    return str(v).replace('-', '−')


@item(*FRAC, must=['One-to-one:', 'Onto: let y ∈ R', 'So f is bijective, and f⁻¹'])
def _(i, t):
    f, g, p, q, inv, fx = FRAC[i]
    ls = text(t)
    check(inv in ls and fx in t['q'], f'{i}: formulas')
    if p is not None:
        for txt in (f'where a, b ∈ R∖{{{neat(p)}}}', f'let y ∈ R∖{{{neat(q)}}}', f'since y ≠ {neat(q)}', f'Also x ≠ {neat(p)}', f'So x ∈ R∖{{{neat(p)}}}'):
            check(txt in ls, f'{i}: {txt}')
        check(set(re.findall(r'R∖\{(.*?)\}', ls)) == {neat(p), neat(q)}, f'{i}: excluded points')
        check(f'f : R∖{{{neat(p)}}} → R∖{{{neat(q)}}}' in t['q'], f'{i}: domain and codomain')
        check(f'f⁻¹ : R∖{{{neat(q)}}} → R∖{{{neat(p)}}}' in ls, f'{i}: domain of the inverse')
    for _r in range(300):
        x = F(random.randint(-60, 60), random.randint(1, 12))
        if x != p:
            y = f(x)
            check(y != q and g(y) == x, f'{i}: x = {x}')
        if x != q:
            z = g(x)
            check(z != p and f(z) == x, f'{i}: y = {x}')


@item('5a-6', must=['f(0) = −2 and f(3) = 9 − 9 − 2 = −2, but 0 ≠ 3', 'f(x) = (x − 3/2)² − 17/4 ≥ −17/4', 'there is no x ∈ R with f(x) = −5, and f is not onto'])
def _(i, t):
    f = lambda x: x * x - 3 * x - 2
    check('f(x) = x² − 3x − 2' in t['q'] and f(0) == f(3) == -2 and all(f(F(k, 7)) == (F(k, 7) - F(3, 2)) ** 2 - F(17, 4) for k in range(-90, 90)), i)
    check(-5 < F(-17, 4), i)


def funcs(A, B):
    for v in itertools.product(B, repeat=len(A)):
        yield dict(zip(A, v))


def one(f):
    return len(set(f.values())) == len(f)


def onto(f, B):
    return set(f.values()) == set(B)


COMP = {
    '5b-0': lambda f, g, h, B, C: not one(h) or one(f), '5b-1': lambda f, g, h, B, C: not onto(h, C) or onto(g, C),
    '5b-2': lambda f, g, h, B, C: not (one(f) and one(g)) or one(h), '5b-3': lambda f, g, h, B, C: not (onto(f, B) and onto(g, C)) or onto(h, C),
}


@item(*COMP)
def _(i, t):
    for na, nb, nc in itertools.product((1, 2, 3), repeat=3):
        A, B, C = range(na), range(nb), range(nc)
        ok = True
        for f in funcs(A, B):
            for g in funcs(B, C):
                h = {a: g[f[a]] for a in A}
                ok = ok and COMP[i](f, g, h, B, C)
        check(ok, f'{i}: sizes {na}, {nb}, {nc}')


@item('5b-4', '5b-5', must=['A = {1}, B = {1, 2} and C = {1}', 'f(1) = 1 and g(1) = g(2) = 1', 'g ∘ f = {(1, 1)}'])
def _(i, t):
    check(('g(1) = g(2) and 1 ≠ 2' if i == '5b-4' else '2 ∈ B is not the image of any element of A') in text(t), i)
    f, g = {1: 1}, {1: 1, 2: 1}
    h = {1: g[f[1]]}
    check(one(h) and not one(g) if i == '5b-4' else onto(h, {1}) and not onto(f, {1, 2}), i)


@item('5b-6', must=['(ii) (g ∘ f)(x) = g(x²) = sin(x²) and (f ∘ g)(x) = f(sin x) = (sin x)².', 'No. For x = √π, (g ∘ f)(x) = sin π = 0, but (f ∘ g)(x) = (sin √π)² ≠ 0, since 0 < √π < π.'])
def _(i, t):
    f, g = dict(named('f', t['q'])), dict(named('g', t['q']))
    check(named('g ∘ f', text(t)) == frozenset((x, g[y]) for x, y in f.items()) and len(f) == 4 and len(g) == 4, i)
    r = math.sqrt(math.pi)
    check(abs(math.sin(r * r)) < 1e-12 and math.sin(r) ** 2 > .9 and 0 < r < math.pi, i)


DEN = {
    '5c-0': (lambda n: 3 * n, 'f(n) = 3n', {3 * n for n in range(1, 400)}), '5c-1': (lambda n: 2 * n - 1, 'f(n) = 2n − 1', set(range(1, 800, 2))),
    '5c-3': (lambda n: n * n, 'f(n) = n²', {n * n for n in range(1, 400)}), '5c-4': (lambda n: F(1, n), 'f(n) = 1/n', {F(1, n) for n in range(1, 400)}),
}


@item(*DEN, must=['One-to-one:', 'Onto:', 'So f is bijective, and S is denumerable.'])
def _(i, t):
    f, txt, want = DEN[i]
    v = [f(n) for n in range(1, 400)]
    check(txt in text(t) and len(set(v)) == len(v) and set(v) <= want | set(v) and set(v) == {x for x in want if x in set(v)}, i)
    check(want <= set(v) or i == '5c-1' and set(v) <= want, f'{i}: onto')


@item('5c-2', must=['f(n) = 2n', '|2Z| = |Z|'])
def _(i, t):
    check({2 * n for n in range(-50, 51)} == {n for n in range(-100, 101) if even(n)}, i)


@item('5c-5', must=['f(n) = n/2 if n is even', 'f(n) = (1 − n)/2 if n is odd'])
def _(i, t):
    f = lambda n: n // 2 if even(n) else (1 - n) // 2
    v = [f(n) for n in range(1, 402)]
    check(v[:7] == [0, 1, -1, 2, -2, 3, -3] and sorted(v) == list(range(-200, 201)), i)


KIND = {   # typed again here, from the theorems of Chapter 11
    'finite': {'P({1, 2, 3})', '{x ∈ Z : x² < 10}', 'Z₆', 'P(∅)', '{x ∈ R : x² = 4}', 'P({a, b})'},
    'denumerable': {'Z', 'Q', 'N × N', '2Z', 'Q⁺', 'Z × Z', '{1/n : n ∈ N}', 'Q ∩ (0, 1)', 'N × Z', 'primes', 'Q × Q', '{n ∈ Z : n < 0}'},
    'uncountable': {'(0, 1)', 'P(N)', '[0, 1]', 'irrationals', 'R', 'P(Z)', 'R × R', '(0, 1) ∪ N', 'C', '(2, 5)'},
}


@item('5d-0', '5d-1', '5d-2', '5d-3', '5d-4')
def _(i, t):
    rows = table(t)['r']
    q = t['q'].replace('the set of irrational numbers', 'irrationals').replace('the set of primes', 'primes')
    for name, kind, why in rows:
        check(name in KIND[kind], f'{i}: {name} is not {kind}')
        check(name in q, f'{i}: {name} is not in the question')
    check(len(rows) == (4 if i == '5d-4' else 6), f'{i}: number of sets')


check([x for x in range(-9, 10) if x * x < 10] == list(range(-3, 4)), '5d-1: seven integers')
check(len(powerset({1, 2, 3})) == 8 and len(powerset({1, 2})) == 4 and len(powerset(())) == 1, '5d: power sets')

@item('5d-5', must=['Assume, to the contrary, that R is countable. Since R is infinite, R is denumerable.',
                    'Since (0, 1) is an infinite subset of R, and every infinite subset of a denumerable set is denumerable, (0, 1) is denumerable.',
                    'This is a contradiction, since (0, 1) is uncountable. Therefore, R is uncountable.'])
def _(i, t):
    check('(0, 1)' in KIND['uncountable'] and 'R' in KIND['uncountable'], i)


@item('5d-6', must=['f(n) = n. Then f is one-to-one, so |N| ≤ |R|.', 'there is no bijective function from N to R. So |N| ≠ |R|. Therefore, |N| < |R|.'])
def _(i, t):
    check('Since N is denumerable and R is uncountable' in text(t) and 'R' in KIND['uncountable'], i)


OPS = {   # operation, identity, inverse, domain: 'Z' or the excluded real number
    '6-0': (lambda a, b: a + b + 3, -3, lambda a: -a - 6, 'Z', ['e = −3', 'the inverse of a is −a − 6']),
    '6-1': (lambda a, b: a + b - 1, 1, lambda a: 2 - a, 'Z', ['e = 1', 'the inverse of a is 2 − a']),
    '6-2': (lambda a, b: a * b + 2 * a + 2 * b + 2, -1, lambda a: 1 / (a + 2) - 2, -2, ['e = −1', 'the inverse of a is 1/(a + 2) − 2']),
    '6-3': (lambda a, b: a + b + 5, -5, lambda a: -a - 10, 'Z', ['e = −5', 'the inverse of a is −a − 10']),
}


@item(*OPS)
def _(i, t):
    op, e, inv, dom, txt = OPS[i]
    for m in txt:
        check(m in text(t), f'{i}: {m}')
    for _r in range(400):
        a, b, c = (F(random.randint(-30, 30), 1 if dom == 'Z' else random.randint(1, 6)) for _x in range(3))
        if dom != 'Z' and dom in (a, b, c):
            continue
        check(op(op(a, b), c) == op(a, op(b, c)) and op(a, b) == op(b, a), f'{i}: laws')
        check(op(a, e) == a and op(a, inv(a)) == e, f'{i}: identity and inverse')
        check(op(a, b) != dom and inv(a) != dom and (dom != 'Z' or inv(a).denominator == 1), f'{i}: closed')


@item('6-4', must=['e = 0', 'x = −1/2 ∉ Z', '(c) No.'])
def _(i, t):
    op = lambda a, b: a + b + a * b
    r = range(-8, 9)
    check(all(op(op(a, b), c) == op(a, op(b, c)) and op(a, b) == op(b, a) and op(a, 0) == a for a in r for b in r for c in r), i)
    check(not any(op(1, x) == 0 for x in range(-100, 101)) and op(F(1), F(-1, 2)) == 0, i)


@item('6-5', must=['1. (x, 0) ∗ (y, 0) = (x + y, 0) ∈ G', '[(x, 0) ∗ (y, 0)] ∗ (z, 0) = (x + y + z, 0) = (x, 0) ∗ [(y, 0) ∗ (z, 0)]',
                  '(x, 0) ∗ (0, 0) = (x, 0) = (0, 0) ∗ (x, 0), so (0, 0) is the identity', '(x, 0) ∗ (−x, 0) = (0, 0) = (−x, 0) ∗ (x, 0)',
                  'the inverse of (x, 0) is (−x, 0) ∈ G', '(x, 0) ∗ (y, 0) = (x + y, 0) = (y + x, 0) = (y, 0) ∗ (x, 0)'])
def _(i, t):
    op = lambda p, q: (p[0] + q[0], 0)
    r = [(x, 0) for x in range(-6, 7)]
    check(all(op(op(p, q), s) == op(p, op(q, s)) and op(p, q) == op(q, p) for p in r for q in r for s in r), i)
    check(all(op(p, (0, 0)) == p and op(p, (-p[0], 0)) == (0, 0) for p in r), i)


@item('6-6', must=['x ∗ (y ∗ z) = x and (x ∗ y) ∗ z = x ∗ z = x', 'a ∗ b = a, but b ∗ a = b', 'e ∗ a = e ∗ b = e', '(1 − 1) − 1 = −1, but 1 − (1 − 1) = 1',
                  '1 − 0 = 1, but 0 − 1 = −1'])
def _(i, t):
    s = 'abc'
    op = lambda x, y: x
    check(all(op(x, op(y, z)) == op(op(x, y), z) for x in s for y in s for z in s), i)
    check(not any(all(op(e, x) == x for x in s) for e in s) and op('a', 'b') != op('b', 'a'), i)


# power sets and products: every set is read from the text and compared with the computed one
@item('p-0', 'p-1', 'p-2', 'p-3')
def _(i, t):
    A = named('A', t['q'])
    PA = named('P(A)', text(t))
    check(PA == powerset(A), f'{i}: P(A)')
    if i != 'p-3':
        name = 'P(A) × A' if i == 'p-2' else 'A × P(A)'
        want = frozenset(itertools.product(PA, A) if i == 'p-2' else itertools.product(A, PA))
        got = named(name, text(t))
        check(f'(b) {name}' in t['q'] and got == want and len(got) == 8, f'{i}: {name}')
    else:
        check('|P(A)| = 2³ = 8.' in text(t) and len(PA) == 8, i)


@item('p-4')
def _(i, t):
    AB = named('A × B', text(t))
    check(AB == frozenset(itertools.product(named('A', t['q']), named('B', t['q']))), f'{i}: A × B')
    check(named('P(A × B)', text(t)) == powerset(AB), f'{i}: P(A × B)')


@item('p-5', must=['No. For example, (x, 1) ∈ A × B, but (x, 1) ∉ B × A.'])
def _(i, t):
    A, B = named('A', t['q']), named('B', t['q'])
    AB, BA = named('A × B', text(t)), named('B × A', text(t))
    check(AB == frozenset(itertools.product(A, B)) and BA == frozenset(itertools.product(B, A)), i)
    check(('x', 1) in AB and ('x', 1) not in BA, i)


INF = 10 ** 9


def blocks(s):
    """'(−∞, 0), {0}, (0, ∞)' as a list of tests"""
    out = []
    for m in re.finditer(r'([\[(])([^\[\](){}]*), ([^\[\](){}]*)([\])])|\{([^{}]*)\}', s):
        if m[5] is not None:
            out.append(lambda x, v=F(m[5].replace('−', '-')): x == v)
        else:
            lo, hi = (F(u.replace('−', '-').replace('∞', str(INF))) for u in (m[2], m[3]))
            out.append(lambda x, I=(lo, hi, m[1] == '[', m[4] == ']'): inside(x, I))
    return out


GRID = [F(k, 12) for k in range(-90, 91)]


@item('t-0', must=['P = {(−∞, 0), {0}, (0, ∞)}', '(−∞, 0) ∪ {0} ∪ (0, ∞) = R', 'P is a partition of R'])
def _(i, t):
    bl = blocks('(−∞, 0), {0}, (0, ∞)')
    check(len(bl) == 3 and all(sum(b(x) for b in bl) == 1 for x in GRID) and all(any(b(x) for x in GRID) for b in bl), i)


@item('t-1', must=['A = {x ∈ Q : x < 0}, B = {0} and C = {x ∈ Q : x > 0}', 'A ∪ B ∪ C = Q'])
def _(i, t):
    check(all((x < 0) + (x == 0) + (x > 0) == 1 for x in GRID), i)


@item('t-2', must=['A = {3k : k ∈ Z}, B = {3k + 1 : k ∈ Z} and C = {3k + 2 : k ∈ Z}'])
def _(i, t):
    K = range(-60, 61)
    A, B, C = ({3 * k + r for k in K} for r in (0, 1, 2))
    check(all((x in A) + (x in B) + (x in C) == 1 for x in range(-150, 151)) and min(len(A), len(B), len(C)) == len(K), i)


@item('t-3')
def _(i, t):
    A, P = named('A', t['q']), named('S', text(t))
    check(A == frozenset(range(1, 13)) and len(P) == 5 and all(P) and sum(map(len, P)) == 12 and frozenset().union(*P) == A, i)


@item('t-4', must=['No. 0 ∈ (−∞, 0] and 0 ∈ [0, 1), so these two different sets are not disjoint.'])
def _(i, t):
    bl = blocks('(−∞, 0], [0, 1), [1, ∞)')
    check('{(−∞, 0], [0, 1), [1, ∞)}' in t['q'] and [x for x in GRID if sum(b(x) for b in bl) != 1] == [0] and sum(b(F(0)) for b in bl) == 2, i)


@item('t-5', must=['1 ∈ Z⁺, −1 ∈ Z⁻ and 0 ∈ {0}', 'Z⁺ ∪ Z⁻ ∪ {0} = Z', '(ii) Z is nonempty'])
def _(i, t):
    check(all((x > 0) + (x < 0) + (x == 0) == 1 for x in Z), i)


# the extra types
@item('x1', must=['S₁ is a partition of A', 'S₂ is not: ∅ ∈ S₂', 'S₃ is not: 5 belongs to two of the sets', 'S₄ is not: 6 belongs to none of the sets'])
def _(i, t):
    A = set(range(1, 7))
    part = lambda P: all(P) and sum(map(len, P)) == len(A) and set().union(*P) == A
    check([part(P) for P in ([{1, 3, 6}, {2, 4}, {5}], [{1, 2, 3}, {4}, set(), {5, 6}], [{1, 2}, {3, 4, 5}, {5, 6}], [{1, 4}, {3, 5}, {2}])] == [True, False, False, False], i)
    for k in range(-60, 61):
        x = F(k, 12)
        check((x < -1) + (-1 <= x <= 1) + (x > 1) == 1, i)


@item('x10', must=['(i) Assume that n is odd.', '(ii) Assume that 7n − 5 is odd.', 'n is even.', '(iii) Assume, to the contrary, that n is odd and 7n − 5 is odd.',
                   'Since 7a + 1 − b ∈ Z, 1 is even. This is a contradiction.'])
def _(i, t):
    check(all(even(7 * n - 5) for n in Z if not even(n)) and '7n − 5 is even' in t['q'], i)
    check(all((14 * a + 2 == 2 * b + 1) == (1 == 2 * (7 * a + 1 - b)) for a in Z for b in Z), i)


@item('x2')
def _(i, t):
    check(all(not even(n * n + 3 * n + 5) for n in Z), i)


@item('x3', must=['the same k', 'x = y', 'x + y = 2(k + ℓ)'])
def _(i, t):
    check(all(even(2 * k + 2 * m) for k in Z for m in Z), i)


@item('x4', must=['Choose N = ⌈1/ε⌉ and let n > N. Then n > 1/ε, so |1/n − 0| = 1/n < ε.', 'Choose δ = ε/3. If 0 < |x − 4| < δ',
                  '|(3x − 7) − 5| = |3x − 12| = 3|x − 4| < 3 · ε/3 = ε', 'Choose δ = min{1, ε/5}, and let 0 < |x − 2| < δ.',
                  'Since |x − 2| < 1, we have 1 < x < 3, so 3 < x + 2 < 5 and |x + 2| < 5.', '|x² − 4| = |x − 2||x + 2| < (ε/5) · 5 = ε'])
def _(i, t):
    for _r in range(400):
        eps = F(random.randint(1, 300), random.randint(1, 60))
        n = math.ceil(1 / eps) + random.randint(1, 30)
        check(F(1, n) < eps, i)
        u = F(random.randint(-999, 999), 1000)
        x = 4 + u * eps / 3
        check(x == 4 or abs(3 * x - 7 - 5) < eps, i)
        x = 2 + u * min(F(1), eps / 5)
        check(x == 2 or abs(x * x - 4) < eps, i)


@item('x5', must=['|A ∩ B| = 5 + 4 − 8 = 1', '= 4.', '10 − 1 = 9', '2⁴ = 16', '5 · 4 = 20'])
def _(i, t):
    U, A, B = set(range(10)), set(range(5)), {4, 5, 6, 7}
    check((len(A | B), len(A & B), len(A - B), len(U - (A & B)), len(powerset(B)), len(A) * len(B)) == (8, 1, 4, 9, 16, 20), i)


@item('x6', must=['f({1, 2}) = {2, 4}', 'f⁻¹({0}) = {0}', 'g({−2, 1, 2}) = {1, 4}', 'g⁻¹({4}) = {−2, 2}'])
def _(i, t):
    check({2 * x for x in (1, 2)} == {2, 4} and {x for x in Z if 2 * x == 0} == {0}, i)
    check({x * x for x in (-2, 1, 2)} == {1, 4} and {x for x in Z if x * x == 4} == {-2, 2}, i)


@item('x7')
def _(i, t):
    for _r in range(300):
        A, B, C = ({x for x in range(5) if random.random() < .5} for _x in range(3))
        P = lambda X, Y: set(itertools.product(X, Y))
        check(P(A, B | C) == P(A, B) | P(A, C), i)


@item('x8', must=['(i) We show that if n is an odd integer, then n² + 2n + 3 is even.', 'So the statement is false.', '(ii) Let x ∈ R. Then x⁶ ≥ 0, x⁴ ≥ 0 and x² ≥ 0, so x⁶ + 2x⁴ + x² + 2 ≥ 2 > 0. So x⁶ + 2x⁴ + x² + 2 ≠ 0',
                  '≠ 0 for every x ∈ R, and the statement is false.'])
def _(i, t):
    check(all(even(n * n + 2 * n + 3) for n in Z if not even(n)), i)
    check(min(x ** 6 + 2 * x ** 4 + x ** 2 + 2 for x in (F(k, 9) for k in range(-40, 41))) == 2, i)


@item('x11', must=['The conclusion is true for every x ∈ R, so the statement is true. This is a trivial proof.', 'x² − 2x + 2 ≤ 0 is false for every x ∈ R, and the statement is true. This is a vacuous proof.'])
def _(i, t):
    check(all(x * x + 1 >= 1 and x * x - 2 * x + 2 == (x - 1) ** 2 + 1 for x in (F(k, 9) for k in range(-90, 91))), i)


@item('x12', must=['(i) Assume that xy = 0. If x = 0, then the conclusion is true.', 'So x = 0 or y = 0.', 'Assume that x³ − 7x² + 3x − 21 = 0. Since', 'we have (x² + 3)(x − 7) = 0.', 'If x ≠ 0, multiply both sides by 1/x. We obtain y = 0.', 'x³ − 7x² + 3x − 21 = x²(x − 7) + 3(x − 7) = (x² + 3)(x − 7)', 'By (i), x² + 3 = 0 or x − 7 = 0. Since x² + 3 ≥ 3 > 0, we have x² + 3 ≠ 0.', 'So x − 7 = 0, and x = 7.'])
def _(i, t):
    for x in (F(k, 7) for k in range(-90, 91)):
        a, b, c = x ** 3 - 7 * x * x + 3 * x - 21, x * x * (x - 7) + 3 * (x - 7), (x * x + 3) * (x - 7)
        check(a == b == c and (a == 0) == (x == 7) and x * x + 3 >= 3, i)


@item('x13', must=['(i) Let x ∈ A − B.', 'Therefore, A − B = A ∩ B̄.', 'In both cases x ∈ A, so A ∪ B ⊆ A. Therefore, A ∪ B = A.', 'Let x ∈ A − B. Then x ∈ A and x ∉ B, so x ∈ B̄. So x ∈ A ∩ B̄. Hence A − B ⊆ A ∩ B̄.', 'Let y ∈ A ∩ B̄. Then y ∈ A and y ∈ B̄, so y ∉ B. So y ∈ A − B. Hence A ∩ B̄ ⊆ A − B.',
                   'Assume that A ∪ B = A. Let x ∈ B. Then x ∈ A ∪ B = A. So B ⊆ A.', 'Assume that B ⊆ A. We always have A ⊆ A ∪ B. Let x ∈ A ∪ B. Then x ∈ A or x ∈ B. If x ∈ B, then x ∈ A, since B ⊆ A.'])
def _(i, t):
    U = frozenset(range(4))
    for A in powerset(U):
        for B in powerset(U):
            check(A - B == A & (U - B) and ((A | B) == A) == (B <= A), i)


@item('x14', must=['(ii) Let f(x) = x⁵ + 2x − 5. Since f', 'a number c between 1 and 2 such that f(c) = 0. So c is a solution.', 'two solutions a and b between 1 and 2 with a < b.', 'But both sides are 0. This is a contradiction.', '(i) Let a = 1 and b = 0. Then (a + b)² = 1 = 1 + 0 = a² + b².', 'f is a polynomial function, f is continuous on [1, 2]', 'f(1) = 1 + 2 − 5 = −2 < 0 and f(2) = 32 + 4 − 5 = 31 > 0',
                   'By the Intermediate Value Theorem', 'Then a⁵ < b⁵ and 2a < 2b, so a⁵ + 2a − 5 < b⁵ + 2b − 5.'])
def _(i, t):
    f = lambda x: x ** 5 + 2 * x - 5
    check((f(1), f(2)) == (-2, 31) and (1 + 0) ** 2 == 1 ** 2 + 0 ** 2 and 'x⁵ + 2x − 5 = 0' in t['q'], i)
    v = [f(1 + F(k, 50)) for k in range(51)]
    check(all(p < q for p, q in zip(v, v[1:])), f'{i}: increasing on [1, 2]')


@item('x15')
def _(i, t):
    say = text(t).replace('B ∪ C = R.', 'B ∪ C = (−99, 99).').replace('∞', '99')
    piece = r'[\[(]−?\d+, −?\d+[\])]'
    got = {}
    for name, val in re.findall(r'(?:^|[ )])([ABC](?: [∩∪−] [ABC])?) = (%s(?: ∪ %s)*)' % (piece, piece), say, re.M):
        got[name] = [iv(p) for p in re.findall(piece, val)]
    asked = ['A', 'B', 'C'] + re.search(r'Determine (.*)\.', t['q'])[1].replace(' and ', ', ').split(', ')
    check(sorted(got) == sorted(asked) and len(asked) == 9, f'{i}: {sorted(got)}')
    base = {'A': lambda x: abs(x) <= 3, 'B': lambda x: abs(x) > 2, 'C': lambda x: abs(x - 1) <= 4}
    check('A = {x ∈ R : |x| ≤ 3},\nB = {x ∈ R : |x| > 2} and\nC = {x ∈ R : |x − 1| ≤ 4}' in t['q'], i)
    op = {'∩': lambda p, q: p and q, '∪': lambda p, q: p or q, '−': lambda p, q: p and not q}
    for x in (F(k, 4) for k in range(-40, 41)):
        for name in asked:
            w = name.split(' ')
            true = base[w[0]](x) if len(w) == 1 else op[w[1]](base[w[0]](x), base[w[2]](x))
            check(true == any(inside(x, I) for I in got.get(name, [])), f'{i}: {name} at {x}')


@item('x16', must=['(i) True. For x = 2, choose y = 3: 2 + 3 = 5 is prime. For x = 3, choose y = 4: 3 + 4 = 7 is prime.', '(ii) False. For y = 3, take x = 3: 3 + 3 = 6 is not prime. For y = 4, take x = 2: 2 + 4 = 6 is not prime.'])
def _(i, t):
    s2, t2 = (2, 3), (3, 4)
    check('S = {2, 3} and T = {3, 4}' in t['q'], i)
    check([all(any(prime(x + y) for y in t2) for x in s2), any(all(prime(x + y) for x in s2) for y in t2)] == [True, False], i)


@item('x17', must=['Let f : (0, 1) → [0, 1] be defined by f(x) = x.', 'Let g : [0, 1] → (0, 1) be defined by', 'f(x) = x. Then f is one-to-one.', 'g(x) = (x + 1)/3. If 0 ≤ x ≤ 1, then 1/3 ≤ g(x) ≤ 2/3, so g(x) ∈ (0, 1).', 'If g(a) = g(b), then (a + 1)/3 = (b + 1)/3, so a = b. So g is one-to-one.',
                   'By the Schröder–Bernstein Theorem, |(0, 1)| = |[0, 1]|.'])
def _(i, t):
    g = [(F(k, 60) + 1) / 3 for k in range(61)]
    check(min(g) == F(1, 3) and max(g) == F(2, 3) and len(set(g)) == 61, i)


@item('x18')
def _(i, t):
    A, B = named('A', t['q']), named('B', t['q'])
    for name, line in zip(('f₁', 'f₂', 'f₃', 'f₄'), lines(t)):
        f = named(name, t['q'])
        img = {a: {y for x, y in f if x == a} for a in A}
        is_f = all(len(v) == 1 for v in img.values())
        check(line.startswith(name + (' is a function from A to B.' if is_f else ' is not a function')), f'{i}: {name}')
        if is_f:
            m = {a: min(v) for a, v in img.items()}
            check(('It is one-to-one' if one(m) else 'It is not one-to-one') in line and 'It is not onto' in line and not onto(m, B), f'{i}: {name}')
            check(re.search(r'since (\S+) is not the image of any', line)[1] in B - set(m.values()), f'{i}: {name}: the element that is not an image')
            for a, b, y, c, d in re.findall(r'\((\d)\) = f.\((\d)\) = (\w) and (\d) ≠ (\d)', line):
                check(m[int(a)] == m[int(b)] == y and a != b and (a, b) == (c, d), f'{i}: {name}: two elements with one image')
            for w in re.findall(r'since the images (\w), (\w) and (\w) are different', line):
                check(set(w) == set(m.values()) and len(set(w)) == 3, f'{i}: {name}: the images')
        elif name == 'f₂':
            check('since (2, z) ∈ f₂ and (2, x) ∈ f₂.' in line and img[2] == {'z', 'x'}, f'{i}: {name}')
        else:
            check('since 2 has no image.' in line and not img[2], f'{i}: {name}')


@item('x9', must=['bₙ = 4 if aₙₙ = 5', 'B = {x ∈ A : x ∉ g(x)}'])
def _(i, t):
    for n in (1, 2, 3):                                                       # no map A → P(A) is onto, and B is always missed
        A = range(n)
        for g in itertools.product(powerset(A), repeat=n):
            check(frozenset(x for x in A if x not in g[x]) not in g, i)
    check(all((4 if d == 5 else 5) != d for d in range(10)), i)


for i in ITEMS:
    check(i in DONE, f'{i}: no check for this question')

# ---------------------------------------------------------------- B. the equation audit
SUP = dict(zip('⁰¹²³⁴⁵⁶⁷⁸⁹ⁿᵏᵐ⁺⁻', '0123456789nkm+−'))
SUB = dict(zip('₀₁₂₃₄₅₆₇₈₉ₙₖᵢ₊₋', '0123456789nki+−'))
TOK = re.compile(r'(?P<num>\d+)|(?P<var>[A-Za-zεδℓ])(?P<sub>[₀-₉ₙₖᵢ₊₋]*)|(?P<sup>[⁰¹²³⁴-⁹ⁿᵏᵐ⁺⁻]+)|(?P<op>[+−·/()\[\]∗])|\s+')


class Unread(Exception):
    pass


def parse(s):
    """an expression as a function of an environment; raises Unread for anything it does not know"""
    toks, p = [], 0
    while p < len(s):
        m = TOK.match(s, p)
        if not m:
            raise Unread(s)
        p = m.end()
        if m['num']:
            toks.append(('num', int(m['num'])))
        elif m['var']:
            toks.append(('var', m['var'] + ('_' + ''.join(SUB[c] for c in m['sub']) if m['sub'] else '')))
        elif m['sup']:
            toks.append(('sup', parse(''.join(SUP[c] for c in m['sup']))))
        elif m['op']:
            toks.append(('op', m['op']))
    if not toks:
        raise Unread(s)
    pos = 0
    names = set()

    def peek(*v):
        return pos < len(toks) and toks[pos] in [('op', x) for x in v]

    def atom():
        nonlocal pos
        if pos >= len(toks):
            raise Unread(s)
        k, v = toks[pos]
        pos += 1
        if k == 'num':
            g = lambda e: F(v)
        elif k == 'var':
            if v in FN:
                if not peek('('):
                    raise Unread(s)
                arg = atom()
                g = lambda e: e['@' + v](arg(e))
                names.add('@' + v)
            else:
                names.add(v)
                g = lambda e: e[v]
        elif k == 'op' and v in '([':
            g = star()
            if not peek(')' if v == '(' else ']'):
                raise Unread(s)
            pos += 1
        elif k == 'op' and v == '−':
            h = atom()
            return lambda e: -h(e)
        else:
            raise Unread(s)
        while pos < len(toks) and toks[pos][0] == 'sup':
            up = toks[pos][1]
            names.update(up.names)
            pos += 1
            g = (lambda g, up: lambda e: g(e) ** power(up(e)))(g, up)
        return g

    def term():
        nonlocal pos
        g = atom()
        while pos < len(toks):
            if peek('·', '/'):
                o = toks[pos][1]
                pos += 1
                g = (lambda g, h, o: lambda e: g(e) * h(e) if o == '·' else g(e) / h(e))(g, atom(), o)
            elif toks[pos][0] in ('num', 'var') or peek('(', '['):
                g = (lambda g, h: lambda e: g(e) * h(e))(g, atom())
            else:
                break
        return g

    def summ():
        nonlocal pos
        g = term()
        while peek('+', '−'):
            o = toks[pos][1]
            pos += 1
            g = (lambda g, h, o: lambda e: g(e) + h(e) if o == '+' else g(e) - h(e))(g, term(), o)
        return g

    def star():
        nonlocal pos
        g = summ()
        while peek('∗'):
            pos += 1
            names.add('∗')
            g = (lambda g, h: lambda e: e['∗'](g(e), h(e)))(g, summ())
        return g
    f = star()
    if pos != len(toks):
        raise Unread(s)
    f.names = names
    return f


def power(x):
    x = F(x)
    if x.denominator != 1:
        raise Unread('power')
    return int(x)


CMP = {'=': lambda a, b: a == b, '≠': lambda a, b: a != b, '<': lambda a, b: a < b, '>': lambda a, b: a > b, '≤': lambda a, b: a <= b, '≥': lambda a, b: a >= b}
WORD = re.compile(r'\b[A-Za-z]{3,}\b|\b(?:[Ss]o|[Ii]s|[Ii]f|[Ii]n|[Oo]f|[Ww]e|[Oo]r|[Tt]o|[Ii]t|[Aa]t|[Aa]s|[Aa]n|[Nn]o|[Oo]n|[Bb]e)\b'
                  r'|(?<!= )\bby\b|\ba (?=[a-z]{2})')
LABEL = re.compile(r'(?:(?<=\s)|^)\((?:i|ii|iii|a|b|c|⇐|⇒|⊆|⊇)\)\s|^\d\.\s')


def chains(line):
    """(position, [side, cmp, side, ...]) for every chain in a line; sides with ⋯ are dropped"""
    s = LABEL.sub(lambda m: '#' * len(m[0]), line)
    s = WORD.sub(lambda m: '#' * len(m[0]), s)
    out, start = [], 0
    depth = 0
    cuts = []
    for j, c in enumerate(s + '#'):
        if c in '([':
            depth += 1
        elif c in ')]':
            depth -= 1
        stop = c in '#∈∉|∤⇒∧∨∪∩{}≡∖→×≈:;…' or c == '\n' or (c in ',.' and (j + 1 >= len(s) or s[j + 1] in ' \n#'))
        if stop:
            cuts.append((start, s[start:j]))
            start = j + 1
            depth = 0
    for at, seg in cuts:
        if not re.search(r'[=<>≤≥≠]', seg):
            continue
        parts = re.split(r'\s*([=<>≤≥≠])\s*', seg.strip())
        out.append((at, parts))
    return out


# marks where the letters of a proof start again
RESET = re.compile(r'\(⇐\)|\(⇒\)|\(⊆\)|\(⊇\)|Case \d|Reflexive|Symmetric|Transitive|One-to-one|Onto|Lemma|Now assume|Proof|\((?:i|ii|iii)\)|Correct proof|Identity|Inverse|Associative|Commutative')
# a sentence that introduces a new letter; anywhere else an equation with unknown letters must be an identity
INTRO = re.compile(r'\bfor some\b|\bwhere\b|\bwith\b|\b[Ll]et\b|\bChoose\b|\bIf\b|\bCase \d|\bsay\b|\bsuch that\b')
UNREAD, TRUE, HYPOS = [], 0, []
LOOSE = {('x3', 'x = y'), ('3b-6', '1 ≤ i ≤ k'), ('3b-11', '8 ≤ i ≤ k'), ('3b-7', 'n = 2')}             # "only the case x = y"; a range; a second base case


def sentence(line, at):
    line = re.sub(r'(Case \d)\.', r'\1 ', line)
    a = max(line.rfind(c, 0, at) for c in ('. ', '.\n', '\n'))
    b = min((x for x in (line.find('. ', at), line.find('.\n', at)) if x >= 0), default=len(line))
    return line[max(a, 0):b]


def split_top(s):
    out, depth, cur = [], 0, ''
    for c in s:
        depth += (c in '([') - (c in ')]')
        if c == '+' and depth == 0:
            out.append(cur)
            cur = ''
        else:
            cur += c
    return [x.strip() for x in out + [cur] if x.strip()]


def running(i, s):
    """a side such as 1 + 5 + ⋯ + (4k − 3) + (4k + 1): check its terms, return its value as a function"""
    f, g, _q = SUMS[i]
    lead, tail = s.split('⋯')
    for j, x in enumerate(split_top(lead)):
        check(parse(x)({}) == f(j + 1), f'{i}: term {j + 1} of {s}')
    ends = [parse(x) for x in split_top(tail)]
    k = 7
    shift = next((d for d in (0, 1) if ends[0]({'k': F(k)}) == f(k + d)), None)
    check(shift is not None, f'{i}: last term of {s}')
    for j, x in enumerate(ends):
        for k in (3, 5, 8):
            check(x({'k': F(k)}) == f(k + (shift or 0) + j), f'{i}: closing terms of {s}')
    last = (shift or 0) + len(ends) - 1
    h = lambda e: F(g(int(e['k']) + last))
    h.names = {'k'}
    return h

# equations that state an assumption to be refuted, or hold only in the case being ruled out: read one by one by hand.
# The audit still demands that they are false for the random numbers.
HYPO = {
    ('5a-0', 'y/(y − 2) = 1'), ('5a-0', 'y = y − 2'), ('5a-0', '0 = −2'),
    ('5a-1', '2y/(y − 3) = 2'), ('5a-1', '2y = 2y − 6'), ('5a-1', '0 = −6'),
    ('5a-2', '(2y + 1)/(y − 5) = 2'), ('5a-2', '2y + 1 = 2y − 10'), ('5a-2', '1 = −10'),
    ('5a-3', '(1 − 3y)/(y − 2) = −3'), ('5a-3', '1 − 3y = −3y + 6'), ('5a-3', '1 = 6'),
    ('5a-4', 'y/(y − 1) = 1'), ('5a-4', 'y = y − 1'), ('5a-4', '0 = −1'),
    ('x11', 'x² − 2x + 2 ≤ 0'),
    ('6-2', 'a ∗ b = −2'), ('6-2', '(a + 2)(b + 2) = 0'), ('6-2', 'a = −2'), ('6-2', 'b = −2'),
}
OPSX = {i: OPS[i][0] for i in OPS}
OPSX['6-4'] = lambda a, b: a + b + a * b
FUN = {'5a-0': 'f', '5a-1': 'f', '5a-2': 'f', '5a-3': 'f', '5a-4': 'f', '5a-5': 'f'}


def rnd():
    return F(random.choice([x for x in range(-9, 14) if x not in (-3, -2, 0, 1, 2, 3, 5)]))


def solve(L, Rr, env, new):
    """one unknown: assume the equation is linear in it"""
    d = lambda x: L({**env, new: F(x)}) - Rr({**env, new: F(x)})
    a, b, c = d(7), d(11), d(4)
    slope = (b - a) / 4
    if slope == 0 or c != a - 3 * slope:
        raise Unread('not linear')
    return F(7) - a / slope


def audit(i, t, vals):
    """walk through the answer once; vals: starting values. Returns nothing, records checks."""
    global TRUE
    FN.clear()
    if i in FUN:
        FN.add('f')
    env = {}

    def fresh():
        env.clear()
        if i in OPSX:
            env['∗'] = OPSX[i]
            env['e'] = F(OPS[i][1] if i in OPS else 0)
        if i in FUN:
            env['@f'] = FRAC[i][0]
        env.update({k: v() for k, v in vals.items()})
        if i == '3b-6':                                                       # aₖ, aₖ₋₁, aₖ₊₁ from the claimed formula, and a₁, a₂
            env.update({f'a_k{d}': (env['k'] + e) ** 2 for d, e in (('', 0), ('−1', -1), ('+1', 1))}, a_1=F(1), a_2=F(4), a_n=env['n'] ** 2, a_i=env['i'] ** 2)
    fresh()
    before = None
    for line in lines(t):
        marks = [m.start() for m in RESET.finditer(line)]
        for at, parts in chains(line):
            while marks and marks[0] <= at:
                marks.pop(0)
                fresh()
            sides, ops = parts[::2], parts[1::2]
            if not sides[0].strip():                                          # a line that goes on from the line before
                if before is None or not sides[-1].strip():
                    continue
                sides[0] = before
            before = sides[-1]
            label = sides[0].strip() + ''.join(f' {o} {x.strip()}' for o, x in zip(ops, sides[1:]))
            if 'f⁻¹' in label or not sides[-1].strip():                        # inverse formulas and sets: part A
                continue
            if (i, label) in LOOSE:
                continue
            intro = INTRO.search(sentence(line, at))
            try:
                fs = [(running(i, s) if '⋯' in s else parse(s), k) for k, s in enumerate(sides)]
            except Unread:
                UNREAD.append((i, label))
                continue
            for (f, k), (g, m) in zip(fs, fs[1:]):
                op = ops[k] if m == k + 1 else '='
                names = {n for n in f.names | g.names if n[0] not in '@∗'}
                need = [n for n in f.names | g.names if n[0] in '@∗' and n not in env]
                if need:
                    UNREAD.append((i, label))
                    break
                unk = sorted(n for n in names if n not in env)
                if unk and op == '≠':
                    continue
                try:
                    if unk and op == '=':
                        trial = {**env, **{n: rnd() for n in unk}}
                        if f(trial) == g(trial):                              # an identity: it holds for every value
                            env.update({n: trial[n] for n in unk})
                            unk = []
                    if unk and op == '=' and not intro:
                        check(False, f'{i}: not an identity: {label}')
                        break
                    if unk and op == '=':
                        new = unk[-1]
                        if len(sides[k].strip()) <= 2 and sides[k].strip() in unk:
                            new = sides[k].strip()                            # a definition such as x = 2k + 1
                        elif re.fullmatch(r'[a-z]_\S+', new) is None:
                            tail = re.findall(r'[a-zℓ]', sides[m])
                            new = next((v for v in reversed(tail) if v in unk), new)
                        for n in [new] + [n for n in unk if n != new]:        # the first unknown the equation can be solved for
                            rest = {m2: rnd() for m2 in unk if m2 != n}
                            try:
                                val = solve(f, g, {**env, **rest}, n)
                            except (Unread, ZeroDivisionError):
                                continue
                            env.update(rest)
                            env[n] = val
                            break
                        else:
                            raise Unread('no unknown to solve for')
                    elif unk:
                        check(False, f'{i}: an inequality with unknown letters: {label}')
                        break
                    ok = CMP[op](f(env), g(env))
                except (Unread, ZeroDivisionError, OverflowError):
                    UNREAD.append((i, label))
                    break
                pair = f'{sides[k].strip()} {op} {sides[m].strip()}'
                if (i, pair) in HYPO:
                    HYPOS.append((i, pair))
                    check(not ok, f'{i}: hypothetical equation holds: {pair}')
                else:
                    TRUE += 1
                    check(ok, f'{i}: {pair}   with {({n: str(v) for n, v in env.items() if n[0] not in "@∗"})}')


POS = lambda lo, hi: lambda: F(random.randint(lo, hi))
VALS = {
    '1d-1': None, '2c-2': None,                                               # text checked in part A (sets; √2 has no rational model)
    '2c-0': {'r': lambda: F(random.randint(1, 30), random.randint(1, 9))}, '2c-1': {'r': lambda: -F(random.randint(1, 30), random.randint(1, 9))},
    '2c-7': {'r': lambda: F(random.randint(1, 30), random.randint(1, 9))}, '2d-7': {'n': POS(2, 2)},
    '2d-0': {'n': POS(3, 3)}, '2d-1': {'n': POS(2, 2)}, '2d-2': {'n': POS(4, 4)}, '2d-3': {'n': POS(3, 3)}, '2d-4': {'n': POS(3, 3)},
    '2d-5': {'a': POS(1, 1), 'b': POS(2, 2)}, '2d-6': {'n': POS(1, 1)},
    '3b-5': {'n': POS(5, 5), 'k': POS(5, 30)}, '3b-7': {'n': POS(1, 1), 'k': POS(2, 30)}, '3b-8': {'n': POS(1, 1)},
    '3b-9': None, '3b-10': None, '2c-10': None,                               # a sequence, a sum with ⋯, √3: text checked in part A
    **{x: {'n': POS(1, 1), 'k': POS(1, 12)} for x in ('3a-0', '3a-1', '3a-2', '3a-3', '3a-4', '3a-5', '3a-6', '3a-7', '3a-8', '3b-0', '3b-3', '3b-4')},
    **{x: {'n': POS(0, 0), 'k': POS(0, 9)} for x in ('3b-1', '3b-2')},
    '3b-6': {'k': POS(2, 12), 'n': POS(1, 9), 'i': POS(1, 9)},
    '3b-11': {'k': POS(10, 40), 'i': POS(8, 10), 'n': POS(8, 40)}, '2d-8': {'x': POS(1, 1)}, '2d-9': {'x': POS(0, 0)},
    **{x: {'x': lambda: F(random.randint(-7, 7), 2)} for x in ('x8', 'x11')}, '4a-9': None, '5a-6': None, '1d-8': None,
    **{x: None for x in ('x12', 'x13', 'x14', 'x15', 'x16', 'x17', 'x18')},     # checked in part A
    **{x: None for x in ITEMS if x[:2] in ('1a', '1b', '1c', '4b', '4c', '5b', '5c', '5d', 'p-', 't-')},
    '1d-0': None, '1d-6': None, '6-5': None, '6-6': None, 'x1': None, 'x4': None, 'x5': None, 'x6': None, 'x7': None, 'x9': None,
}
for x in ('1d-2', '1d-3', '1d-4', '1d-5', '1d-7'):
    VALS[x] = None                                                            # interval ends, checked in part A


def one_to_one(i, line):
    """f(a) = f(b) ⟹ a = b: every equation fails for a ≠ b and holds for a = b, and the expansions agree term for term"""
    eqs = []
    for _at, parts in chains(line):
        if len(parts) == 3 and parts[1] == '=' and not parts[0].startswith('f('):
            eqs.append((parts[0], parts[2]))
    check(eqs[-1] == ('a', 'b'), f'{i}: the last equation should be a = b')
    for _r in range(40):
        a, b = rnd(), rnd()
        if a == b:
            continue
        ds = []
        for l, r in eqs:
            L, Rr = parse(l), parse(r)
            check(L({'a': a, 'b': a}) == Rr({'a': a, 'b': a}), f'{i}: {l} = {r} fails at a = b')
            d = L({'a': a, 'b': b}) - Rr({'a': a, 'b': b})
            check(d != 0, f'{i}: {l} = {r} holds for a ≠ b')
            if '/' not in l:
                ds.append(d)
        check(len({abs(d) for d in ds[:-1]}) == 1, f'{i}: the expansions differ: {eqs}')


for i, t in ITEMS.items():
    v = VALS.get(i, {})
    if v is None:
        continue
    for _r in range(12):
        random.seed(1000 * _r + sum(map(ord, i)))
        if i in FRAC:
            FN.clear()
            tt = {'sol': [{'st': [p for b in t['sol'] if 'st' in b for p in b['st'] if p[1] and 'One-to-one' not in p[1]]}]}
            audit(i, tt, {'y': rnd})
        else:
            audit(i, t, v)
    if i in FRAC:
        FN.clear()
        one_to_one(i, next(l for l in lines(t) if 'One-to-one' in l))

# claims in words: "Since E ∈ Z", "X is even", "n | (X)": E and X must be written somewhere else too (the question or a line
# of the answer), or be numbers for which the claim is true
OKCLAIM = {('4b-3', '3 | 1'), ('2c-4', '4 | 2')}                              # the contradictions themselves


def claims(i, t):
    full = t['q'] + '\n' + text(t)
    say = text(t)
    seen = lambda e: full.count(e) >= 2
    for m in re.finditer(r'Since ([^,;:∈≠]+?) ∈ Z', say):
        check(seen(m[1]), f'{i}: {m[1]} ∈ Z is not the expression used before')
    for m in re.finditer(r'([^,;:#|∈]+?) is (even|odd)\b', LABEL.sub('#', WORD.sub(lambda w: w[0] if w[0] in ('is', 'even', 'odd') else '#', say))):
        e = m[1].strip(' .\n').split('. ')[-1].strip()
        if e and not re.fullmatch(r'\w', e):
            check(seen(e) or '=' in e, f'{i}: "{e} is {m[2]}" is not an expression used before')
    for m in re.finditer(r'(\d+|\bn) (\||∤) (\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\)|\d+\([^()]*\)|[\w²ⁿ]+)', say):
        d, bar, e = m.groups()
        if d.isdigit() and re.fullmatch(r'\d+', e):
            check((int(e) % int(d) == 0) == (bar == '|') or (i, m[0]) in OKCLAIM, f'{i}: {m[0]}')
        else:
            check(seen(e) or seen(e[1:-1]) if e[0] == '(' else True, f'{i}: {m[0]}: {e} is not an expression used before')
            if d.isdigit() and re.fullmatch(r'\d+[a-z]', e) and re.search(r'(?:and|Since) $', say[:m.start()]):   # 5 | 5a, 3 | 3x
                check(bar == '|' and int(e[:-1]) % int(d) == 0, f'{i}: {m[0]}')


for i, t in ITEMS.items():
    claims(i, t)
    for a, b in re.findall(r'(\S+) ∉ ([NZQR])\b', text(t)) if i[:2] != '4c' else []:   # in 4c, R is the relation
        a = F(a.replace('−', '-')) if re.fullmatch(r'−?\d+(/\d+)?', a) else None
        check(a is not None and (a.denominator != 1 if b == 'Z' else b == 'N' and (a.denominator != 1 or a < 1)), f'{i}: {a} ∉ {b}')
FN.clear()
for i, (f, _txt, _w) in DEN.items():                                          # f(m) = f(n) written out, and s = f(n)
    L, R2 = re.search(r'f\(m\) = f\(n\), then (.*?) = (.*?)[,.]', text(ITEMS[i])).groups()
    s_n = re.search(r'let s ∈ S\. Then s = (.*?) for some n ∈ N, and f\(n\) = s\.', text(ITEMS[i]))[1]
    for k in range(2, 12):
        check(parse(L)({'m': F(k)}) == f(k) and parse(R2)({'n': F(k)}) == f(k) and parse(s_n)({'n': F(k)}) == f(k), f'{i}: f(m) = f(n), s = f(n)')

# the classes: every condition in the line about [r] must describe the same integers x as x R r
for i, (f, r, cl, _txt, _q) in REL.items():
    line = next(l for l in lines(ITEMS[i]) if l.startswith(f'[{r}] ='))
    want = [x for x in range(-60, 61) if f(x, r)]
    conds = []
    for l, c, n in re.findall(r'x ∈ Z : ([^{}]*?) ≡ (\d+) \(mod (\d+)\)', line):
        conds.append(lambda x, l=parse(l), c=int(c), n=int(n): (l({'x': F(x)}) - c) % n == 0)
    ors = re.search(r'5 \| \(x − 1\) or 5 \| \(x \+ 1\)', line)
    if ors:
        conds.append(lambda x: (x - 1) % 5 == 0 or (x + 1) % 5 == 0)
    for n, e in re.findall(r'(\d+) \| (\d*\([^()]*\)|\d+x)', line):
        if not (ors and e in ('(x − 1)', '(x + 1)')):
            conds.append(lambda x, n=int(n), e=parse(e): e({'x': F(x)}) % n == 0)
    for e in re.findall(r': ([0-9x]+) is even', line):
        conds.append(lambda x, e=parse(e): e({'x': F(x)}) % 2 == 0)
    check(len(conds) >= 2, f'{i}: conditions in the class line')
    for g in conds:
        check([x for x in range(-60, 61) if g(x)] == want, f'{i}: a condition in "{line[:60]}" gives another set')

# the two contradictions with integers: the last equation must be impossible in integers
for x, y, z in itertools.product(range(-6, 7), repeat=3):
    a, b = 2 * x, 2 * y + 1
    check(4 * x * x + 2 * (4 * y * y + 4 * y + 1) == a * a + 2 * b * b == 4 * x * x + 8 * y * y + 8 * y + 2, '2c-4')
    check((4 * z == a * a + 2 * b * b) == (2 == 4 * (z - x * x - 2 * y * y - 2 * y)), '2c-4: rearranged')
for k, m in itertools.product(range(-20, 21), repeat=2):
    check((10 * k + 3 == 2 * m) == (3 == 2 * (m - 5 * k)), '2c-6')
for k in range(2, 60):
    check(2 * k * k - (k - 1) ** 2 + 2 == k * k + 2 * k + 1 == (k + 1) ** 2, '3b-6')
    check(2 * k * k - (k - 1) ** 2 + 2 == 2 * k ** 2 - (k - 1) ** 2 + 2, '3b-6')
for c, b in itertools.product(range(1, 30), repeat=2):
    check(((2 * c) ** 2 == 2 * b * b) == (b * b == 2 * c * c), '2c-2: 4c² = 2b² gives b² = 2c²')

used = {h for h in HYPOS}
for h in HYPO:
    check(h in used, f'HYPO entry never met: {h}')

# ---------------------------------------------------------------- C. the source tables
P = D['PROF']
tot = lambda rows, k=None: sum(r[1] for r in rows if k is None or r[4] == k)
check(tot(P['final']) == 40 and tot(P['mid']) == 25 and tot(P['alt']) == 25, 'totals of the three papers')
check([tot(P['final'], k) for k in 'vck'] == [18, 20.5, 1.5], 'final: word for word, one change, known type')
check([tot(P['mid'], k) for k in 'vck'] == [19, 6, 0], 'midterm: word for word, one change, known type')
check([tot(P['alt'], k) for k in 'vck'] == [3, 18, 4], 'make-up midterm: word for word, one change, known type')
where = lambda rows, w: sum(r[1] for r in rows if r[2].startswith(w))
check([where(P['final'], w) for w in ('سلايدات', 'تمرين', 'نهائي')] == [20, 16.5, 3.5], 'final: marks by source')
check([where(P['mid'], w) for w in ('سلايدات', 'تمرين', 'مثال')] == [12, 10, 3], 'midterm: marks by source')
check([where(P['alt'], w) for w in ('سلايدات', 'نهائي')] == [23, 2], 'make-up midterm: marks by source')
CH = {'1(i)': 1, '1(ii)(a)': 1, '1(ii)(b)': 1, '2': 1, '3': 1, '4(i)': 3, '4(ii)': 5, '4(iii)(a)': 2, '4(iii)(b)': 2, '5': 6}
check([sum(r[1] for r in P['alt'] if CH[r[0]] == c) for c in range(1, 7)] == [12, 4, 3, 0, 3, 3], 'make-up midterm: marks by chapter')
check(all('الفصل `%d`' % CH[r[0]] in r[2] for r in P['alt'] if r[2].startswith('سلايدات')), 'make-up midterm: chapters in the sources')
# the six types of the make-up midterm that came again in the final: 19 of its 25 marks, 13 of the final's 40
AGAIN = {'1(i)': '1a', '2': '1d', '4(i)': '2a', '4(ii)': '2c', '4(iii)(a)': '1c', '4(iii)(b)': '1c', '5': '3a'}
check([sum(r[1] for r in P[k] if CHAIN[r[0]] in ('2a', '2c', '3a')) for k, CHAIN in (
    ('mid', {'1.1': '', '1.2': '2c', '1.3': '', '1.4': '3a', '2': '2a', '3': ''}), ('alt', {**{r[0]: '' for r in P['alt']}, **AGAIN}),
    ('final', {r[0]: r[0].replace('(', '').replace(')', '') for r in P['final']}))] == [13, 9, 8], 'the three types of all three papers')
check(sum(r[1] for r in P['alt'] if r[0] in AGAIN) == 19, 'make-up midterm: marks on types that came again')
check(sum(s['m'] for s in D['BANK'] if s['id'] in AGAIN.values()) == 13, 'final: marks on those six types')
check(sorted(r[1] for r in P['same']) == sorted(set(AGAIN.values())) and sum(1 for r in P['same'] if r[2]) == 3, 'the table of the types he came back to')
check([r[1] for r in P['alt'] if r[0] == '4(ii)'] + [r[1] for r in P['mid'] if r[0] == '1.2'] == [3, 3], 'no smallest / no largest: 3 marks in both midterms')
# the second practice paper: 40 marks, every question exists, and no question is in two places
F2 = D['FORM2']
check(sum(r[2] for r in F2) == 40 and all(q in ITEMS and not q.endswith('-0') for r in F2 for q in r[3]), 'second paper: marks and questions')
check(len({q for r in F2 for q in r[3]}) == sum(len(r[3]) for r in F2), 'second paper: a question in two places')
check([r[0] for r in F2] == sorted(r[0] for r in F2) and len({(r[0], r[1]) for r in F2}) == len(F2), 'second paper: numbering')
check([s['m'] for s in D['BANK']] == [r[1] for r in P['final']], 'slots and source table have the same marks')
check(sum(s['m'] for s in D['BANK'] if s.get('first')) == 22, 'the first seven slots carry 22 marks')
check(sum(s['m'] for s in D['BANK'] if re.search(r'\b[Pp]rove\b', s['orig']['q'])) == 22.5, 'slots that say "prove" carry 22.5 marks')
by_q = {}
for s in D['BANK']:
    by_q[s['q']] = by_q.get(s['q'], 0) + s['m']
check(by_q == {1: 7, 2: 9, 3: 6, 4: 7, 5: 7, 6: 4}, 'marks by question')
rows = list(csv.DictReader(open(os.path.join(HERE, 'final_1448_questions.csv'), encoding='utf-8')))
csvm = {}
for r in rows:
    key = re.match(r'Q(\d(?:\([a-d]\))?)', r['question']).group(1)
    key = '6' if key.startswith('6') else key
    csvm[key] = csvm.get(key, 0) + float(r['marks'])
check(csvm == {r[0]: r[1] for r in P['final']}, 'marks agree with final_1448_questions.csv')
same = {'1(b)', '1(c)', '4(a)', '4(c)', '5(a)', '5(c)', '5(d)', '6'}          # the question types he shares with the 1447 final
check(sum(r[1] for r in P['final'] if r[0] in same) == 19, 'marks on types that the 1447 final also had')

# every section of the exercise list has a question here (sections 2.1 to 2.6 only inside the truth tables, 9.4 only through the classes)
PLAN = {
    '1.1': '1a-9', '1.2': '1a-0 1a-1 1a-8 p-3', '1.3': 'x15 x5', '1.4': '1d-0 1d-1 1d-5 1d-8', '1.5': 't-0 t-3 x1', '1.6': 'p-0 p-5',
    '2.7': '1b-0 1b-1 1b-2', '2.8': '1b-5 1b-7', '2.9': '1c-2 1b-7', '2.10': '1c-0 1c-6 x16',
    '3.1': 'x11', '3.2': '2a-9', '3.3': '2a-0 2a-1 2a-10 2a-11', '3.4': 'x2 2a-5 2a-12', '3.5': 'x3',
    '4.1': '2b-5 2b-6 2b-7 2b-8', '4.2': '2b-0 2b-1 2b-2', '4.3': 'x12', '4.4': 'x13', '4.5': 'x13', '4.6': 'x7', '14.3': 'x4',
    '5.1': '2d-0 2d-1 2d-2 2d-5', '5.2': '2c-0 2c-1 2c-9 2c-10 2c-11', '5.3': 'x10 2c-6', '5.4': 'x14', '5.5': 'x8',
    '6.1': '3a-0 3a-3 3a-8 3b-8', '6.2': '3b-5 3b-7 3b-10', '6.3': '3b-6 3b-9 3b-11',
    '9.1': '4c-7', '9.2': '4c-0 4c-6', '9.3': '4a-6 4a-9', '9.4': '4a-0', '9.5': '4a-0 4a-1 4a-8', '9.6': '4b-0',
    '10.1': 'x6 x18', '10.2': '5a-6 x18', '10.3': '5a-0 5a-5', '10.4': '5b-0 5b-6', '10.5': '5a-0 5a-2',
    '11.1': 'x17', '11.2': '5c-0 5c-2', '11.3': '5d-0 5d-5 x9', '11.4': '5d-6 x9', '11.5': 'x17', '15.1': '6-2 6-6', '15.2': '6-0 6-5',
}
check(all(q in ITEMS for v in PLAN.values() for q in v.split()), 'the coverage table names questions that exist')
listed = [f'{c}.{k}' for c, n in ((1, 6), (2, 10), (3, 5), (4, 6), (5, 5), (6, 3), (9, 6), (10, 5), (11, 5), (15, 2)) for k in range(1, n + 1)] + ['14.3']
check([x for x in listed if x not in PLAN] == ['2.1', '2.2', '2.3', '2.4', '2.5', '2.6'], 'sections of the plan without a question')
# the slide examples a question comes from, read from the printed sources; the others are definitions, or easier cases of a type that is here
SRC = [t['src'] for s in D['BANK'] + D['MORE'] for t in s['tw'] if t.get('src')] + [s['from'] for s in D['BANK'] + D['MORE'] + D['EXTRA']] + [r[2] for k in ('final', 'mid', 'alt') for r in P[k]]
SEEN = {}
for u in SRC:
    for a, c in re.findall(r'مثال ((?:`\d+`(?: و)?)+) ?في سلايدات الفصل `(\d+)`', u) + [(a, c) for c, a in re.findall(r'سلايدات الفصل `(\d+)`[،:] مثال ((?:`\d+`(?: و)?)+)', u)]:
        SEEN.setdefault(int(c), set()).update(map(int, re.findall(r'\d+', a)))
LEFT = {1: [1, 2, 3, 4, 10, 11, 12, 13, 15, 18], 2: [1, 6], 3: [3, 5, 10, 11, 12], 4: [], 5: [4, 8, 10, 15], 6: [3], 9: [2], 10: [2, 3, 4, 6, 9, 10, 11], 11: [1, 4, 5], 15: []}
for c, n in {1: 22, 2: 11, 3: 12, 4: 11, 5: 15, 6: 10, 9: 5, 10: 15, 11: 6, 15: 3}.items():
    check([k for k in range(1, n + 1) if k not in SEEN[c]] == LEFT[c], f'slide examples of chapter {c} without a question: {[k for k in range(1, n + 1) if k not in SEEN[c]]}')
    check(max(SEEN[c]) <= n, f'chapter {c}: an example number that is not in the slides')

for u in dict.fromkeys(UNREAD):
    check(False, f'{u[0]}: equation not read: {u[1]}')
print(f'{len(ITEMS)} questions, {N} checks, {TRUE} equation tests, {len(BAD)} failed')
for b in dict.fromkeys(BAD):
    print('FAIL', b)
sys.exit(1 if BAD else 0)
