"""Brute-force checks for Chapter 9 (Chartrand, Mathematical Proofs 4e) answers
used in the Math 131 analysis. Run: python3 ch09_checks.py
Every assert documents one answer written in the analysis file.
"""
from itertools import product, combinations

def rel_props(R, A):
    refl = all((x, x) in R for x in A)
    sym = all((y, x) in R for (x, y) in R)
    trans = all((x, w) in R for (x, y) in R for (z, w) in R if y == z)
    return refl, sym, trans

def antisym(R):
    return all(x == y for (x, y) in R if (y, x) in R)

def classes(R, A):
    out = []
    for a in A:
        c = frozenset(x for x in A if (x, a) in R)
        if c not in out:
            out.append(c)
    return out

def all_relations(A):
    pairs = list(product(A, A))
    for mask in range(1 << len(pairs)):
        yield {pairs[i] for i in range(len(pairs)) if mask >> i & 1}

ok = []
def check(name, cond):
    assert cond, name
    ok.append(name)

# ---------------- 9.1 ----------------
R = {("a", "s"), ("a", "t"), ("b", "t")}
check("9.1 dom", {x for x, _ in R} == {"a", "b"})
check("9.1 range", {y for _, y in R} == {"s", "t"})

# 9.3: relations on {0,1}
check("9.3 count=16", sum(1 for _ in all_relations([0, 1])) == 16)

# 9.4: composition
R1 = {("a", 2), ("a", 3), ("b", 1), ("b", 3), ("c", 4)}
R2 = {(1, "b"), (1, "c"), (2, "a"), (2, "b"), (3, "c"), (4, "a"), (4, "c")}
R = {(x, y) for (x, z) in R1 for (z2, y) in R2 if z == z2}
check("9.4", R == {("a", "a"), ("a", "b"), ("a", "c"), ("b", "b"), ("b", "c"), ("c", "a"), ("c", "c")})

# 9.5 inverse
R = {(1, 1), (1, 2), (1, 3), (2, 2), (2, 3), (3, 3)}
check("9.5", {(y, x) for x, y in R} == {(1, 1), (2, 1), (3, 1), (2, 2), (3, 2), (3, 3)})

# 9.7: x+4y odd  <=>  x odd ; inverse: y odd
N = range(1, 30)
R = {(x, y) for x in N for y in N if (x + 4 * y) % 2 == 1}
check("9.7 R = x odd", R == {(x, y) for x in N for y in N if x % 2 == 1})
check("9.7 R^-1 = y odd", {(y, x) for x, y in R} == {(x, y) for x in N for y in N if y % 2 == 1})

# 9.9 (a) counterexample, (b) |R|=10 forces A=B
A, B = {1, 2, 3, 4}, {1, 2, 3, 5}
C = A & B
R = set(product(C, C))
check("9.9a counterexample", len(R) == 9 and R == {(y, x) for x, y in R} and A != B
      and R <= set(product(A, B)))
# any R=R^-1 inside A x B lies in (A∩B)^2, so |R|<=|A∩B|^2 ; 10 > 9 forces |A∩B|=4
check("9.9b bound", all(len(set(product(A & B2, A & B2))) <= 9
                         for B2 in [set(s) | set() for s in combinations(range(1, 9), 4)]
                         if len(A & B2) <= 3))

# 9.10: max |R| on 4-set with R ∩ R^-1 = ∅
A = [1, 2, 3, 4]
best = max(len(R) for R in all_relations(A) if not (R & {(y, x) for x, y in R}))
check("9.10 max=6", best == 6)

# ---------------- 9.2 ----------------
A = "abcd"
R = {("a", "a"), ("a", "b"), ("a", "c"), ("a", "d"), ("b", "b"), ("b", "c"), ("b", "d"),
     ("c", "c"), ("c", "d"), ("d", "d")}
check("9.11 refl,not sym,trans", rel_props(R, A) == (True, False, True))
S = "abc"
check("9.12 not refl,not sym,trans", rel_props({("a", "a"), ("a", "b"), ("a", "c")}, S) == (False, False, True))
check("9.13 not refl,not sym,trans", rel_props({("a", "b")}, S) == (False, False, True))
check("9.14 none", rel_props({("a", "b"), ("b", "c")}, A) == (False, False, False))
Z = range(-12, 13)
R = {(a, b) for a in Z for b in Z if abs(a - b) <= 2}
check("9.15 refl,sym,not trans", rel_props(R, Z) == (True, True, False))
# 9.16: equivalence relations on {a,b,c,d} containing (a,b),(b,c),(c,d)
cnt = 0
for R in all_relations(list(A)):
    if {("a", "b"), ("b", "c"), ("c", "d")} <= R and rel_props(R, A) == (True, True, True):
        cnt += 1
check("9.16 exactly one (A x A)", cnt == 1)
check("9.17 empty", rel_props(set(), A) == (False, True, True))
A4 = [1, 2, 3, 4]
I4 = {(x, x) for x in A4}
ex918 = {
    "a": (I4 | {(1, 2), (2, 1), (2, 3), (3, 2)}, (True, True, False)),
    "b": (I4 | {(1, 2)}, (True, False, True)),
    "c": ({(1, 1), (1, 2), (2, 1), (2, 2)}, (False, True, True)),
    "d": (I4 | {(1, 2), (2, 3)}, (True, False, False)),
    "e": ({(1, 2), (2, 1)}, (False, True, False)),
    "f": ({(1, 2)}, (False, False, True)),
}
for k, (R, want) in ex918.items():
    check("9.18" + k, rel_props(R, A4) == want)
R = {(x, y) for x in Z for y in Z if x * y >= 0}
check("9.19 refl,sym,not trans", rel_props(R, Z) == (True, True, False))
# 9.20 (not in plan): max size with none of the 3 properties on 3-set
best = max(len(R) for R in all_relations([1, 2, 3]) if rel_props(R, [1, 2, 3]) == (False, False, False))
check("9.20 max=7 (e.g. all pairs except (3,2),(3,3))", best == 7)
Np = range(1, 40)
R = {(a, b) for a in Np for b in Np if b % a == 0 or a % b == 0}
check("9.23 refl,sym,not trans", rel_props(R, Np) == (True, True, False))

# ---------------- 9.3 ----------------
A = "abcdefg"
parts = [set("acdg"), set("bf"), set("e")]
R = {(x, y) for P in parts for x in P for y in P}
check("9.24 |R|=21", len(R) == 21 and rel_props(R, A) == (True, True, True))
A = [1, 2, 3, 4, 5, 6]
R = {(1, 1), (1, 5), (2, 2), (2, 3), (2, 6), (3, 2), (3, 3), (3, 6), (4, 4), (5, 1), (5, 5),
     (6, 2), (6, 3), (6, 6)}
check("9.25 classes", set(classes(R, A)) == {frozenset({1, 5}), frozenset({2, 3, 6}), frozenset({4})})
parts = [{1, 4, 5}, {2, 6}, {3}]
R = {(x, y) for P in parts for x in P for y in P}
check("9.26 |R|=14", len(R) == 14)
R = {(a, b) for a in Z for b in Z if a ** 3 == b ** 3}
check("9.27 singletons", all(len(c) == 1 for c in classes(R, Z)))
R = {(a, b) for a in Z for b in Z if (a + b) % 2 == 0}
check("9.28a two classes", rel_props(R, Z) == (True, True, True) and len(classes(R, Z)) == 2)
R = {(a, b) for a in Z for b in Z if (a + b) % 2 == 1}
check("9.28b only symmetric", rel_props(R, Z) == (False, True, False))
# 9.35: no two equivalence relations on {a,b,c}, incomparable, with union = S x S
S = "abc"
eqs = [R for R in all_relations(list(S)) if rel_props(R, S) == (True, True, True)]
full = set(product(S, S))
found = any(not R1 <= R2 and not R2 <= R1 and (R1 | R2) == full for R1 in eqs for R2 in eqs)
check("9.35 false (5 equivalence relations, none work)", len(eqs) == 5 and not found)

# ---------------- 9.4 (known ones) ----------------
R = {(x, y) for x in Z for y in Z if (3 * x - 7 * y) % 2 == 0}
check("9.40 equivalence, classes even/odd", rel_props(R, Z) == (True, True, True)
      and set(classes(R, Z)) == {frozenset(z for z in Z if z % 2 == 0), frozenset(z for z in Z if z % 2)})
R = {(x, y) for x in Z for y in Z if (x + 3 * y) % 2 == 0}
check("slides x+3y even", rel_props(R, Z) == (True, True, True) and len(classes(R, Z)) == 2)
R = {(x, y) for x in Z for y in Z if (11 * x - 5 * y) % 2 == 0}
check("slides 11x-5y even", rel_props(R, Z) == (True, True, True) and len(classes(R, Z)) == 2)
R = {(x, y) for x in Z for y in Z if (2 * x + y) % 3 == 0}
check("slides 2x+y≡0 mod 3 (classes = mod 3)", rel_props(R, Z) == (True, True, True) and len(classes(R, Z)) == 3)

# ---------------- 9.5 ----------------
check("9.44", [(25 - 9) % 8 == 0, (-17 - 9) % 8 == 0, 0 % 4 == 0, (25 + 3) % 11 == 0] == [True, False, True, False])
def eq_classes_mod(pred):
    R = {(a, b) for a in Z for b in Z if pred(a, b)}
    return rel_props(R, Z), classes(R, Z)
p, c = eq_classes_mod(lambda a, b: (3 * a + 5 * b) % 8 == 0)
check("9.45 equivalence, 8 classes (a≡b mod 8)", p == (True, True, True) and len(c) == 8)
p, c = eq_classes_mod(lambda a, b: (a + b) % 3 == 0)
check("9.46 not refl, sym, not trans", p == (False, True, False))
p, c = eq_classes_mod(lambda a, b: (a * a - b * b) % 4 == 0)
check("9.47 two classes even/odd", p == (True, True, True) and len(c) == 2)
p, c = eq_classes_mod(lambda a, b: (a ** 3 - b ** 3) % 4 == 0)
check("9.48 three classes: even, 4k+1, 4k+3", p == (True, True, True)
      and set(c) == {frozenset(z for z in Z if z % 2 == 0), frozenset(z for z in Z if z % 4 == 1),
                     frozenset(z for z in Z if z % 4 == 3)})
p, c = eq_classes_mod(lambda a, b: (5 * a - 2 * b) % 3 == 0)
check("9.49 three classes = mod 3", p == (True, True, True) and len(c) == 3
      and all(len({z % 3 for z in cl}) == 1 for cl in c))
p, c = eq_classes_mod(lambda a, b: (2 * a + 2 * b) % 4 == 0)
check("9.50 two classes even/odd", p == (True, True, True) and len(c) == 2)
p, c = eq_classes_mod(lambda a, b: (2 * a + 3 * b) % 5 == 0)
check("9.51 five classes = mod 5", p == (True, True, True) and len(c) == 5
      and all(len({z % 5 for z in cl}) == 1 for cl in c))
p, c = eq_classes_mod(lambda a, b: (a * a - b * b) % 5 == 0)
check("9.52 three classes: 5k, 5k±1, 5k±2", p == (True, True, True)
      and set(c) == {frozenset(z for z in Z if z % 5 == 0), frozenset(z for z in Z if z % 5 in (1, 4)),
                     frozenset(z for z in Z if z % 5 in (2, 3))})

# ---------------- exams ----------------
R = {(x, y) for x in Z for y in Z if x * x == y * y}
c = classes(R, Z)
check("Final 1443: x²=y² equivalence, [0]={0}, [4]={-4,4}", rel_props(R, Z) == (True, True, True)
      and frozenset({0}) in c and frozenset({-4, 4}) in c)
R = {(a, b) for a in Z for b in Z if (a - b) % 7 == 0}
check("Mid2 1446-2: x-y=qn equivalence (n=7)", rel_props(R, Z) == (True, True, True))
A = [1, 2]
R = set(product(A, A))
check("Mid2 1445-1: AxA equivalence, [1]=A", rel_props(R, A) == (True, True, True) and classes(R, A) == [frozenset(A)])
check("Final 1447: {(1,1)} sym+trans, not refl on {1,2,3}", rel_props({(1, 1)}, [1, 2, 3]) == (False, True, True))
check("Mid2 1446-1: {(1,2),(2,1)} only symmetric on {1,2}", rel_props({(1, 2), (2, 1)}, [1, 2]) == (False, True, False))
check("Mid2 1446-2: {(1,2),(2,1)} not antisymmetric", not antisym({(1, 2), (2, 1)}))
check("Mid2 1446-1: {(1,1),(2,2)} classes are singletons", classes({(1, 1), (2, 2)}, [1, 2]) == [frozenset({1}), frozenset({2})])
# partition induced by {R+, R-} on R*: x R y <=> xy > 0 ; sample on nonzero rationals
Q = [x / 2 for x in range(-10, 11) if x]
R = {(x, y) for x in Q for y in Q if x * y > 0}
check("Final 1445-2: partition {R+,R-} -> xy>0, [1]=R+", rel_props(R, Q) == (True, True, True)
      and frozenset(q for q in Q if q > 0) in classes(R, Q))
# a = k b with k nonzero real: every two nonzero reals related -> one class R*
check("Final 1445-1: a=kb on R* gives one class", all(a / b != 0 for a in Q for b in Q))

# Z_n arithmetic in old finals
m9 = lambda x: x % 9
check("Z9: 3+7=1, 3+3=6, -4=5", (m9(3 + 7), m9(3 + 3), m9(-4)) == (1, 6, 5))
check("Z9: 3*7=3, 3^2=0, 4^-1=7", (m9(3 * 7), m9(3 * 3), next(x for x in range(9) if m9(4 * x) == 1)) == (3, 0, 7))
check("Z9: 2x-4=4 -> x=4 only", [x for x in range(9) if m9(2 * x - 4) == 4] == [4])
m7 = lambda x: x % 7
check("Z7: 3+6=2, -4=3, 3*6=4, 4^-1=2", (m7(3 + 6), m7(-4), m7(3 * 6), next(x for x in range(7) if m7(4 * x) == 1)) == (2, 3, 4, 2))
# Z6 tables from slides
check("Z6: [2][3]=[0], [3]+[5]=[2], [3][5]=[3]", (2 * 3 % 6, (3 + 5) % 6, 3 * 5 % 6) == (0, 2, 3))
# units of Z_n are exactly gcd(a,n)=1
from math import gcd
for n in range(2, 16):
    units = [a for a in range(n) if any(a * x % n == 1 for x in range(n))]
    check(f"units Z{n} = gcd 1", units == [a for a in range(n) if gcd(a, n) == 1])
# zero divisors exist iff n composite
for n in range(2, 16):
    zd = any(a * b % n == 0 for a in range(1, n) for b in range(1, n))
    check(f"zero divisors Z{n} iff composite", zd == any(n % d == 0 for d in range(2, n)))
# number of equivalence relations on a set of size 3 and 4 (Bell numbers 5, 15)
check("Bell(3)=5", len(eqs) == 5)
check("Bell(4)=15", sum(1 for R in all_relations([1, 2, 3, 4]) if rel_props(R, [1, 2, 3, 4]) == (True, True, True)) == 15)

# ---------------- px + qy ≡ 0 (mod n) rule (analysis 9.5) ----------------
# The relation depends only on remainders mod n, so checking it on {0..n-1} decides it on Z.
def rule_holds(n, p, q):
    res = range(n)
    R = {(x, y) for x in res for y in res if (p * x + q * y) % n == 0}
    eq = rel_props(R, res) == (True, True, True)
    return eq == ((p + q) % n == 0) and (not eq or len(classes(R, res)) == n // gcd(p, n))
check("px+qy≡0 (mod n): equivalence iff n|(p+q), then n/gcd(p,n) classes (n=2..9, p,q=-9..9)",
      all(rule_holds(n, p, q) for n in range(2, 10) for p in range(-9, 10) for q in range(-9, 10)))
check("identity: (px+qy)+(py+qx)=(p+q)(x+y) and (px+qy)+(py+qz)-(p+q)y=px+qz",
      all((p*x + q*y) + (p*y + q*x) == (p + q) * (x + y) and (p*x + q*y) + (p*y + q*z) - (p + q) * y == p*x + q*z
          for p, q, x, y, z in product(range(-3, 4), repeat=5)))

# ---------------- practice answers (analysis 3.4) and teaching plan items ----------------
R = {(x, y) for x in Z for y in Z if (x + 3 * y) % 4 == 0}
check("practice: 4|(a+3b) -> 4 classes = mod 4", rel_props(R, Z) == (True, True, True)
      and set(classes(R, Z)) == {frozenset(z for z in Z if z % 4 == r) for r in range(4)})
R = {(x, y) for x in Z for y in Z if (x * x - y * y) % 3 == 0}
check("practice/test: a²≡b² (mod 3) -> {3k}, {3k±1}", rel_props(R, Z) == (True, True, True)
      and set(classes(R, Z)) == {frozenset(z for z in Z if z % 3 == 0), frozenset(z for z in Z if z % 3)})
A = [1, 2, 3]
I3 = {(x, x) for x in A}
check("practice: I∪{(1,2),(2,1),(2,3),(3,2)} on {1,2,3} refl+sym, not trans",
      rel_props(I3 | {(1, 2), (2, 1), (2, 3), (3, 2)}, A) == (True, True, False))
check("test: I∪{(1,2)} on {1,2,3} refl+trans, not sym", rel_props(I3 | {(1, 2)}, A) == (True, False, True))
pts = [x / 4 for x in range(-40, 41)]
def is_partition(pieces):
    return all(sum(1 for f in pieces if f(t)) == 1 for t in pts)
check("practice: (-inf,0),[0,1),[1,2],(2,inf) is a partition of R (sampled)",
      is_partition([lambda t: t < 0, lambda t: 0 <= t < 1, lambda t: 1 <= t <= 2, lambda t: t > 2]))
check("test: (-inf,0),[0,2),[2,5],(5,inf) is a partition of R (sampled)",
      is_partition([lambda t: t < 0, lambda t: 0 <= t < 2, lambda t: 2 <= t <= 5, lambda t: t > 5]))
check("exam traps: (-inf,1],[1,inf) and (-inf,1),(1,inf) are not partitions",
      not is_partition([lambda t: t <= 1, lambda t: t >= 1]) and not is_partition([lambda t: t < 1, lambda t: t > 1]))
inv = lambda a, n: [x for x in range(n) if a * x % n == 1]
check("practice: Z8 [5]+[6]=[3], [5][6]=[6], -[3]=[5], [3]^-1=[3], [3]x=[7] -> x=[5]",
      ((5 + 6) % 8, 5 * 6 % 8, -3 % 8, inv(3, 8), [x for x in range(8) if 3 * x % 8 == 7]) == (3, 6, 5, [3], [5]))
check("test: Z10 [7]+[8]=[5], [7][8]=[6], -[3]=[7], [3]^-1=[7], [3]x+[4]=[1] -> x=[9]",
      ((7 + 8) % 10, 7 * 8 % 10, -3 % 10, inv(3, 10), [x for x in range(10) if (3 * x + 4) % 10 == 1]) == (5, 6, 7, [7], [9]))
check("plan: Z4 units {1,3}, only zero divisor pair 2·2=0",
      [a for a in range(4) if inv(a, 4)] == [1, 3] and [(a, b) for a in range(1, 4) for b in range(1, 4) if a * b % 4 == 0] == [(2, 2)])
R = {(x, y) for x in Z for y in Z if (x + 5 * y) % 2 == 0}
check("test: x+5y even -> equivalence, [0]=evens, [1]=odds", rel_props(R, Z) == (True, True, True)
      and set(classes(R, Z)) == {frozenset(z for z in Z if z % 2 == 0), frozenset(z for z in Z if z % 2)})
A = [1, 2, 3, 4, 5, 6]
P = [{1, 3}, {2}, {4, 5, 6}]
R = {(x, y) for B in P for x in B for y in B}
check("plan: classes {1,3},{2},{4,5,6} -> equivalence with |R|=14", len(R) == 14 and rel_props(R, A) == (True, True, True))
A = list("vwxyz")
R = {(x, y) for B in [set("vwx"), {"y"}, {"z"}] for x in B for y in B}
check("9.36: classes {v,w,x},{y},{z} -> |R|=11, 3 classes", len(R) == 11 and rel_props(R, A) == (True, True, True)
      and len(classes(R, A)) == 3)
G = [x / 2 for x in range(-8, 9)]
R = {(a, b) for a in G for b in G if abs(a - b) <= 1}
check("slides: |a-b|<=1 refl, sym, not trans (sampled reals)", rel_props(R, G) == (True, True, False))

# ---------------- round 4: section 9.4 page (IMG_3812) and the book exercises in the site ----------------
from fractions import Fraction as Fr
import random
rnd = random.Random(131)
ints = lambda k=200: [rnd.randint(-60, 60) for _ in range(k)]

# 9.2: A = {1,2}, B = {{1},{1,2}} ⊆ P(A), x R Y if x ∈ Y
A, B = [1, 2], [frozenset({1}), frozenset({1, 2})]
R = {(x, Y) for x in A for Y in B if x in Y}
check("9.2 example R = {(1,{1}),(1,{1,2}),(2,{1,2})}",
      R == {(1, frozenset({1})), (1, frozenset({1, 2})), (2, frozenset({1, 2}))})
# 9.6: c R^-1 d  <=>  d R c  <=>  d/c ∈ N  <=>  c | d
Np = range(1, 40)
R = {(a, b) for a in Np for b in Np if a % b == 0}
check("9.6 c R^-1 d iff c | d", {(y, x) for x, y in R} == {(c, d) for c in Np for d in Np if d % c == 0})
# 9.10 example of size 6: x < y on {1,2,3,4}
R = {(x, y) for x in A4 for y in A4 if x < y}
check("9.10 example x<y has 6 pairs and R ∩ R^-1 = ∅", len(R) == 6 and not (R & {(y, x) for x, y in R}))
# 9.14 on letters with the site's builder pattern (1->a, 2->b, 3->c)
check("9.14 builder answer {(a,b),(b,c)} has none", rel_props({("a", "b"), ("b", "c")}, "abcd") == (False, False, False))
# 9.29: every equivalence relation on a 4-set: aRb, cRd, aRd => bRc
A = "abcd"
eqs4 = [R for R in all_relations(list(A)) if rel_props(R, A) == (True, True, True)]
check("9.29 holds for all 15 equivalence relations on {a,b,c,d}", len(eqs4) == 15 and all(
    ("b", "c") in R for R in eqs4 if {("a", "b"), ("c", "d"), ("a", "d")} <= R))
# 9.30: H = {2^m}, a R b if a/b ∈ H on Q+ ; [3] = {3·2^m}
def pow2(q):
    q = Fr(q)
    return q > 0 and (q.numerator & (q.numerator - 1) == 0) and (q.denominator & (q.denominator - 1) == 0) \
        and (q.numerator == 1 or q.denominator == 1)
Q = sorted({Fr(n, d) for n in range(1, 25) for d in range(1, 25)})
R = {(a, b) for a in Q for b in Q if pow2(a / b)}
check("9.30 equivalence on a sample of Q+", rel_props(R, Q) == (True, True, True))
check("9.30 [3] = {3·2^m}", {a for a in Q if (a, Fr(3)) in R} == {a for a in Q if pow2(a / 3)}
      and {Fr(3, 4), Fr(3, 2), Fr(3), Fr(6), Fr(12)} <= {a for a in Q if (a, Fr(3)) in R}
      and Fr(9) not in {a for a in Q if (a, Fr(3)) in R})
# 9.32: x = a + b√2 as (a, b); x/y ∈ Q  <=>  x = q·y  <=>  a1·b2 = a2·b1
rel32 = lambda x, y: x[0] * y[1] == y[0] * x[1]
X = [(Fr(a), Fr(b)) for a in range(-3, 4) for b in range(-3, 4) if (a, b) != (0, 0)]
R = {(x, y) for x in X for y in X if rel32(x, y)}
check("9.32 equivalence on a sample", rel_props(R, X) == (True, True, True))
r2 = (Fr(0), Fr(1))
check("9.32 site options: 3√2, −√2/2 in [√2]; 2, 1+√2 not",
      [rel32(x, r2) for x in [(Fr(0), Fr(3)), (Fr(0), Fr(-1, 2)), (Fr(2), Fr(0)), (Fr(1), Fr(1))]] == [True, True, False, False])
n32 = len({(x[0] / x[1]) if x[1] else "inf" for x in X})
check("9.32 one class per ratio a/b (infinitely many on all of A)", len(classes(R, X)) == n32 and n32 > 10)
# 9.33: a − b ∈ 4Z  -> 4 classes
p, c = eq_classes_mod(lambda a, b: (a - b) % 4 == 0)
check("9.33 four classes", p == (True, True, True) and len(c) == 4)
# 9.34: H = 4Z satisfies (a) (b) (c); and the three proofs' steps on samples
H = lambda x: x % 4 == 0
check("9.34 (a)(b)(c) for H = 4Z", H(0) and all(H(-a) for a in range(-40, 41, 4))
      and all(H(a + b) for a in range(-40, 41, 4) for b in range(-40, 41, 4)))
# 9.37: a² + b² even on N -> classes odd / even
Np = range(1, 41)
R = {(a, b) for a in Np for b in Np if (a * a + b * b) % 2 == 0}
check("9.37 equivalence, [1] = odds, [2] = evens", rel_props(R, Np) == (True, True, True)
      and set(classes(R, Np)) == {frozenset(range(1, 41, 2)), frozenset(range(2, 41, 2))})
check("9.37 transitive identity a²+c² = 2k+2l−2b²", all(
    a * a + c * c == (a * a + b * b) + (b * b + c * c) - 2 * b * b for a in ints(20) for b in ints(20) for c in ints(5)))
# 9.38: a | 2b or b | 2a on N: refl, sym, not trans; counterexample 3 R 1, 1 R 5, not 3 R 5
R = {(a, b) for a in Np for b in Np if (2 * b) % a == 0 or (2 * a) % b == 0}
check("9.38 refl, sym, not trans", rel_props(R, Np) == (True, True, False))
check("9.38 counterexample (3,1),(1,5) ∈ R, (3,5) ∉ R", (3, 1) in R and (1, 5) in R and (3, 5) not in R)
# 9.39: 3 | x + 2y
S = [-7, -6, -2, 0, 1, 4, 5, 7]
R = {(x, y) for x in S for y in S if (x + 2 * y) % 3 == 0}
check("9.39b classes {−6,0}, {−2,1,4,7}, {−7,5}", rel_props(R, S) == (True, True, True)
      and set(classes(R, S)) == {frozenset({-6, 0}), frozenset({-2, 1, 4, 7}), frozenset({-7, 5})})
p, c = eq_classes_mod(lambda x, y: (x + 2 * y) % 3 == 0)
check("9.39a equivalence on Z (sample)", p == (True, True, True) and len(c) == 3)
check("9.39 identities y+2x = 3x+3y−(x+2y), x+2z = (x+2y)+(y+2z)−3y", all(
    y + 2 * x == 3 * x + 3 * y - (x + 2 * y) and x + 2 * z == (x + 2 * y) + (y + 2 * z) - 3 * y
    for x in ints(15) for y in ints(15) for z in ints(5)))
# 9.40 identities used in the fill
check("9.40 identities", all(3 * x - 7 * x == 2 * (-2 * x)
                             and 3 * y - 7 * x == (3 * x - 7 * y) - 10 * x + 10 * y
                             and 3 * x - 7 * z == (3 * x - 7 * y) + (3 * y - 7 * z) + 4 * y
                             for x in ints(15) for y in ints(15) for z in ints(5)))
# 9.41: (a) intersection of equivalence relations is an equivalence relation (all pairs on a 4-set)
check("9.41a intersections of the 15 equivalence relations on a 4-set", all(
    rel_props(R1 & R2, A) == (True, True, True) for R1 in eqs4 for R2 in eqs4))
# 9.41: (b) mod 2 ∩ mod 3 = mod 6
p, c = eq_classes_mod(lambda a, b: (a - b) % 2 == 0 and (a - b) % 3 == 0)
check("9.41b six classes = mod 6", p == (True, True, True) and len(c) == 6
      and all(len({z % 6 for z in cl}) == 1 for cl in c))
# 9.42: union of equivalence relations: always refl and sym, can fail trans
A3 = [1, 2, 3]
I3 = {(x, x) for x in A3}
R1, R2 = I3 | {(1, 2), (2, 1)}, I3 | {(2, 3), (3, 2)}
check("9.42 counterexample", rel_props(R1, A3) == rel_props(R2, A3) == (True, True, True)
      and rel_props(R1 | R2, A3) == (True, True, False))
eqs3 = [R for R in all_relations(A3) if rel_props(R, A3) == (True, True, True)]
check("9.42 union always refl+sym; site's wrong options are equivalences",
      all(rel_props(X1 | X2, A3)[:2] == (True, True) for X1 in eqs3 for X2 in eqs3)
      and rel_props(I3 | I3, A3) == (True, True, True) and rel_props(I3 | set(product(A3, A3)), A3) == (True, True, True))
# 9.45, 9.49, 9.50, 9.51, 9.52, 9.33, 9.27 fill identities
check("9.45 identities", all(3 * b + 5 * a == 8 * a + 8 * b - (3 * a + 5 * b)
                             and 3 * a + 5 * c == (3 * a + 5 * b) + (3 * b + 5 * c) - 8 * b
                             for a in ints(15) for b in ints(15) for c in ints(5)))
check("9.49 identities", all(5 * b - 2 * a == 3 * a + 3 * b - (5 * a - 2 * b)
                             and 5 * a - 2 * c == (5 * a - 2 * b) + (5 * b - 2 * c) - 3 * b
                             for a in ints(15) for b in ints(15) for c in ints(5)))
check("9.49 5a − 2b = 3a + 2(a − b), so classes are mod 3", all(5 * a - 2 * b == 3 * a + 2 * (a - b) for a in ints(30) for b in ints(30)))
check("9.50 identity and two classes", all(2 * a + 2 * c == (2 * a + 2 * b) + (2 * b + 2 * c) - 4 * b
                                           for a in ints(15) for b in ints(15) for c in ints(5)))
check("9.51 identities", all(2 * b + 3 * a == 5 * a + 5 * b - (2 * a + 3 * b)
                             and 2 * a + 3 * c == (2 * a + 3 * b) + (2 * b + 3 * c) - 5 * b
                             for a in ints(15) for b in ints(15) for c in ints(5)))
check("9.52 groups 0..9: {0,5} {1,4,6,9} {2,3,7,8}", {frozenset(x for x in range(10) if x * x % 5 == r) for r in (0, 1, 4)}
      == {frozenset({0, 5}), frozenset({1, 4, 6, 9}), frozenset({2, 3, 7, 8})})
check("9.47 groups 0..7: evens / odds", {frozenset(x for x in range(8) if x * x % 4 == r) for r in (0, 1)}
      == {frozenset({0, 2, 4, 6}), frozenset({1, 3, 5, 7})})
check("9.48 groups 0..7: {0,2,4,6} {1,5} {3,7}", {frozenset(x for x in range(8) if x ** 3 % 4 == r) for r in (0, 1, 3)}
      == {frozenset({0, 2, 4, 6}), frozenset({1, 5}), frozenset({3, 7})})
# 9.53: a − b ∈ πZ on R: [0] = [π] ∌ √2 (test on a + kπ grid with exact k)
import math
G = [(base, k) for base in (0.0, math.sqrt(2), 1.0) for k in range(-3, 4)]
val = lambda t: t[0] + t[1] * math.pi
rel53 = lambda s, t: abs(((val(s) - val(t)) / math.pi) - round((val(s) - val(t)) / math.pi)) < 1e-9
R = {(s, t) for s in G for t in G if rel53(s, t)}
check("9.53 equivalence with 3 classes on the grid, [0] = [π], √2 ∉ [0]", rel_props(R, G) == (True, True, True)
      and len(classes(R, G)) == 3 and ((0.0, 0), (0.0, 1)) in R and ((math.sqrt(2), 0), (0.0, 0)) not in R)
# 9.36 site: any split of {v,w,x,y,z} into 3 nonempty classes is valid; sizes 3,1,1 -> 11 pairs, 2,2,1 -> 9
types5 = sorted({tuple(sorted(P, reverse=True)) for P in product(range(1, 4), repeat=3) if sum(P) == 5})
check("9.36 three classes on 5 elements: sizes 3,1,1 (|R| = 11) or 2,2,1 (|R| = 9)",
      types5 == [(2, 2, 1), (3, 1, 1)] and [sum(n * n for n in P) for P in types5] == [9, 11])

print(f"{len(ok)} checks passed")
