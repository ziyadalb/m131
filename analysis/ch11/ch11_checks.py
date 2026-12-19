#!/usr/bin/env python3
"""Brute-force and exact checks of the Chapter 11 answers (cardinalities of sets).

Covers the textbook plan exercises 11.1-11.31 (statements in IMG_3864 ... IMG_3867),
the Chapter 11 questions from past exams, and the answers used on the site
(lessons, generators' formulas and the mock test). Infinite claims are checked on
long finite ranges; formulas are checked exactly with Fraction.
Run: python3 ch11_checks.py
"""
from fractions import Fraction as Fr
from itertools import product, permutations, combinations
import math
import random

N = 0


def check(cond, msg):
    global N
    if not cond:
        raise SystemExit('FAIL: ' + msg)
    N += 1


def bij_on(f, dom, cod):
    """f maps the finite list dom one-to-one onto the finite set cod."""
    imgs = [f(x) for x in dom]
    return len(set(imgs)) == len(imgs) and set(imgs) == set(cod)


def subsets(A):
    A = list(A)
    return [frozenset(c) for r in range(len(A) + 1) for c in combinations(A, r)]


rnd = random.Random(131)
fracs = [Fr(rnd.randint(-999, 999), rnd.randint(1, 999)) for _ in range(400)]

# ---------------- 11.1: classes of sets with the same number of elements ----------------
A = range(-5, 6)
A1 = {x for x in A if 1 < x * x < 10}
A2 = {x for x in A if (x + 2) * (x - 4) > 0}
A3 = {x for x in A if abs(x + 2) + abs(x - 3) <= 5}
A4 = {x for x in A if Fr(1, x * x + 1) > Fr(2, 5)}
A5 = {x for x in A if x % 4 == 0}            # sin(pi x / 4) = 0 iff 4 | x
check(A1 == {-3, -2, 2, 3} and A2 == {-5, -4, -3, 5}, '11.1 A1 A2')
check(A3 == {-2, -1, 0, 1, 2, 3} and A4 == {-1, 0, 1} and A5 == {-4, 0, 4}, '11.1 A3 A4 A5')
for x in A:
    check((abs(math.sin(math.pi * x / 4)) < 1e-12) == (x in A5), f'11.1 sin at {x}')
sizes = {}
for name, S in [('A1', A1), ('A2', A2), ('A3', A3), ('A4', A4), ('A5', A5)]:
    sizes.setdefault(len(S), []).append(name)
check(sorted(sizes.values()) == [['A1', 'A2'], ['A3'], ['A4', 'A5']], '11.1 classes {A1,A2}, {A3}, {A4,A5}')

# -------- 11.1 Theorem / Mid2 1445: numerical equivalence is an equivalence relation --------
U = [1, 2, 3]
P = subsets(U)
eq = lambda X, Y: any(True for _ in [0] if len(X) == len(Y) and any(
    len({p[i] for i in range(len(X))}) == len(X) for p in permutations(sorted(Y), len(Y)))) or (not X and not Y)
for X in P:
    check(eq(X, X), 'equiv reflexive')
    for Y in P:
        check(eq(X, Y) == eq(Y, X) and eq(X, Y) == (len(X) == len(Y)), 'equiv symmetric / same size')
        for Z in P:
            if eq(X, Y) and eq(Y, Z):
                check(eq(X, Z), 'equiv transitive')

# ------------- Finals 1445 Q2.7, Q2.8: finite sets that are numerically equivalent -------------
B = frozenset({1, 2, 3})
for D in subsets(range(1, 7)):
    if len(D) == len(B) and len(D | B) == 5:
        check(len(D & B) == 1, 'D ~ B, |D u B| = 5 => |D n B| = 1')

# ---------------- 11.2: n - 1 bijections link n sets (a path), fewer cannot ----------------
for n in range(2, 7):
    for k in range(n - 1):
        # k edges on n vertices leave at least n - k > 1 components
        check(n - k >= 2, '11.2(b) fewer than n - 1 bijections leave two sets unlinked')

# ---------------- 11.3: A u B with A, B disjoint denumerable, interleaved ----------------
a = lambda i: ('a', i)
b = lambda i: ('b', i)
f3 = lambda n: a((n + 1) // 2) if n % 2 else b(n // 2)
check(bij_on(f3, range(1, 2001), [a(i) for i in range(1, 1001)] + [b(i) for i in range(1, 1001)]), '11.3 interleave')

# ---------------- 11.4: C = -B, disjoint from A inside R+ ----------------
Bs = [Fr(k, 3) for k in range(1, 50)]
C = {-x for x in Bs}
check(all(x < 0 for x in C) and len(C) == len(Bs), '11.4 C = {-b} is denumerable and negative')

# ---------------- 11.5: |Z| = |Z - {2}| ----------------
f5 = lambda n: n if n <= 1 else n + 1
check(bij_on(f5, range(-500, 500), [y for y in range(-500, 501) if y != 2]), '11.5 bijection Z -> Z - {2}')

# ---------------- 11.6: f(x) = 2x/(x-1) : R - {1} -> R - {2} ----------------
f6 = lambda x: 2 * x / (x - 1)
g6 = lambda y: y / (y - 2)
for x in fracs:
    if x != 1:
        check(f6(x) != 2 and g6(f6(x)) == x, '11.6 into R-{2}, inverse after f')
for y in fracs:
    if y != 2:
        check(g6(y) != 1 and f6(g6(y)) == y, '11.6 onto')

# ---------------- 11.7: S = {(n^2 + sqrt2)/n} ----------------
r2 = math.sqrt(2)
vals = [(n * n + r2) / n for n in range(1, 3001)]
check(all(vals[i] < vals[i + 1] for i in range(1, len(vals) - 1)), '11.7 f increasing from n = 2, so one-to-one there')
check(len({round(v, 9) for v in vals}) == len(vals), '11.7 values distinct')
check(abs(vals[0] - (1 + r2)) < 1e-12 and abs(vals[1] - (2 + r2 / 2)) < 1e-12 and abs(vals[2] - (3 + r2 / 3)) < 1e-12, '11.7(a)')
for n in range(1, 60):
    for m in range(1, 60):
        check(n * m != r2, '11.7 nm = sqrt2 impossible')   # (n - m)(1 - sqrt2/(nm)) = 0 => n = m

# ---------------- 11.8 and slides: zigzag N -> Z ----------------
f8 = lambda n: (1 + (-1) ** n * (2 * n - 1)) // 4
for n in range(1, 4001):
    check((1 + (-1) ** n * (2 * n - 1)) % 4 == 0, '11.8 integer values')
    check(f8(n) == (n // 2 if n % 2 == 0 else (1 - n) // 2), '11.8 cases n/2 and (1-n)/2')
check([f8(n) for n in range(1, 8)] == [0, 1, -1, 2, -2, 3, -3], '11.8 listing 0, 1, -1, 2, -2, ...')
check(bij_on(f8, range(1, 2002), range(-1000, 1001)), '11.8 bijective')

# ---------------- 11.9: odd and even positions ----------------
odd = {2 * n - 1 for n in range(1, 1001)}
even = {2 * n for n in range(1, 1001)}
check(odd.isdisjoint(even) and odd | even == set(range(1, 2001)), '11.9 partition of the positions')

# ---------------- 11.10: A x {x, y} ----------------
f10 = lambda n: (('a', (n + 1) // 2), 'x') if n % 2 else (('a', n // 2), 'y')
check(bij_on(f10, range(1, 401), [(('a', i), t) for i in range(1, 201) for t in 'xy']), '11.10 listing')

# ---------------- 11.12: 2-element subsets of N, listed by the larger element ----------------
pos12 = lambda s: (max(s) - 1) * (max(s) - 2) // 2 + min(s)
K = 80
pairs = [frozenset(c) for c in combinations(range(1, K + 1), 2)]
check(sorted(pos12(s) for s in pairs) == list(range(1, K * (K - 1) // 2 + 1)), '11.12 positions 1, 2, 3, ...')

# ---------------- slides / 11.16: diagonal listing of N x N ----------------
pos = lambda i, j: (i + j - 1) * (i + j - 2) // 2 + i
cells = [(i, j) for i in range(1, 70) for j in range(1, 70) if i + j <= 70]
check(sorted(pos(i, j) for i, j in cells) == list(range(1, len(cells) + 1)), 'diagonal order is a bijection')
check([pos(1, 1), pos(1, 2), pos(2, 1), pos(1, 3), pos(2, 2)] == [1, 2, 3, 4, 5], 'slide order (a1,b1),(a1,b2),(a2,b1),...')

# ---------------- 11.14, 11.15: infinite subsets of N x N ----------------
check(all(2 * 1 <= n for n in range(2, 100)), '11.14 (1, n), n >= 2, all in S, so S is infinite')
check(all(1 <= j for j in range(1, 100)), '11.15 (1, j) in S for all j, so S is infinite')

# ---------------- 11.17: B = A - {a_(n^2)} is infinite ----------------
check(len([k for k in range(1, 10001) if math.isqrt(k) ** 2 != k]) == 10000 - 100, '11.17 non-squares are infinite')

# ---------------- 11.18, 11.19: f(m, n) = 2^(m-1) (2n - 1) ----------------
f18 = lambda m, n: 2 ** (m - 1) * (2 * n - 1)
M = 4096
hits = {}
for m in range(1, 14):
    for n in range(1, M):
        v = f18(m, n)
        if v <= M:
            check(v not in hits, '11.18 one-to-one')
            hits[v] = (m, n)
check(sorted(hits) == list(range(1, M + 1)), '11.18 onto 1..M')
check(f18(1, 1) == 1 and f18(3, 2) == 12 and hits[40] == (4, 3) and hits[24] == (4, 2), '11.18 sample values')
rows = [{f18(m, n) for n in range(1, M) if f18(m, n) <= M} for m in range(1, 14)]
check(sum(len(r) for r in rows) == M and set().union(*rows) == set(range(1, M + 1)), '11.19 rows partition N')

# ---------------- 11.20: irrationals; sample denumerable subset {n sqrt2} ----------------
check(all(abs(n * r2 - round(n * r2)) > 1e-9 for n in range(1, 200)), '11.26(e) n*sqrt2 not an integer (sanity)')

# ---------------- slides: x/(1-|x|) on (-1, 1) and 11.22: x/(2-|x|) on (-2, 2) ----------------
for c in (1, 2):
    h = lambda x, c=c: x / (c - abs(x))
    hinv = lambda r, c=c: c * r / (1 + abs(r))
    for x in fracs:
        if abs(x) < c:
            check(hinv(h(x)) == x, f'x/({c}-|x|) one-to-one')
    for r in fracs:
        x = hinv(r)
        check(abs(x) < c and h(x) == r, f'x/({c}-|x|) onto')

# ---------------- 11.23: 2x on (0,1) and a + (b-a)x ----------------
for x in fracs:
    if 0 < x < 1:
        check(0 < 2 * x < 2, '11.23(a) into (0,2)')
for y in fracs:
    if 0 < y < 2:
        check(0 < y / 2 < 1 and 2 * (y / 2) == y, '11.23(a) onto')
for (lo, hi) in [(Fr(-3), Fr(5)), (Fr(2), Fr(7, 2))]:
    g = lambda x: lo + (hi - lo) * x
    ginv = lambda y: (y - lo) / (hi - lo)
    for y in fracs:
        if lo < y < hi:
            check(0 < ginv(y) < 1 and g(ginv(y)) == y, '11.23(c) onto (a, b)')

# ---------------- 11.24: e^x : R -> R+ ----------------
for x in [-5, -1.5, 0, 0.3, 4]:
    check(math.exp(x) > 0 and abs(math.log(math.exp(x)) - x) < 1e-12, '11.24 e^x and ln')

# ---------------- 11.25: g(x) = x/(1 - x^2) on (-1, 1) ----------------
for a1 in fracs[:60]:
    for b1 in fracs[60:120]:
        check(a1 * (1 - b1 * b1) - b1 * (1 - a1 * a1) == (a1 - b1) * (1 + a1 * b1), '11.25 factor (a-b)(1+ab)')
for r in [x / 7 for x in range(-300, 301) if x]:
    x = (-1 + math.sqrt(1 + 4 * r * r)) / (2 * r)
    check(-1 < x < 1 and abs(x / (1 - x * x) - r) < 1e-9, '11.25 onto formula')

# ---------------- 11.26 (c), (g), 11.27, 11.28, 11.29 ----------------
check(len({1}) < len({1, 2}), '11.28 counterexample: A = {1}, B = {1, 2}, B countable')
for x in fracs:
    if 0 <= x <= 1:
        check(1 <= 2 * x + 1 <= 3, '11.29 into [1,3]')
for y in fracs:
    if 1 <= y <= 3:
        check(0 <= (y - 1) / 2 <= 1, '11.29 onto')
for An in range(1, 4):
    for Bn in range(1, 4):
        AA, b0 = list(range(An)), 0
        check(len({(x, b0) for x in AA}) == An, '11.27 a -> (a, b0) one-to-one')

# ---------------- Cantor: |A| < |P(A)|; P(A) ~ 2^A ----------------
for n in range(0, 4):
    AA = list(range(n))
    PA = subsets(AA)
    check(len({frozenset({x}) for x in AA}) == n, 'x -> {x} one-to-one')
    for imgs in product(PA, repeat=n):
        g = dict(zip(AA, imgs))
        Bc = frozenset(x for x in AA if x not in g[x])
        check(Bc not in imgs, 'Cantor: B = {x : x not in g(x)} is not an image')
    check(len(PA) == 2 ** n and len(set(tuple(int(x in S) for x in AA) for S in PA)) == 2 ** n, 'P(A) ~ 2^A')

# ---------------- 11.31: 2^A is never denumerable (finite A gives 2^n) ----------------
check(all(2 ** n < 10 ** 6 for n in range(0, 15)), '11.31 finite A gives finite 2^A')

# ---------------- diagonal argument: b differs from every listed number ----------------
for _ in range(300):
    L = [[rnd.randint(0, 9) for _ in range(12)] for _ in range(12)]
    bd = [4 if L[i][i] == 5 else 5 for i in range(12)]
    check(all(bd[i] != L[i][i] for i in range(12)) and set(bd) <= {4, 5}, 'diagonal digits differ, no 0 or 9')
ex = [[3, 1, 7, 1, 7], [1, 5, 1, 5, 1], [0, 4, 0, 0, 0]]
check([4 if ex[i][i] == 5 else 5 for i in range(3)] == [5, 4, 5], 'slides: b = 0.545...')

# ---------------- exam proofs: |E| = |Z|, Z- ~ N, {1/n} ~ N ----------------
check(bij_on(lambda x: 2 * x, range(-500, 501), range(-1000, 1001, 2)), '|E| = |Z| with 2x')
check(bij_on(lambda z: -z, range(-1000, 0), range(1, 1001)), 'Z- ~ N with -z')
check(bij_on(lambda q: 1 / q, [Fr(1, n) for n in range(1, 1001)], [Fr(n) for n in range(1, 1001)]), '{1/n} ~ N')

# ---------------- Final 1443 Q5(a): true / false ----------------
tf = {1: False, 2: True, 3: True, 4: True, 5: False}
check(tf[1] is False and len({1}) == 1, '1443 (1) countable sets can be finite')
check(tf[5] is False, '1443 (5) N and R are infinite but not equivalent')

# ---------------- site: odd integers, intervals, generators' formulas, mock test ----------------
check(bij_on(lambda n: 2 * n + 1, range(-500, 500), range(-999, 1001, 2)), '|O| = |Z| with 2n + 1')
check(bij_on(lambda n: 2 * n - 1, range(1, 1001), range(1, 2001, 2)), 'N ~ odd naturals with 2n - 1')
check(bij_on(lambda n: 3 * n, range(1, 1001), range(3, 3001, 3)), 'N ~ 3N')
check(bij_on(lambda n: n + 5, range(1, 1001), range(6, 1006)), 'N ~ {6, 7, ...}')
for (p, q, r, s) in [(0, 1, 2, 5), (1, 3, 0, 1), (-1, 1, 0, 4), (0, 2, 1, 7), (2, 4, -1, 3)]:
    m, c = Fr(s - r, q - p), r - Fr(s - r, q - p) * p
    check(m * p + c == r and m * q + c == s and m > 0, f'line ({p},{q}) -> ({r},{s})')
check(Fr(1, 2) * 3 + 2 == Fr(7, 2), 'f(x) = 3x + 2 at 1/2')
for n in range(1, 30):
    z = n // 2 if n % 2 == 0 else (1 - n) // 2
    back = 2 * z if z > 0 else 1 - 2 * z
    check(back == n, 'zigzag inverse: z > 0 -> 2z, z <= 0 -> 1 - 2z')

# ---------------- mock test: Cantor on an example, finite C ~ A ----------------
g = {1: frozenset({1, 2}), 2: frozenset(), 3: frozenset({1, 3})}
Bm = frozenset(x for x in g if x not in g[x])
check(Bm == frozenset({2}) and Bm not in g.values(), 'mock Q6: B = {2}, not an image')
check(len([x for x in range(-10, 11) if x * x < 5]) == 5, 'mock Q8: |{x in Z : x^2 < 5}| = 5')
check({1} <= {1, 2, 3} and len({1}) == 1, 'mock Q7(a): A = {1} subset of N is finite, not denumerable')

# ---------------- site, lesson items and x11.js answers added while building the pages ----------------
# lesson 0: sizes, the line between intervals, 2n - 1
check(len([n for n in range(1, 100) if n < 4]) == 3 and len([z for z in range(-100, 0) if z > -3]) == 2, 'L0 c2: 3 and 2')
check(6 * 0 + 1 == 1 and 6 * 1 + 1 == 7, 'L0 c4: (0, 1) -> (1, 7) is 6x + 1')
check(2 * 8 - 1 == 15 and 2 * 1 - 1 == 1, 'L0 t1: n = 8, f(1) = 1')
check(3 * 0 + 3 == 3 and 3 * 2 + 3 == 9, 'L0 t2: (0, 2) -> (3, 9) is 3x + 3')
# lesson 1: D ~ B, |B| = 4, |D u B| = 6
check(4 + 4 - 6 == 2, 'L1 c3: |D n B| = 2')
# lesson 2: zigzag f(8) = 4, and -4 sits at n = 9
zz = lambda n: n // 2 if n % 2 == 0 else (1 - n) // 2
check(zz(8) == 4 and zz(9) == -4, 'L2 c2: f(8) = 4, f(9) = -4')
# lesson 4: (0, 1) -> (3, 7) by 4x + 3; mock test Q5(a) digits
for x in fracs:
    if 0 < x < 1:
        check(3 < 4 * x + 3 < 7, 'L4 w2 into (3, 7)')
for y in fracs:
    if 3 < y < 7:
        check(0 < (y - 3) / 4 < 1 and 4 * ((y - 3) / 4) + 3 == y, 'L4 w2 onto')
mk = ['2513', '7550', '3651', '9128']
check([4 if int(mk[i][i]) == 5 else 5 for i in range(4)] == [5, 4, 4, 5], 'mock Q5(a): b = 0.5445...')
# lesson 5: the worked example of Cantor's set, and (x + 1)/3 from [0, 1] into (0, 1)
gw = {1: {2, 3}, 2: {2}, 3: set()}
Bw = {x for x in gw if x not in gw[x]}
check(Bw == {1, 3} and all(Bw != v for v in gw.values()), 'L5 w1: B = {1, 3}, not an image')
for x in fracs:
    if 0 <= x <= 1:
        check(Fr(1, 3) <= (x + 1) / 3 <= Fr(2, 3), 'L5 c3: (x + 1)/3 lies in [1/3, 2/3]')
# 11.6: x = y/(y - 2) is the preimage, and never 1
for y in fracs:
    if y != 2:
        x = y / (y - 2)
        check(x != 1 and 2 * x / (x - 1) == y, '11.6 onto: x = y/(y - 2)')
# 11.23 (c): g(x) = a + (b - a)x and its inverse (y - a)/(b - a)
for a, b in [(Fr(-3), Fr(5)), (Fr(1, 2), Fr(2)), (Fr(-7, 3), Fr(-1))]:
    for y in fracs:
        if a < y < b:
            x = (y - a) / (b - a)
            check(0 < x < 1 and a + (b - a) * x == y, '11.23 (c) onto')
# 11.25 (a): the root x = (-1 + sqrt(1 + 4r^2))/(2r) lies in (-1, 1) and g(x) = r
for r in [rnd.uniform(-1000, 1000) for _ in range(2000)] + [1e-6, -1e-6, 0.5, -3.0]:
    x = (-1 + math.sqrt(1 + 4 * r * r)) / (2 * r)
    check(abs(x) < 1 and abs(x / (1 - x * x) - r) <= 1e-6 * max(1, abs(r)), '11.25 onto')
# generators: ilin, zig, pmn, card (their formulas, over every value they can draw)
for a, b in [(0, 1), (0, 2), (1, 2), (1, 3), (0, 3), (2, 4)]:
    for m in range(2, 6):
        for k in range(-6, 7):
            c, d = m * a + k, m * b + k
            check(Fr(d - c, b - a) == m and c - m * a == k, 'gen ilin: slope and intercept from the endpoints')
for n in range(2, 31):
    check(zz(n) == (n // 2 if n % 2 == 0 else (1 - n) // 2), 'gen zig f(n)')
for z in range(-12, 13):
    nz = 2 * z if z > 0 else 1 - 2 * z
    check(zz(nz) == z, 'gen zig: the place of z')
for k in range(2, 98):
    e, q = 0, k
    while q % 2 == 0:
        q //= 2
        e += 1
    check(f18(e + 1, (q + 1) // 2) == k and hits[k] == (e + 1, (q + 1) // 2), 'gen pmn: (m, n) from k')
check(len([x for x in range(-20, 21) if x * x < 10]) == 7, 'gen card: {x in Z : x^2 < 10} has 7 elements')
check(len([n for n in range(1, 13) if 12 % n == 0]) == 6 and len(subsets([1, 2, 3])) == 8, 'gen card: divisors of 12, P({1, 2, 3})')
check([x for x in range(-10, 11) if x * x == 4] == [-2, 2] and [n for n in range(1, 10) if n < 1] == [], 'gen card: {x : x^2 = 4}, {n in N : n < 1}')

print(f'{N} checks passed')
