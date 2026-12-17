#!/usr/bin/env python3
"""Brute-force and exact checks of the Chapter 10 answers (functions).

Covers the textbook plan exercises 10.1-10.61 (statements in IMG_3832 ... IMG_3838)
and the function questions from past exams. Finite claims are checked over every
function on small sets; formulas are checked exactly with Fraction.
Run: python3 ch10_checks.py
"""
from fractions import Fraction as Fr
from itertools import product, permutations, combinations
import math

N = 0


def check(cond, msg):
    global N
    if not cond:
        raise SystemExit('FAIL: ' + msg)
    N += 1


def funcs(A, B):
    """Every function A -> B as a dict."""
    for imgs in product(B, repeat=len(A)):
        yield dict(zip(A, imgs))


def is_fn(R, A):
    """R is a set of pairs; True if every a in A is first coordinate of exactly one pair."""
    return all(sum(1 for (x, _) in R if x == a) == 1 for a in A) and all(x in A for (x, _) in R)


inj = lambda f: len(set(f.values())) == len(f)
surj = lambda f, B: set(f.values()) == set(B)
img = lambda f, C: {f[x] for x in C}
pre = lambda f, D: {x for x in f if f[x] in D}
comp = lambda g, f: {a: g[f[a]] for a in f}


def subsets(S):
    S = list(S)
    for r in range(len(S) + 1):
        for c in combinations(S, r):
            yield set(c)


# ---------- 10.1 ----------
f = {'a': 'y', 'b': 'z', 'c': 'y', 'd': 'z'}
check(set(f) == {'a', 'b', 'c', 'd'} and set(f.values()) == {'y', 'z'}, '10.1 dom and range')

# ---------- 10.2 ----------
R = {(1, 'a'), (1, 'b'), (2, 'c')}
check(len(R) == 3 and not is_fn(R, [1, 2, 3]), '10.2 example is not a function')

# ---------- 10.3: equivalence relation that is a function is the identity ----------
for n in range(1, 4):
    A = list(range(n))
    pairs = [(x, y) for x in A for y in A]
    for bits in product([0, 1], repeat=len(pairs)):
        R = {p for p, b in zip(pairs, bits) if b}
        refl = all((a, a) in R for a in A)
        sym = all((y, x) in R for (x, y) in R)
        tr = all((x, w) in R for (x, y) in R for (z, w) in R if y == z)
        if refl and sym and tr and is_fn(R, A):
            check(R == {(a, a) for a in A}, '10.3 identity')

# ---------- 10.4 ----------
check(all((Fr(1) == (y + 2) ** 2) for y in (Fr(-1), Fr(-3))), '10.4(b) x = 1 has images -1 and -3')
check(all((0 + y) ** 2 == 4 for y in (2, -2)), '10.4(c) x = 0 has images 2 and -2')

# ---------- 10.6 (spot checks of the ranges) ----------
check(all(1 - Fr(1, x) != 1 for x in range(-50, 51) if x), '10.6(b) 1 is not in the range')
check(all(Fr(x, x - 3) != 1 for x in range(-50, 51) if x != 3), '10.6(e) 1 is not in the range')
check(all(any(Fr(x, x - 3) == y for x in [Fr(3 * y, y - 1)]) for y in [Fr(k, 3) for k in range(-20, 21)] if y != 1), '10.6(e) every y != 1 is hit')

# ---------- 10.7 ----------
isprime = lambda n: n > 1 and all(n % d for d in range(2, int(n ** 0.5) + 1))
A, B = [3, 17, 29, 45], [4, 6, 22, 60]
R = {(a, b) for a in A for b in B if isprime(a + b)}
check(R == {(3, 4), (17, 6), (29, 60), (45, 22)} and is_fn(R, A), '10.7 R is a function')

# ---------- 10.8 ----------
AB = [(a, b) for a in (5, 6) for b in (5, 7, 8)]
R = {(ab, s) for ab in AB for s in range(3, 30, 2) if (ab[0] + ab[1]) % s == 0}
check(is_fn(R, AB), '10.8 R is a function')
check(dict(R) == {(5, 5): 5, (5, 7): 3, (5, 8): 13, (6, 5): 11, (6, 7): 13, (6, 8): 7}, '10.8 images')

# ---------- 10.9 ----------
check(Fr(0) ** 2 + 1 ** 2 == 1 and 0 ** 2 + (-1) ** 2 == 1, '10.9(a) two images at 0')
check(all(3 * a + 5 * Fr(1 - 3 * a, 5) == 1 for a in range(1, 30)), '10.9(c) b = (1 - 3a)/5')
check(abs(0 + 1) == 1 and abs(0 - 1) == 1, '10.9(e) two images at 0')

# ---------- 10.10 ----------
g = lambda r: 4 * r + 1
check({g(n) for n in range(-5, 6)} == {4 * n + 1 for n in range(-5, 6)}, '10.10 g(Z)')
check(all(g(Fr(k, 4)) in range(1, 200) for k in range(0, 100)), '10.10 g^-1(N) = {k/4 : k >= 0}')
check(all(g(Fr(m, 2)) % 2 == 1 for m in range(-40, 41)), '10.10 g^-1(D) = {m/2}')
check(all((g(Fr(k, 8)).denominator != 1) or g(Fr(k, 8)) % 2 == 0 for k in range(-40, 41) if k % 4), '10.10 other quarters miss D')

# ---------- 10.11 (a) and (e) ----------
xs = [Fr(k, 4) for k in range(-40, 41)]
check({x for x in xs if x * x >= 1} == {x for x in xs if x <= -1 or x >= 1}, '10.11(a) f^-1(C)')
check({x for x in xs if 2 * x - x * x >= 1} == {Fr(1)}, '10.11(e) f^-1(C) = {1}')
check({x for x in xs if 2 * x - x * x > 0} == {x for x in xs if 0 < x < 2}, '10.11(e) f^-1(D) = (0, 2)')
check(max(2 * x - x * x for x in xs if x >= 1) == 1, '10.11(e) f(C) has max 1')

# ---------- 10.12 (b, c, d, f) over every function on small sets ----------
A, B = [1, 2, 3], ['p', 'q']
strict_b = strict_c = False
for f in funcs(A, B):
    for C in subsets(A):
        for D in subsets(A):
            lhs, rhs = img(f, C & D), img(f, C) & img(f, D)
            check(lhs <= rhs, '10.12(b)')
            strict_b |= lhs != rhs
            l2, r2 = img(f, C) - img(f, D), img(f, C - D)
            check(l2 <= r2, '10.12(c)')
            strict_c |= l2 != r2
    for E in subsets(B):
        for F in subsets(B):
            check(pre(f, E | F) == pre(f, E) | pre(f, F), '10.12(d)')
            check(pre(f, E - F) == pre(f, E) - pre(f, F), '10.12(f)')
check(strict_b and strict_c, '10.12(b, c) can be strict')
# Mid2 1446 s1: f(A ∩ B) != f(A) ∩ f(B) with a constant function
f = {1: 2, 2: 2}
check(img(f, {1} & {2}) == set() and img(f, {1}) & img(f, {2}) == {2}, 'Mid2 461 counterexample')
# Mid2 452 and 1445: A ⊆ B ⟹ f(A) ⊆ f(B)
for f in funcs([1, 2, 3], ['p', 'q']):
    for C in subsets([1, 2, 3]):
        for D in subsets([1, 2, 3]):
            if C <= D:
                check(img(f, C) <= img(f, D), 'A ⊆ B ⟹ f(A) ⊆ f(B)')

# ---------- 10.14, 10.16: |B^A| = |B|^|A| ----------
for a in range(0, 4):
    for b in range(1, 4):
        check(sum(1 for _ in funcs(list(range(a)), list(range(b)))) == b ** a, '|B^A|')
check(2 ** 3 == 8, '10.16 |A| = 3, |B| = 2')

# ---------- 10.20-10.22 ----------
for (m, c, onto) in ((2, 1, False), (1, -3, True), (5, 2, False)):
    vals = [m * n + c for n in range(-200, 201)]
    check(len(set(vals)) == len(vals), f'{m}n+{c} one-to-one')
    hit = all(any(m * n + c == y for n in range(-200, 201)) for y in range(-20, 21))
    check(hit == onto, f'{m}n+{c} onto is {onto}')

# ---------- 10.23 ----------
for n in range(1, 5):
    f = {a: frozenset([a]) for a in range(n)}
    check(inj(f), '10.23 a -> {a}')

# ---------- 10.24 ----------
q = lambda x: x * x + 4 * x + 9
check(q(0) == q(-4) == 9, '10.24 not one-to-one')
check(min(q(Fr(k, 8)) for k in range(-200, 200)) == 5, '10.24 minimum value 5, so 0 is not hit')

# ---------- 10.25: x^3 - x is onto and not one-to-one ----------
c3 = lambda x: x ** 3 - x
check(c3(0) == c3(1) == 0, '10.25 x^3 - x not one-to-one')

# ---------- 10.26 ----------
Nn = range(1, 60)
check(len({n + 1 for n in Nn}) == len(Nn) and 1 not in {n + 1 for n in Nn}, '10.26(b) n + 1')
h = lambda n: (n + 1) // 2
check(h(1) == h(2) and set(range(1, 30)) <= {h(n) for n in Nn}, '10.26(c) ceil(n/2)')

# ---------- 10.27 (not in the plan) ----------
R = {(a, b) for a in (2, 3, 4, 5) for b in (6, 8, 10) if b % a == 0 and isprime(b // a + 1)}
check(is_fn(R, [2, 3, 4, 5]) and dict(R) == {2: 8, 3: 6, 4: 8, 5: 10}, '10.27')

# ---------- 10.28: not even a function ----------
R = {(a, b) for a in (2, 4, 6) for b in (1, 3, 4, 7, 9) if (a * b + 1) % 5 == 0}
check(R == {(2, 7), (4, 1), (6, 4), (6, 9)} and not is_fn(R, [2, 4, 6]), '10.28 6 has two images')

# ---------- 10.29 ----------
for f in funcs([1, 2, 3], ['p', 'q', 'r']):
    if inj(f):
        for C in subsets([1, 2, 3]):
            for D in subsets([1, 2, 3]):
                check(img(f, C & D) == img(f, C) & img(f, D), '10.29')

# ---------- 10.30, 10.50: linear inverses ----------
for r in [Fr(k, 3) for k in range(-30, 31)]:
    check(7 * ((r + 2) / 7) - 2 == r, '10.30 x = (r + 2)/7')
    check(4 * ((r + 3) / 4) - 3 == r and (4 * r - 3 + 3) / 4 == r, '10.50 f^-1(x) = (x + 3)/4')

# ---------- 10.31 and Result 10.10 ----------
f5 = lambda a: (2 * a + 3) % 5
check(all(f5(a) == f5(a + 5 * k) for a in range(-10, 10) for k in range(-3, 4)), '10.31(a) well-defined')
check(sorted(f5(a) for a in range(5)) == [0, 1, 2, 3, 4] and [f5(a) for a in range(5)] == [3, 0, 2, 4, 1], '10.31(b) bijective')
f4 = lambda x: (3 * x + 1) % 4
check([f4(x) for x in range(4)] == [1, 0, 3, 2], 'Result 10.10')
# a non-example: [a] -> [a/2] style rule that is not well-defined, f([a]) = [a] from Z4 to Z3
check((0 % 3) != (4 % 3), 'Z4 -> Z3, [a] -> [a] is not well-defined: [0] = [4] but [0] != [1]')

# ---------- 10.32, 10.51, 10.55 and Example 12/15 (rational functions) ----------
def rational_bij(fx, inv, bad_x, bad_y, name):
    for k in range(-60, 61):
        r = Fr(k, 7)
        if r == bad_y:
            continue
        x = inv(r)
        check(x != bad_x and fx(x) == r, name + ' onto with x = inverse(r)')
    xs = [Fr(k, 5) for k in range(-40, 41) if Fr(k, 5) != bad_x]
    ys = [fx(x) for x in xs]
    check(len(set(ys)) == len(ys) and bad_y not in ys, name + ' one-to-one and misses the excluded value')


rational_bij(lambda x: (5 * x + 1) / (x - 2), lambda r: (2 * r + 1) / (r - 5), 2, 5, '10.32')
rational_bij(lambda x: 5 * x / (x - 3), lambda r: 3 * r / (r - 5), 3, 5, '10.51')
rational_bij(lambda x: x / (x - 1), lambda r: r / (r - 1), 1, 1, '10.55')
rational_bij(lambda x: 3 * x / (x - 2), lambda r: 2 * r / (r - 3), 2, 3, 'Example 12/15')
ff = lambda x: x / (x - 1)
check(all(ff(ff(Fr(k, 3))) == Fr(k, 3) for k in range(-30, 31) if k != 3), '10.55 f ∘ f = i, so f^-1 = f and f ∘ f ∘ f = f')

# ---------- 10.33 ----------
pts = [Fr(k, 20) for k in range(21)]
check(sorted(1 - x for x in pts) == pts and sorted(x * x for x in pts)[0] == 0 and sorted(x * x for x in pts)[-1] == 1, '10.33 1 - x and x^2 on [0, 1]')

# ---------- 10.37, 10.38, 10.39 ----------
f = {1: 'b', 2: 'c', 3: 'c', 4: 'a'}
g = {'a': 'x', 'b': 'y', 'c': 'x'}
check(comp(g, f) == {1: 'y', 2: 'x', 3: 'x', 4: 'x'}, '10.37 g ∘ f')
F = lambda x: 3 * x * x + 1
Gf = lambda x: 5 * x - 3
check(Gf(F(1)) == 17 and F(Gf(1)) == 13, '10.38')
check(all((7 * (3 * a)) % 10 == a % 10 and (3 * (7 * a)) % 10 == a % 10 for a in range(10)), '10.39 both compositions are the identity')

# ---------- 10.41, 10.42, 10.43, 10.56, 10.58, 10.59, Mid2 462 (d): brute force ----------
for n in range(1, 4):
    A = list(range(n))
    for f in funcs(A, A):
        if comp(f, f) == {a: a for a in A}:
            check(inj(f) and surj(f, A), '10.41 f ∘ f = i ⟹ bijective')

found = {'b': False, 'c': False, 'd': False, 'e': False, '43b': False, '56': False}
sets = [[0], [0, 1], [0, 1, 2]]
for A in sets:
    for B in sets:
        for C in sets:
            for f in funcs(A, B):
                for g in funcs(B, C):
                    gf = comp(g, f)
                    if inj(f) and surj(f, B) and inj(g) and surj(g, C):
                        check(inj(gf) and surj(gf, C), '10.42(a)')
                    if surj(g, C) and not surj(gf, C):
                        found['b'] = True
                    if inj(g) and not inj(gf):
                        found['c'] = True
                    if not surj(f, B) and surj(gf, C):
                        found['d'] = True
                    if not inj(f) and inj(gf):
                        found['e'] = True
                    if inj(gf):
                        check(inj(f), '10.43(a) g ∘ f one-to-one ⟹ f one-to-one')
                        if not inj(g):
                            found['43b'] = True
                    if surj(gf, C):
                        check(surj(g, C), 'g ∘ f onto ⟹ g onto')
                    if inj(f) and surj(f, B) and inj(gf) and surj(gf, C):
                        check(inj(g) and surj(g, C), 'Mid2 462: f and g ∘ f bijective ⟹ g bijective')
                    for h in funcs(B, C):
                        if comp(g, f) == comp(h, f) and g != h:
                            if inj(f):
                                found['56'] = True
                            check(not surj(f, B), '10.59: f onto and g ∘ f = h ∘ f ⟹ g = h')
check(found['b'] and found['c'] and found['d'], '10.42(b, c) false, (d) true')
check(not found['e'], '10.42(e) false: no such functions')
check(found['43b'] and found['56'], '10.43(b) and 10.56(b) counterexamples exist')
for A in sets:
    for B in sets:
        for f in funcs(A, B):
            for g in funcs(B, A):
                if comp(f, g) == {b: b for b in B} and surj(g, A):
                    check(comp(g, f) == {a: a for a in A}, '10.58')

# ---------- 10.45, 10.46 ----------
gf45 = lambda a, b: (2 * a + b, a + b)
check(gf45(18, 11) == (47, 29), '10.45(a)')
pts = {gf45(a, b) for a in range(-20, 21, 2) for b in range(-21, 22, 2)}
check(len(pts) == 21 * 22, '10.45(b) one-to-one on a sample')
check(all(gf45(p - q, 2 * q - p) == (p, q) and (p - q) % 2 == 0 and (2 * q - p) % 2 == 1 for p in range(-9, 10, 2) for q in range(-9, 10, 2)), '10.45(c) onto')
f46 = lambda a, b: (3 * a - b, a + b)
g46 = lambda c, d: (c - d, 2 * c + d)
check(g46(*f46(3, 8)) == (-10, 13), '10.46(a)')
check(all(g46(*f46(a, b)) == (2 * a - 2 * b, 7 * a - b) for a in range(-9, 10, 2) for b in range(-8, 9, 2)), '10.46 formula')
check(all(g46(*f46(a, b)) != (0, 1) for a in range(-99, 100, 2) for b in range(-98, 99, 2)), '10.46(c) (0, 1) is not hit')

# ---------- 10.47(b) ----------
check((lambda x: 1)(1 + 1) != (lambda x: 1)(1) + (lambda x: 1)(1), '10.47(b) f = 1 is a counterexample')

# ---------- 10.48 ----------
for k in range(1, 20):
    x = k / 20
    y = 2 * x - 1
    lhs = (4 * x - 1) / (2 * math.sqrt(x - x * x))
    check(abs(lhs - (2 * y + 1) / math.sqrt(1 - y * y)) < 1e-9, '10.48 g(y) = (2y + 1)/sqrt(1 - y^2)')

# ---------- 10.49, 10.53 ----------
f = {'a': 'a', 'b': 'a', 'c': 'b'}
check(not is_fn({(v, k) for k, v in f.items()}, ['a', 'b', 'c']), '10.49 inverse relation is not a function')
check(sum(1 for f in funcs([1, 2, 3], 'xyz') if inj(f) and surj(f, 'xyz')) == 6, '10.53 six bijections')

# ---------- 10.52, 10.54 ----------
for x in [Fr(k, 3) for k in range(-30, 31)]:
    finv = (x - 1) / 2
    gfi = 3 * finv - 5
    check(gfi == (3 * x - 13) / 2, '10.52 g ∘ f^-1 = (3x - 13)/2')
    check((3 * ((2 * x + 13) / 3) - 13) / 2 == x, '10.52 inverse is (2x + 13)/3')
    fx, gx = 2 * x + 3, -3 * x + 5
    check(-3 * fx + 5 == -6 * x - 4, '10.54(c)')
    check((-x - 4) / 6 == ((5 - x) / 3 - 3) / 2, '10.54(e) f^-1 ∘ g^-1')
    check(-6 * ((-x - 4) / 6) - 4 == x, '10.54(e) (g ∘ f)^-1')

# ---------- 10.57 ----------
f57 = lambda x: 1 / (x - 1) if x < 1 else math.sqrt(x - 1)
inv57 = lambda y: 1 + 1 / y if y < 0 else y * y + 1
for k in range(-40, 41):
    y = k / 7
    if y == 0 and k != 0:
        continue
    check(abs(f57(inv57(y)) - y) < 1e-9, '10.57 inverse')

# ---------- 10.60, 10.61: permutations ----------
def pc(a, b):   # (a ∘ b)(i) = a(b(i)); permutations as tuples of images of 1..n
    return tuple(a[b[i] - 1] for i in range(len(a)))


def pinv(a):
    r = [0] * len(a)
    for i, v in enumerate(a):
        r[v - 1] = i + 1
    return tuple(r)


al, be = (2, 3, 4, 5, 1), (3, 5, 2, 4, 1)
check(pc(al, be) == (4, 1, 3, 5, 2) and pinv(be) == (5, 3, 1, 4, 2), '10.60')
al, be = (2, 6, 4, 1, 5, 3), (5, 3, 6, 2, 1, 4)
check(pinv(al) == (4, 1, 6, 3, 5, 2) and pinv(be) == (5, 4, 2, 6, 1, 3), '10.61(a)')
check(pc(al, be) == (5, 4, 3, 6, 2, 1) and pc(be, al) == (3, 4, 2, 5, 1, 6), '10.61(b)')
a2, a5 = (1, 3, 2), (2, 3, 1)
check(pc(a2, a5) == (3, 2, 1) and pinv(a5) == (3, 1, 2), 'slides: α2 ∘ α5 = α3 and α5^-1 = α6')
check(len(set(permutations(range(4)))) == math.factorial(4), 'n! permutations')

# ---------- past exam items ----------
f = lambda x: 2 * x
check({f(1), f(2)} == {2, 4} and Fr(0, 2) == 0, 'Final 1447 Q3(iii)')
fl = lambda x: 1 - 2 * x
check(fl(1) == -1 and fl(4) == -7, 'Final 1443 Q4(b): f((1, 4]) = [-7, -1)')
check(fl(Fr(-2)) == 5 and fl(Fr(-1, 2)) == 2, 'Final 1443 Q4(b): f^-1([2, 5]) = [-2, -1/2]')
check(all(2 * a + 7 != 2 * b + 7 for a in range(-20, 20) for b in range(-20, 20) if a != b), 'Final 1443 Q4(a)')
check(all((y - 1) + 1 == y for y in range(-20, 21)), 'Mid2 1446 s1 (d): x + 1 is onto')
# |f(A)| = |A| for one-to-one f, |f^-1(B)| = |A| (fill-in items)
for f in funcs([1, 2], ['p', 'q', 'r']):
    if inj(f):
        check(len(img(f, [1, 2])) == 2, '|f(A)| = |A|')
    check(pre(f, {'p', 'q', 'r'}) == {1, 2}, 'f^-1(B) = A')

# ---------- site: lesson 6 items that are not textbook exercises ----------
R = {(1, 2), (2, 2), (3, 1)}
Rinv = {(b, a) for (a, b) in R}
check(Rinv == {(2, 1), (2, 2), (1, 3)} and not is_fn(Rinv, [1, 2, 3]), 'lesson 6 c1: inverse relation is not a function')
for k in range(-30, 31):
    x = Fr(k, 4)
    check((2 * ((3 * x + 1) / 2) - 1) / 3 == x and (3 * ((2 * x - 1) / 3) + 1) / 2 == x, 'lesson 6 c3: (2x - 1)/3 has inverse (3x + 1)/2')
    check(x / 3 - 2 == (x - 6) / 3 and 3 * ((x / 3 - 2) + 2) == x, 'lesson 6 c4: (g ∘ f)^-1 = x/3 - 2')
    check(k == 0 or (x - 2) / 3 != x / 3 - 2, 'lesson 6 c4: (x - 2)/3 is the wrong order')
    if x != -2:
        fx = (x - 3) / (x + 2)
        check(fx != 1 and (2 * fx + 3) / (1 - fx) == x, 'lesson 6 t2: (x - 3)/(x + 2) has inverse (2x + 3)/(1 - x)')
    check((5 * x + 2 - 2) / 5 == x, 'lesson 6 t3: 5x + 2 has inverse (x - 2)/5')
check(Fr(12 - 2, 5) == 2 and Fr(-3 - 2, 5) == -1, 'lesson 6 t3: f^-1(12) = 2, f^-1(-3) = -1')
check(pc((2, 4, 1, 3), (2, 1, 4, 3)) == (4, 2, 3, 1) and pc((2, 1, 4, 3), (2, 4, 1, 3)) == (1, 3, 2, 4), 'lesson 6 c5: α ∘ β and β ∘ α')
check(pinv((4, 1, 3, 2)) == (2, 4, 3, 1), 'lesson 6 t4: inverse permutation')
check(pc((2, 3, 1), (3, 2, 1)) == (1, 3, 2) and pc((3, 2, 1), (2, 3, 1)) == (2, 1, 3), 'Final 1446 s2: S3 is not abelian')
for k in range(-20, 21):
    x = Fr(k, 3)
    check(2 * (-3 * x + 5) + 3 == -6 * x + 13, '10.54 distractor -6x + 13 is f ∘ g')
f56, g56, h56 = {1: 1}, {1: 1, 2: 2}, {1: 1, 2: 1}
check(inj(f56) and comp(g56, f56) == comp(h56, f56) and g56 != h56, '10.56 counterexample with f one-to-one')
# the ≈ item: identity, inverse and composition of bijections are bijections (small sets)
for n in range(1, 4):
    A = list(range(n))
    bij = [f for f in funcs(A, A) if inj(f) and surj(f, A)]
    for f in bij:
        fi = {v: k for k, v in f.items()}
        check(inj(fi) and surj(fi, A) and comp(fi, f) == {a: a for a in A}, 'f^-1 of a bijection is a bijection, f^-1 ∘ f = i')
        for g in bij:
            gfi = {v: k for k, v in comp(g, f).items()}
            check(gfi == comp({v: k for k, v in f.items()}, {v: k for k, v in g.items()}), '(g ∘ f)^-1 = f^-1 ∘ g^-1')
# Mid2 1446 s2 (d): f and f ∘ g bijective ⟹ g bijective
for A in ([0], [0, 1], [0, 1, 2]):
    for B in ([0], [0, 1], [0, 1, 2]):
        for C in ([0], [0, 1], [0, 1, 2]):
            for g in funcs(A, B):
                for f in funcs(B, C):
                    if inj(f) and surj(f, C) and inj(comp(f, g)) and surj(comp(f, g), C):
                        check(inj(g) and surj(g, B), 'Mid2 1446 s2 (d)')

# ---------- site: Chapter 10 mock test (16 marks) ----------
f5 = lambda x: 5 * x - 3
for k in range(-30, 31):
    y = Fr(k, 3)
    check(f5((y + 3) / 5) == y, 'test t2: 5x - 3 onto with x = (y + 3)/5')
check({f5(0), f5(1)} == {-3, 2} and f5(2) == 7, 'test t3: f({0, 1}) = {-3, 2}, f^-1(7) = 2')
check({Fr(3, 5), Fr(4, 5)} == {x for x in (Fr(3, 5), Fr(4, 5)) if f5(x) in (0, 1)}, 'test t3 distractor: f^-1({0, 1}) = {3/5, 4/5}')
rational_bij(lambda x: 2 * x / (x - 1), lambda r: r / (r - 2), 1, 2, 'test t4')
check(Fr(4, 4 - 2) == 2 and Fr(3, 3 - 2) == 3 and 2 * 2 / (2 - 1) == 4 and Fr(2 * 3, 3 - 1) == 3, 'test t4: f^-1(4) = 2, f^-1(3) = 3')
vals = {3 * n + 1 for n in range(-50, 51)}
check(len(vals) == 101 and 0 not in vals and all(v % 3 == 1 for v in vals), 'test t5: 3n + 1 one-to-one, 0 has no preimage')
ft6, gt6 = {1: 'b', 2: 'a', 3: 'b'}, {'a': 'y', 'b': 'x', 'c': 'x'}
gf6 = comp(gt6, ft6)
check(gf6 == {1: 'x', 2: 'y', 3: 'x'} and surj(gf6, 'xy') and not inj(gf6), 'test t6: g ∘ f onto, not one-to-one')
found7 = False
for A in ([0], [0, 1], [0, 1, 2]):
    for B in ([0], [0, 1], [0, 1, 2]):
        for C in ([0], [0, 1], [0, 1, 2]):
            for f in funcs(A, B):
                for g in funcs(B, C):
                    if inj(comp(g, f)):
                        if surj(f, B):
                            check(inj(g), 'test t7: g ∘ f one-to-one and f onto ⟹ g one-to-one')
                        elif not inj(g):
                            found7 = True
check(found7, 'test t7: without f onto the claim fails')
for f in funcs([0, 1, 2], ['p', 'q', 'r']):
    for E in subsets('pqr'):
        for F in subsets('pqr'):
            check(pre(f, E & F) == pre(f, E) & pre(f, F), 'test t8: f^-1(E ∩ F) = f^-1(E) ∩ f^-1(F)')

print(f'{N} checks passed')
