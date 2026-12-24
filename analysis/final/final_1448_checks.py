#!/usr/bin/env python3
"""Checks for the 1448 semester 1 final (Final_1448_photo1/2.jpeg) and its practice version.

1. The marks in final_1448_questions.csv add up to 40 and to the total of each question.
2. Every answer written in final_1448_analysis.md, for the paper and for the practice version.
Infinite claims are checked on finite ranges; formulas are exact (Fraction).
Run: python3 final_1448_checks.py
"""
import csv
import os
from collections import defaultdict
from fractions import Fraction as Fr
from itertools import product

N = 0


def check(cond, msg):
    global N
    if not cond:
        raise SystemExit('FAIL: ' + msg)
    N += 1


TF = (True, False)


def imp(p, q):
    return (not p) or q


# ---------- 1. the inventory ----------
here = os.path.dirname(os.path.abspath(__file__))
rows = list(csv.DictReader(open(os.path.join(here, 'final_1448_questions.csv'), encoding='utf-8')))
tot, by_q, by_ch, by_m = 0, defaultdict(float), defaultdict(float), defaultdict(float)
for r in rows:
    m = float(r['marks'])
    tot += m
    by_q[r['question'][:2]] += m
    by_ch[r['chapter']] += m
    by_m[r['match']] += m
check(tot == 40, 'total marks')
for q, m in {'Q1': 7, 'Q2': 9, 'Q3': 6, 'Q4': 7, 'Q5': 7, 'Q6': 4}.items():
    check(by_q[q] == m, 'marks of ' + q)
for c, m in {'1': 3, '2': 4, '3': 3, '4': 2, '5': 4, '6': 6, '9': 7, '10': 4.5, '11': 2.5, '15': 4}.items():
    check(by_ch[c] == m, 'marks of chapter ' + c)
check(dict(by_m) == {'verbatim': 18, 'small change': 20.5, 'standard type': 1.5}, 'marks by kind of source')
proofs = {'Q2(a)', 'Q2(b)', 'Q2(c)', 'Q3(a)', 'Q3(b)', 'Q4(a)i', 'Q5(a)', 'Q5(b)', 'Q5(c)', 'Q6(a)'}
check(sum(float(r['marks']) for r in rows if r['question'] in proofs) == 23, 'marks on proofs')


# ---------- helpers ----------
def is_equiv(R, S):
    S = list(S)
    ok_r = all(R(a, a) for a in S)
    ok_s = all(R(b, a) for a in S for b in S if R(a, b))
    ok_t = all(R(a, c) for a in S for b in S if R(a, b) for c in S if R(b, c))
    return ok_r and ok_s and ok_t


def props(R, S):
    refl = all((a, a) in R for a in S)
    sym = all((b, a) in R for (a, b) in R)
    tra = all((a, d) in R for (a, b) in R for (c, d) in R if b == c)
    return refl, sym, tra


def bijective_frac(f, inv, bad_x, bad_y, tag):
    """f: Q minus bad_x -> Q minus bad_y with the claimed inverse, exact on many rationals."""
    pts = {Fr(p, q) for p in range(-40, 41) for q in range(1, 9)}
    for x in pts - {bad_x}:
        y = f(x)
        check(y != bad_y and inv(y) == x, tag + ' f then inverse')
    for y in pts - {bad_y}:
        x = inv(y)
        check(x != bad_x and f(x) == y, tag + ' inverse then f')


def group_shift(k, e, inv, tag):
    """a * b = a + b + k on Z: associative, commutative, identity e, inverses inv(a)."""
    op = lambda a, b: a + b + k
    Z = range(-15, 16)
    for a, b, c in product(Z, repeat=3):
        if op(op(a, b), c) != a + b + c + 2 * k or op(a, op(b, c)) != a + b + c + 2 * k:
            raise SystemExit('FAIL: ' + tag + ' associative')
    check(True, tag + ' associative')
    for a, b in product(Z, repeat=2):
        check(op(a, b) == op(b, a), tag + ' commutative')
    for a in Z:
        check(op(a, e) == a == op(e, a), tag + ' identity')
        check(op(a, inv(a)) == e == op(inv(a), a), tag + ' inverse')


def family(lo, hi, closed_l, closed_r, union, inter, tag):
    """Membership of x in every A_n (n <= 400) against the claimed union and intersection."""
    pts = [Fr(p, 24) for p in range(-72, 97)]
    for x in pts:
        inn = []
        for n in range(1, 401):
            l, h = lo(n), hi(n)
            inn.append((x >= l if closed_l else x > l) and (x <= h if closed_r else x < h))
        check(any(inn) == union(x), tag + ' union at %s' % x)
        check(all(inn) == inter(x), tag + ' intersection at %s' % x)


# ---------- 2. the paper ----------
e, s1, s12 = frozenset(), frozenset({1}), frozenset({1, 2})
A = {e, s1, s12}
check(s1 in A and not s1 <= A and {e, s1} <= A, 'Q1(a)')
check(all(imp(imp(p, q), imp(not q, not p)) for p, q in product(TF, repeat=2)), 'Q1(b) tautology')
# Q1(c): the negation of the inner implication is |x| < d and x^2 >= eps
for x, d, ep in product([Fr(i, 4) for i in range(-8, 9)], [Fr(i, 4) for i in range(1, 9)], [Fr(i, 4) for i in range(1, 9)]):
    check((not imp(abs(x) < d, x * x < ep)) == (abs(x) < d and x * x >= ep), 'Q1(c)')
family(lambda n: Fr(-1, n), lambda n: 2 + Fr(1, n), True, True,
       lambda x: -1 <= x <= 3, lambda x: 0 <= x <= 2, 'Q1(d)')

for x in range(-300, 301):
    check(((7 * x + 4) % 2 == 0) == (x % 2 == 0), 'Q2(a)')
for n in range(2, 13):
    for a in range(-15, 16):
        for b in range(-15, 16):
            if (a - b) % n == 0:
                check((a * a - b * b) % n == 0, 'Q2(b)')
for p in range(1, 60):
    for q in range(1, 60):
        r = Fr(p, q)
        check(0 < r / 2 < r and r / 2 == Fr(p, 2 * q), 'Q2(c)')
check([n for n in range(1, 6) if (2 * n * n + 1) % 3] == [3] and 2 * 9 + 1 == 19, 'Q2(d) as 2n^2 + 1')
check((2 * 3 * 2 + 1) % 3 != 0, 'Q2(d): n = 3 also works for the printed 2n2 + 1')

for n in range(1, 301):
    check(sum(4 * i - 3 for i in range(1, n + 1)) == 2 * n * n - n, 'Q3(a)')
    check(2 * n * n - n + (4 * n + 1) == 2 * (n + 1) ** 2 - (n + 1) == 2 * n * n + 3 * n + 1, 'Q3(a) step')
    check((n ** 3 - n) % 6 == 0, 'Q3(b)')
    check((n + 1) ** 3 - (n + 1) == (n ** 3 - n) + 3 * n * (n + 1) and n * (n + 1) % 2 == 0, 'Q3(b) step')

R = lambda a, b: (2 * a + 3 * b) % 5 == 0
check(is_equiv(R, range(-15, 16)), 'Q4(a) equivalence')
for a, b, c in product(range(-6, 7), repeat=3):
    check(2 * b + 3 * a == 5 * (a + b) - (2 * a + 3 * b), 'Q4(a) symmetric step')
    check(2 * a + 3 * c == (2 * a + 3 * b) + (2 * b + 3 * c) - 5 * b, 'Q4(a) transitive step')
for x in range(-100, 101):
    check(R(x, 3) == (x % 5 == 3), 'Q4(a) class of 3')
check(((4 + 5) % 6, 4 * 5 % 6) == (3, 2), 'Q4(b)i')
check(1 not in {2 * x % 6 for x in range(6)}, 'Q4(b)ii')
check(props({(1, 1)}, {1, 2, 3}) == (False, True, True), 'Q4(c)')

bijective_frac(lambda x: 2 * x / (x - 1), lambda y: y / (y - 2), 1, 2, 'Q5(a)')


def comp_check(sizes):
    """All functions between small sets: g∘f one-to-one => f one-to-one; g∘f onto => g onto."""
    for a, b, c in sizes:
        for f in product(range(b), repeat=a):
            for g in product(range(c), repeat=b):
                h = [g[y] for y in f]
                if len(set(h)) == a:
                    check(len(set(f)) == a, 'Q5(b)')
                if len(set(h)) == c:
                    check(len(set(g)) == c, 'practice Q5(b)')


comp_check([(a, b, c) for a in range(1, 4) for b in range(1, 4) for c in range(1, 4)])
check(len({3 * n for n in range(1, 500)}) == 499, 'Q5(c)')
check(2 ** 3 == 8, 'Q5(d): |P({1,2,3})| = 8, so finite')
group_shift(3, -3, lambda a: -a - 6, 'Q6')

# ---------- 3. the practice version ----------
B = {1, s1, s12}
check(s1 in B and not s12 <= B and {1, s1} <= B, 'practice Q1(a)')
check(not any(imp(p, q) and (p and not q) for p, q in product(TF, repeat=2)), 'practice Q1(b) contradiction')
for n, M, ep in product(range(1, 12), range(1, 12), [Fr(1, k) for k in range(1, 12)]):
    check((not imp(n > M, Fr(1, n) < ep)) == (n > M and Fr(1, n) >= ep), 'practice Q1(c)')
family(lambda n: Fr(-1, n), lambda n: 2 - Fr(1, n), False, False,
       lambda x: -1 < x < 2, lambda x: 0 <= x < 1, 'practice Q1(d)')
for x in range(-300, 301):
    check(((5 * x - 11) % 2 == 0) == (x % 2 == 1), 'practice Q2(a)')
for n in range(2, 8):
    for a, b, c, d in product(range(-5, 6), repeat=4):
        if (a - b) % n == 0 and (c - d) % n == 0:
            check((a * c - b * d) % n == 0 and a * c - b * d == c * (a - b) + b * (c - d), 'practice Q2(b)')
for p in range(1, 40):
    for q in range(1, 40):
        r = -Fr(p, q)
        check(r < r / 2 < 0, 'practice Q2(c)')
check((3 * 3 - 1) % 3 != 0 and 3 % 2 == 1, 'practice Q2(d)')
for n in range(1, 301):
    check(2 * sum(3 * i - 2 for i in range(1, n + 1)) == n * (3 * n - 1), 'practice Q3(a)')
    check(n * (3 * n - 1) + 2 * (3 * n + 1) == (n + 1) * (3 * n + 2), 'practice Q3(a) step')
    check((4 ** n - 1) % 3 == 0 and 4 ** (n + 1) - 1 == 4 * (4 ** n - 1) + 3, 'practice Q3(b)')
R2 = lambda a, b: (3 * a + 5 * b) % 8 == 0
check(is_equiv(R2, range(-16, 17)), 'practice Q4(a)')
for a, b, c in product(range(-6, 7), repeat=3):
    check(3 * b + 5 * a == 8 * (a + b) - (3 * a + 5 * b), 'practice Q4(a) symmetric step')
    check(3 * a + 5 * c == (3 * a + 5 * b) + (3 * b + 5 * c) - 8 * b, 'practice Q4(a) transitive step')
for x in range(-100, 101):
    check(R2(x, 3) == (x % 8 == 3), 'practice Q4(a) class of 3')
check(((5 + 6) % 8, 5 * 6 % 8) == (3, 6) and 1 not in {4 * x % 8 for x in range(8)}, 'practice Q4(b)')
check(props({(1, 1), (2, 2), (3, 3), (1, 2), (2, 1), (2, 3), (3, 2)}, {1, 2, 3}) == (True, True, False), 'practice Q4(c)')
bijective_frac(lambda x: 3 * x / (x - 2), lambda y: 2 * y / (y - 3), 2, 3, 'practice Q5(a)')
check(len({2 * n - 1 for n in range(1, 500)}) == 499, 'practice Q5(c)')
check([x for x in range(-50, 51) if x * x < 10] == [-3, -2, -1, 0, 1, 2, 3], 'practice Q5(d): 7 elements, so finite')
group_shift(-1, 1, lambda a: 2 - a, 'practice Q6')

print('%d checks passed' % N)
