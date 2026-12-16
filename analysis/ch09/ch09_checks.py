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

print(f"{len(ok)} checks passed")
