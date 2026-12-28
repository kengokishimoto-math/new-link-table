# Reading and citing version 2.0.0

Kengo Kishimoto, *A New Table of Prime Non-Split Links and Their Geometric Classification*, [arXiv:2612.16549v1](https://arxiv.org/abs/2612.16549v1). Cite the [project](https://github.com/kengokishimoto-math/new-link-table), edition, volume and section. For a calculation also give the evidence key, command, input digests and software versions.

The [reading index](Reading.csv) identifies the printed body page and the PDF page. In the release archive, resolve all program and input paths in [Locations](Locations.csv), [EvidenceFiles](EvidenceFiles.csv) and [Commands](Commands.csv) from the directory v2 containing VERIFY.py. Locations lists definitions. Commands records reference outputs. The evidence sheets distinguish the first check from the additional conditions.

| Record | Origin and use |
|---|---|
| [5c2.txt](records/5c2.txt) | Project move example, L39, Part II Figure 4.1 |
| [Darts.csv](records/Darts.csv) | Part IV Chapter 1, two maps on 68 darts, case B |
| [coverage.csv](records/coverage.csv) | Part IV Chapter 4, checks for the 906 non-hyperbolic representatives |
| [Maps20.json](records/Maps20.json) | Part IV Chapter 4, two systems of model witnesses |
| [Parameters.csv](records/Parameters.csv) | Part IV Chapter 4, 41 parameter types with 377 occurrences |

For the historical table credit Jim Hoste and Morwen Thistlethwaite. See also the [Knot Atlas](https://katlas.org/wiki/The_Thistlethwaite_Link_Table). For generation credit [plantri 5.8](https://users.cecs.anu.edu.au/~bdm/plantri/) by Gunnar Brinkmann, Brendan McKay and Heidi Van den Camp. For the external check see [snappy-manifolds 1.4](https://pypi.org/project/snappy-manifolds/1.4/) and Part V §6.2. For other dependencies, source conventions, licenses and exclusions see v2/NOTICES.md in the release. The project terms cover eligible original work only.

## Part I tables

The two complete editable tables in v2/PartI are offered under GPL v2 or later upon authorized release. Retain COPYING and the corresponding file notice, LinkTable.csv.license or HT_Correspondence.csv.license. The separate CC BY 4.0 offer covers eligible original contributions and adds no conditions to GPL use. See v2/PartI/LICENSE-SCOPE.md and v2/PartI/THIRD_PARTY_NOTICES.md in the release.

The correspondence records the project's assignments to 120,574 historical names. The representatives include independently enumerated diagrams and diagrams based on historical inputs. On 2026-12-28 the project reproduced its earlier six-column working table with [snappy-manifolds 1.4](https://pypi.org/project/snappy-manifolds/1.4/) and [Spherogram 2.4.1](https://pypi.org/project/spherogram/2.4.1/). The original database package version is unknown. Both Part I CSVs preserve the PUB387 bytes.

## Evidence files and diagram traces

The release includes 40 further evidence files under GPL v2 or later. See v2/Reuse/README.md for the individual notices and v2/Reuse/COPYING for the terms. The separate CC BY 4.0 grant covers the coordinates in v2/D6/reader/data/trace.json and the line drawings they reproduce. It excludes the rest of the article, including captions, layout, tables and other illustrations.

The source for the 1,410 two-component L12n names and cusp counts was a SnapPy 3.3.2 selection on 2026-09-03. The project reproduced the file from the Chapter 3 DT extract. The database version used in September is unknown. The 2026-12-24 HT replay used snappy-manifolds 1.4. Its direct comparisons and route ledger have distinct fields. The lookup index joins these results to Part I row numbers.

Kengo Kishimoto drew the diagrams traced in Chapter 6. See v2/Reuse/D6/reader/data/trace.json.license for credit and reuse. The five orthogonal drawings in HT/figs.json were generated separately from the recorded path for L11n437.

## Historical DT records inside the reader

The separate database and wheel are excluded. The reader includes the editable DT extract v2/D3/HT12/DT.json, with all 4,276 signed component arrays for L12 names from HT_links. The entire extract carries the upstream GPLv2+ terms. See v2/D3/HT12/COPYING and v2/NOTICES.md in the release. This notice does not assign a license to other historical records.

[SnapPy’s HTLinkExteriors](https://snappy.computop.org/censuses.html) supplied the original STAGE44 input on 2026-11-12 with SnapPy 3.3.2. The database package version at that time was not recorded. On 2026-12-28 the project regenerated the arrays from [snappy-manifolds 1.4](https://pypi.org/project/snappy-manifolds/1.4/). See the [upstream database sources](https://github.com/3-manifolds/snappy_manifolds) and v2/D6/reader/tables/Inputs.csv.

## Scope of the external comparison

All names, component counts and signed arrays agree with STAGE44. The counts for two through six components are 2,818, 1,099, 308, 47 and 4. The comparison excludes flip bits and numerical volumes.

For the historical checks, D3/receipt.py restores STAGE44.csv from D3/12C2/C35/SOURCE/STAGE44.csv.in and R33_PRIMARY.jsonl from D3/LE11/R33_PRIMARY.jsonl.in in memory. R33 uses 4,273 of the same arrays, omitting L12n1854, L12n1859 and L12n1860. It also includes 1,426 PD records. D3/c35.py verifies both original byte sequences against the saved digests. The 1,410 comparisons there use a selection. The DT extract is counted once.

## Historical PD records inside the reader

Of the 1,426 R33 PD records, 1,424 are supplied in v2/D3/HTPD/PD.json under GPLv2 or later. See v2/D3/HTPD/COPYING and v2/NOTICES.md. On 2026-12-28 the project regenerated these one-based arrays with [Spherogram 2.4.1](https://pypi.org/project/spherogram/2.4.1/) and [snappy-manifolds 1.4](https://pypi.org/project/snappy-manifolds/1.4/). The original S0 and S33R logs identify Spherogram 2.4.1 and SnapPy 3.3.2. The original database package version was not recorded.

- Direct conversion covers 417 HT link names through ten crossings and 1,006 at eleven crossings. L11n437 is an alias of L11n432 in this table.
- For UL12-2-01, smooth the second crossing in the PD of K13n465 as specified in PD.json. Smoothing the third crossing instead gives the same array after renumbering.
- The two PDs retained in the R33 template come from independent enumeration. UL11-3-01 is J06, shadow 102 with mask 121. UL-12-3-01 is Class236, source key 404:3263:508:508.

## Selected checks in the source

Start with the 24 decisions in [Evidence.csv](Evidence.csv). For each, read the inputs, comparison and limit together. The [offline index](index.html) groups identical copies of a function when their source file, section and explanation agree. [Steps.csv](Steps.csv) keeps the individual paths and entry points. A route names the enclosing check. Some helpers run only for a particular input or branch.

### From keys to decisions

| Check | Follow | Condition |
|---|---|---|
| 2 A | `examples.case_a` and `affine.hom_count` | Each of the 36 multiplier pairs contributes 7 to the power of the translation nullity. The two histograms give 924 and 1,848. |
| 5 standard | `standard.published` and `VERIFY69` | The eight stages on 886 JSJ representatives leave no pair. The archive check separately reads the full-table result. |
| 5 rebuild | `filters.rebuild` and `rebuild.replay` | Recompute the first three keys from the PDs and compare the cache byte for byte. The later tests refine only surviving blocks. Require no skips and match every final block by name. |
| 5 pairs | `lookup.pairs` | A block of size b contributes b(b−1)/2 pairs. Match both PDs and their index rows where present. Of 9,710 pairs, 9,659 differ in prefix and 50 more in decoration. |
| 4 hyper and 2 C | `saved.screen`, `residual.residuals` and `examples.case_c` | Pair 1,683 in block 1,102 uses an essential torus for 2L13nj_29 and the stored verified route for 2L14nh_383. The distinction uses both geometric conclusions. |
| 6 ledger | `ledger.counts` and `compare.marked_records` | Take the complement of the full HT image first. Bind the three missing names and their partners to six complete index entries. An equal prefix alone cannot identify a link. |

### Which geometric check to run

| Operation | Evidence | Limit |
|---|---|---|
| 4 select | Nine examples from the checked index | No geometry solver runs. |
| 4 hyper | PD bindings, stored signatures, route counts and seven local masks | The seven masks depend on the supplied enclosures. |
| proofs | 364 saved masks and the exact opacity case | A successful replay supplies no native signature. The two standard cases in stage 205 have no saved proof step. |
| certify | Compare the entire marked string under the selected route | A timeout, nonzero exit or diagnostic on stderr gives HOLD. A valid different string gives MISMATCH. Numerical agreement and resumed matches never count as fresh verified results. |

For the three ordinary API families inspect `D4/worker.py` in `api_settings` and `compute_api`. All use of_link, ignore_orientation and verified set to true. Retry and alternative settings are listed in the Chapter 4 reader guide. For exceptions compare the stage in the plan with the worker report. Both 197 and 199 use GAUSSIAN. Keep that distinction when resuming a run. Use a fresh output directory for a changed edition.

The sections below explain checks where a choice affects acceptance. Keep each kit's own parser, data and conventions. See [kit 197](#five-saved-masks-in-kit-197), [kit 199](#gaussian-masks-in-kit-199), [kit 201](#two-routes-in-kit-201), [kit 203](#saved-masks-in-kit-203), [the exact opacity case](#saved-gluing-and-face-proofs) and [the local masks](#from-an-exact-face-to-the-two-mask-slots).

For the two reflection cases in kit 197 use the following selection from `v2` in the environment of Part V §4.2.

~~~sh
unset PYTHONPATH PYTHONOPTIMIZE
w=$(mktemp -d)
export TMPDIR="$w" TEMP="$w" TMP="$w"
python3 -B -s VERIFY.py proofs --name 2L14nh_27715 --name 2L14nh_30940 --output "$w/proofs"
~~~

Expect two MATH_ONLY_PASS records and zero native signatures. Kit 199 imports the audit module but its fixed cases all use the Gaussian branch. Use the chapter entry points. Some proof scripts write reports on import.

### Two routes in kit 201

From `v2/`, with SymPy installed, run both routes in a new directory.

```sh
w=$(mktemp -d)
python3 -B -s VERIFY.py proofs --name 2L13ah_2644 --name 3L14ah_7145 --output "$w/two"
```

Read `MATH_COMMAND.json` in each case directory. Stage 201 calls
`D4/engine/PUB201_KIT/PROOF/ADAPTER201.py` with bytecode writing disabled.
Match the name, PD digest and adapter in the route table, plan and
`BINDINGS.json`. The adapter checks the proof inventory, proposal digest,
component and tetrahedron counts, saved report and shape digests, and one
shape box per tetrahedron with positive imaginary lower bound.

**Thirty Gaussian cases.** In `CASES/2L13ah_2644`, compare `RELATION.json`
with the exact part of `LOCAL_REPORT.json`. The call to `verify_one` checks
the relation witnesses and local uniqueness and verifies the two exact
cancellations. In the first, term 4 vanishes and terms 0 and 2 cancel,
as do 1 and 3. Both squared scale ratios are 1/2. For each of the four
boxes, check containment within the coordinate radius 1/1,000,000 and
overlap with its assigned centre. Substitute i, i, 1+i and (1+i)/2 in
block order. Keep that order even for a block such as [21,24,22,23]
in `2L13ah_3112`. Eleven of the thirty blocks are out of numerical order.
Compare the one recomputed tilt table with the saved interval rows.
Only the separate comparison with saved native labels uses unordered
pairs of corners. This comparison makes no native call.

**One LOCAL18 case.** For `3L14ah_7145`, the adapter checks the proposal against `SPECIAL/PROTO.tri`, copies the sixteen files and runs [the child](#inside-the-local18-child). The child regenerates reports 108 and 109. The parent checks its exit, stderr and final line, then compares the two face keys from the copied `CERT108.json` with the saved interval rows.

**Read the mask.** A face (t,f,u,g) has slots 4t+f and 4u+g. The adapter
rejects repeated ordered keys and second writes to a slot. For a face in
the exact zero set it checks that the interval contains zero. Containment
alone cannot prove cancellation. Every other row must carry the Boolean
negative flag set to true. The complete array must agree with the saved
mask, with two zero faces and four false entries. Compare these examples.

| Name | First zero face | Slots | Second zero face | Slots |
| --- | --- | --- | --- | --- |
| 2L13ah_2644 | (4,3,6,0) | 19,24 | (5,2,7,0) | 22,28 |
| 3L14ah_7145 | (2,2,4,0) | 10,16 | (3,0,5,3) | 12,23 |

Across the 31 masks, 62 faces are transparent and 1,796 are negative.
Compare the proposal, compact JSON mask and evidence digests and the
counts in `MATH_REPLAY.json` with the binding and gate records.
The receipt is conditional. Fresh complete geometry, native replay and
qualification release all remain false.

### Saved masks in kit 203

Run this selection from the extracted `v2` directory with SymPy available.
Use a new output directory. The last two cases show why the stored mode
alone does not identify the method used on an individual face.

~~~sh
unset PYTHONPATH PYTHONOPTIMIZE
w=$(mktemp -d)
python3 -B -s VERIFY.py proofs --name 2L12ah_1007 --name 2L12ah_1009 \
  --name 3L13ah_1860 --name 3L14nh_7108 --name 3L12nh_493 --output "$w/five"
~~~

Check `COMMAND.json` for `DISPATCH213.py` with `--math-only` and
`MATH_COMMAND.json` for the child `PUB203_KIT/PROOF/ADAPTER203.py`.
Import defines the adapter. The script entry calls `run` and writes
`MATH_REPLAY.json`. Its `route` records the binding mode.

**Bind the records.** Follow the name from the stage 203 targets of
`PLAN207.json` into `PLAN203.json`, `PROOF/BINDINGS.json` and the case
directory. Match the entire file set and its raw hashes. The triangulation
hash occurs in both the binding and the plan. Compare the raw complex
data and the sorted JSON serialization of the root certificate with
their respective hashes. The geometric replay checks both Rouché disks,
positive shapes and the face intervals. The separate gluing audit checks
edge products, angle bounds and cusp linear holonomy. Match both domain
sizes. See [From shapes to a cusp check](#from-shapes-to-a-cusp-check).

**Select the method.** All 19 local reports must match their pins and
interval replays. Index candidates by the ordered face tuple and reject
duplicates. In `proof_engines` and `exact_face`, the five named cases
take priority over every mode. For the others use the real calculation
for AA, saved pairs for LOCAL_CANONICAL and ordinary matching otherwise.

| Method | Stored modes and counts | Cases | Negative faces | Conditional zeros |
| --- | --- | ---: | ---: | ---: |
| cross | LOCAL_CANONICAL 1, PAIR 1, AA 1, SAVED_EXACT 2 | 5 | 166 | 64 |
| direct | AA 4 | 4 | 228 | 8 |
| local_pairs | LOCAL_CANONICAL 18 | 18 | 1,056 | 40 |
| ordinary | PAIR 4, SAVED_EXACT 2 | 6 | 336 | 14 |
| Total | | 33 | 1,786 | 126 |

The cross cases in the order of the first row are `3L14nh_7108`,
`3L14nh_971`, `3L12nh_493`, `3L14nh_13890` and `3L14nh_1604`.
For 7108 compare the 16 saved face keys and the saved opacities.
The adapter proves each cancellation with `cross`. It does not use the
local partition as the proof for those faces.

**Check a face.** A strictly negative upper bound on the eight-term
sum settles the sign. A positive sign fails. An interval containing zero
leaves the decision open. For each such face inspect the five reduced terms.
Outside the cross cases, prove one term zero algebraically and pair
the other four by equal squared magnitudes and strict opposite signs.
The following tests all use indices 0 through 4. A failed search rejects the face.

| Function | Choice of terms | Exact check |
|---|---|---|
| VERIFY155.ordinary | Try both negative permutations in order and keep the first valid pairing. | Prove the undetermined term zero. Each pair must share a cusp and pass Algebra.equal after scale transport. |
| REAL155.direct | Use the same sign partition and pairing order. | Check the zero and transported squares in the selected real extension. Each denominator must be a unit. |
| ADAPTER203.local_pairs | Take the saved partition and require every index exactly once. | Prove every listed zero and check strict opposite signs and Algebra.equal for each pair. |
| VERIFY155.cross | Test opposite pairs in index order. In the remaining triple one sign must occur once. | Compare squares on a common scale and apply the strict gap test below. |

Ordinary and direct reject a changed zero and two changed pair coefficients. Cross checks one altered pair and one altered triple. The saved local partition uses the identities directly.

For a cross case require three cusps, a strictly nonreal selected root
and five strict signs. In `EXACT152.Cross`, inverses are checked modulo
the defining polynomial. Shape positivity excludes 0 and 1, and the
cusp areas used in normalization are positive. Use the common nonzero
scale for squared terms. The test `offzero` reduces the product of the
proposed difference and X−Y modulo the two defining polynomials in X
and Y. At the root and its conjugate X−Y is nonzero. Thus a zero
remainder proves equality there. Cancel one opposite pair. For the
remaining terms let a have the sign opposite to both b and d. Require
a strict positive lower bound for Δ = a²−b²−d². The exact identity
Δ² = 4b²d² then gives Δ = 2|bd|, hence |a| = |b|+|d|. This selects
the cancelling sign. Check both changed-coefficient controls.

**Read the mask.** Each ordered face (t,i,u,j) writes slots 4t+i and
4u+j once. For 956 tetrahedra check 3,572 true entries and 252 false
entries. For each case match the counts, plan, compact JSON digest and
any saved local mask, then check the face pairing and cusp links with
`COMB177`. Compare `GATE.json` separately for the PD digest. The
identification of the marked triangulation and its shape convention
with the intended complete geometry and peripheral data remains an
assumption. Neither the digest nor the curve-flow check supplies an
independent PD bridge or a proof of peripheral basis primitivity.
The kernel stays off. Fresh complete geometry, native replay and
qualification release remain false.

### Integer witnesses in report 108

Use [the kit 201 selection](#two-routes-in-kit-201) and follow `3L14ah_7145`. Work only on the private copy made by the adapter.

**Recover the rows.** Match the SHA256 of the raw triangulation to
`proto_sha256` in `CERT108.json`. There are three cusps and 30 tetrahedra.
At each corner, the opposite edge pairs 02|13 and 01|23 contribute
`z` and `1−z`, respectively. The third pair contributes 1, up to sign and
a common scale. For each directed crossing, follow the first breadth-first
path from the cusp root to its source, cross and return along the reversed
path from its target. Add the source exponents and subtract the target
exponents at each crossing. [Keep the original numbering](#from-a-cusp-crossing-to-a-numbered-witness)
in cusp, tetrahedron, vertex and face order, starting at zero. All 360
rows count, including 234 zero rows. Each tetrahedron occupies two columns.

**Check the witnesses.** Follow `embedded_row` and `check_witness`. For
each relation, insert the integer exponents in block order and set all
other columns to zero. Sum the indicated rows with the given integer
coefficients and compare every column. For example, the first two witnesses
differ only at row 127, whose coefficient changes from −1 to −2.

| Tetrahedra | Rank on the other columns | Supported dimension | Independent rows | Witness terms |
|---:|---:|---:|---:|---:|
| 4 | 31 | 2 | 2 | 20 |
| 20 | 12 | 21 | 21 | 390 |
| 18 | 15 | 18 | 18 | 294 |

Project the rational row space onto the columns outside the block. Its
kernel has dimension 33 minus the rank of that projection. Thus each
independent list spans its kernel over the rationals. Integer membership
of each listed row follows from its witness. No assertion about saturation
of an integer lattice is required. The three blocks overlap.

**Read the signs.** In tetrahedra 2, 3, 4 and 5, write the shapes as
`a,b,c,e`. The only edge class contained in this block has occurrences
`(2,0,1), (3,1,3), (4,1,2), (5,0,1)`. The two unsquared monomials are

    a e (1−c) / ((1−b)c)        and        (1−a)e (1−c)² / ((1−b)c).

On complete cusps the linear part of each translation is one. Since the
rows omit side signs, the squared loop products are one. This carries over
to integer combinations because positive shapes make every factor nonzero.
The row calculation alone does not certify completeness.

For a solution in the specified boxes of coordinate radius 10⁻⁶, write
each quotient as p/q. The imaginary lower bounds are positive and the
common denominator satisfies |q|² > 1.42581. The interval for
Re(p conjugate(q)) lies inside (−1.426, −1.425) for the first product
and (1.425, 1.426) for the second. Since this real part is
|q|² Re(p/q), `branch_sign` selects −1 and +1, respectively. An interval
touching zero fails. Dividing the equations gives
`a / ((1−a)(1−c)) = −1`, hence `c = 1/(1−a)` and `e = (1−b)/a²`.

For [the two conditional cancellations](#exact-cancellation-in-report-108)
one still needs the purely imaginary value of a. Follow the
[uniqueness argument](#local-uniqueness-in-report-108) and the
[existence check](#local-existence-in-report-109). Identification requires
the positive complete solution to obey the same relations in the same box.

### Local uniqueness in report 108

For `3L14ah_7145`, follow the kit 201 adapter. It runs the child in a
private directory. Importing `VERIFY108.py` also writes `REPORT108.json`.
The section below concerns the 18 shapes indexed by 0–6, 12–17 and
25–29. In the formulas here P denotes the supplied matrix.

1. Read the centres from `PROTO.tri`. In each real and imaginary
   coordinate use the closed interval of radius r = 10⁻⁶. The code
   encloses the endpoints outwards on the grid of step 2⁻⁵¹². The
   entire box has positive imaginary parts. Both z and 1−z stay away
   from zero, and their squared moduli have positive lower bounds.
2. Fix continuous logarithms of the factors on this box. For each
   exponent row take the sum of its factor logs with those exponents.
   Its derivative in column k is a/z − b/(1−z), where a and b are
   entries 2k and 2k+1. The resulting matrix is J. Each squared
   monomial is one at a solution, so each log sum belongs to πiℤ.
3. For a complex number use |Re| + |Im|. For a vector take the
   maximum of these norms. Two points in the box differ by at most
   4r in this vector norm. Integrating J on their segment bounds the
   variation of each log sum by 4r times its row sum of upper bounds.
   The largest bound is about 0.000208863 (row 3). The strict test
   is against 3. Since 3 < π, two solutions have equal log sums.
4. Use the decimal entries of P as exact rationals before interval
   enclosure. Bound the row sums of I − PJ. The largest upper bound
   is about 0.000569841 (row 8), strictly below one. If h is the
   displacement between two solutions with equal log sums, integrating
   (I − PJ)h along the segment parameter from 0 to 1 gives h itself.
   Taking norms forces h = 0. This uses P only as a fixed matrix.

Both tests use rational bounds. Row and column indices start at zero.
The argument gives **at most one solution** in the specified box.
It does not construct a solution.

Separately, substitute iy in the even polynomial in `CERT108.json`
to obtain a real polynomial q. Report 108 uses the original coefficients.
The rational endpoints of its positive bracket differ by 10⁻⁵⁰.
The endpoint values have opposite signs and the derivative is strictly
negative throughout. This isolates one scalar root. Report 109 divides
the polynomial by 16, uses the same bracket and verifies a local shape
assignment strictly inside the box. Identification with the geometric
solution still requires the complete positive solution to satisfy the
relations and lie in the specified box.

### Exact cancellation in report 108

For `3L14ah_7145`, use the kit 201 adapter. It copies `SPECIAL` before
starting `REPLAY7145.py`. Even importing `VERIFY108.py` writes
`REPORT108.json`. The child compares both generated reports with the
saved bytes. The parent checks the saved rows and the two face keys.

Write the shapes in order 2, 3, 4, 5 as a, b, c, e. For a complete
positive solution on the selected branches (−1, +1), divide the first
monomial by the second. This gives a/((1−a)(1−c)) = −1, hence
c = 1/(1−a) and e = (1−b)/a². Positivity excludes 0 and 1 for all
four shapes. The substitution checks both original identities.

Report 108 bounds the number of local solutions in the box by one.
Report 109 supplies a local solution with a = iy. Identification requires
the complete solution to satisfy the same relations in that box.
Set b = u + iv, with y and v positive. Put Y = y², D = 1+Y,
L = u²+v², M = (1−u)²+v² and N = (D−u)²+v².
The four imaginary parts are y, v, y/D and v/Y. Each denominator in
the cotangents and in the ratios of squared lengths is positive.

Number the two positive radius terms 0 and 1. The three remaining terms
are minus one half of a positive side length times the cotangent sum.
Use increasing vertex order on the first tetrahedron, skipping the face
index. A zero sum removes that term. The other two sums are positive.

| Face | Sums for terms 2, 3, 4 | Null term | Pairs (i,j), squared scale s and path length |
|---|---|---|---|
| (2,2,4,0) | D/y, D/y, 0 | 4 | (0,3) Y/D in 2 steps, (1,2) 1/D² in 1 |
| (3,0,5,3) | D/v, 0, DM/(vY) | 3 | (0,4) Y²L/(D²M) in 4 steps, (1,2) N/(Y²D²) in 3 |

At each crossing check the face pairing, the vertex image and the cusp.
Multiply the source squared side length divided by its paired target
value along the connected path from i to j. If Q denotes a squared term
in its own coordinates, check Qᵢ − s Qⱼ = 0. Opposite signs and
positive scales give exact cancellation. Each term is used once.
The two conditional zeros occupy slots 10, 16 and 12, 23 (zero-based).
The other 58 paired faces have negative upper bounds. An interval
containing zero alone cannot establish a transparent face.

### Local existence in report 109

Start at `certify` in `D4/engine/PUB201_KIT/PROOF/SPECIAL/VERIFY109.py`.
In the replay, the child runs the file as a script. Calling the function
alone returns a dictionary. Only the script writes `REPORT109.json`.
Read the following steps with `CERT108.json` and `CERT109.json` side by side.

1. **Read the polynomial.** The coefficients in certificate 108 start at
   degree zero. The leading coefficient is 16. Divide by it to obtain the
   monic even polynomial P of degree 12. A residue has 12 coefficients
   for degrees 0 through 11. In `mul`, reduce degrees 22 down to 12.
   This calculation in Q[X]/(P) does not assume that P is irreducible.
2. **Locate the root.** For real y, q(y) = P(iy) has alternating signs
   on the even powers. At the positive rational endpoints in `y_bracket`,
   the two values have opposite signs. The interval for the derivative
   excludes zero throughout the bracket. These checks give a unique root
   there. They do not establish uniqueness of the full shape system.
3. **Check the rectangles.** In block order evaluate each shape polynomial
   at X = iy by Horner's rule. Tetrahedron 2 has polynomial X. Check
   positivity of the imaginary part and both endpoints of both coordinates.
   Every distance from its centre must be strictly less than one millionth.
   Report 109 records the largest distance and all 18 enclosures.
4. **Reconstruct the exponents.** Use the ordered factors z and 1−z for
   each tetrahedron. In `checked_exponents`, embed the 36 local entries in
   the 60 global positions and compare all positions with the integer sum
   of the specified rows of the cusp calculation. Across these 18 witnesses
   there are 294 row occurrences, including repeated uses.
5. **Check both sides.** In `check_squared_relation`, a positive exponent e
   contributes a power 2e to the first product. A negative exponent e
   contributes a power −2e to the other product. The two residues must agree.
   No division in the quotient is needed. Squaring alone loses sign information.

The fixed inputs and the two report comparisons are part of this route.
The function iterates over the supplied relations. Its output field
`equations_exact` is a fixed label for this certificate. Count the 18
records in `relations18` when checking the input independently.
Report 108 supplies the at-most-one result. Identifying the candidate
with the complete solution still requires the geometric hypotheses.

### Inside the LOCAL18 child

Use [the kit 201 selection](#two-routes-in-kit-201). The adapter runs the child in a fresh copy of `SPECIAL`. Importing `REPLAY7145.py` writes reports beside the script.

1. **Regenerate both reports.** In `regenerate_reports`, `runpy` executes
   `VERIFY108.py` and then `VERIFY109.py` as scripts in the child process.
   The first also runs on import. The second writes a report only as a script.
   Compare both new files with their `SAVED_` copies before loading `TILT109`.
   Its import of `VERIFY109` leaves report 109 intact.
2. **Identify the candidate conditionally.** Report 108 proves at most one
   solution of the local system in the box. Report 109 checks a candidate
   in the box with Re(z₂) = 0. The complete positive solution must satisfy the
   local relations and lie in that box. These are still hypotheses.
3. **Intersect the boxes.** In `narrow_block`, check each saved rectangle
   against the two centre coordinates in `PROTO.tri` with radius 10⁻⁶.
   For each coordinate take the larger lower endpoint and the smaller upper
   endpoint after checking overlap. The endpoints use units of 2⁻⁵¹².
   The code replaces 18 of the 30 rectangles in place. Only the real intervals
   at tetrahedra 2 and 29 change value. The other 12 rectangles stay in place.
   The decimal pilot at the end of `TILT109.py` is a separate calculation.
4. **Read the zero proof.** Compare the two face partitions with [the exact cancellation test](#exact-cancellation-in-report-108).
5. **Compare the masks.** `check_face_signs` requires zero containment at
   those two keys and negative flags elsewhere. `checked_rows` compares
   all 60 rows with `LOCAL_REPORT.json`. Follow both writes in `check_slots`
   and the two report digests in `check_report_pins`. The parent independently
   fills the 120 slots from the checked saved rows and the certificate keys.
   It requires the Boolean value true on every negative row. Both arrays
   have 116 opaque slots and the same four clear slots shown above.

### Gaussian masks in kit 199

Start in `v2` with the environment in Part V §4.2. Use a new output directory. This command replays two saved certificates.

```sh
w=$(mktemp -d)
python3 -B -s VERIFY.py proofs --name 2L14ah_21719 --name 2L14ah_21440 --output "$w/two"
```

Both lines should report `GAUSSIAN MATH_ONLY_PASS`. The final line counts zero new native signatures. The seven cases in `4 hyper` form a separate selection.

**Locate the inputs.** Match names in `D4/REPLAY_ROUTES.csv`, `D4/engine/PLAN207.json`, `PUB199_KIT/PLAN199.json` and the kit's `PROOF/CASES.json`. The lists have different orders. The dispatcher selects stage 199 and runs `PUB199_KIT/PROOF/ADAPTER197.py` with the math-only route. The adapter checks the inventory, hashes and fixed inputs before calling the local `VERIFY133.replay`. All 295 entries take the Gaussian branch. The reflection code is available but none of these saved cases uses it.

**Follow one face.** In `PROOF/CASES/2L14ah_21719/fixed/`, compare the initial tilt intervals from `shapes.json` with the rows and counts in `diagnostic.json`. The upper endpoint must be strictly negative to certify negativity. Two intervals meet zero. To see why the face (0,2,2,0) is transparent, find it under `exact.tilt` in `proof.json`. Of the five terms, term 4 vanishes. Terms 0 and 2 have opposite signs and equal magnitudes after transport, as do 1 and 3. Check the squared coefficients against the respective scale ratios 1/2 and 1/4. The interval test alone cannot give either equality.

**Use the correct block.** Follow the four isolating relations, their integer witnesses and the local uniqueness check. The identification with the geometric solution assumes the stated completeness, correspondence and enclosure hypotheses. Read the centres in the order of `relation.block`. The 295 blocks have 32 distinct index lists. Only 208 are [0,1,2,3]. In the second pass only the four selected boxes are replaced by points. Use the resulting `interval` rows for the mask. In this collection both endpoints changed on every face and every negative flag stayed the same.

| Case | Block | Paired faces | Strictly negative | Transparent keys | Cleared slot pairs |
|---|---|---:|---:|---|---|
| 2L14ah_21719 | 0,1,2,3 | 70 | 68 | (0,2,2,0), (1,0,3,3) | (2,8), (4,15) |
| 2L14ah_21440 | 2,3,4,5 | 68 | 66 | (2,3,4,0), (3,2,5,0) | (11,16), (14,20) |

**Check the return value.** Each ordered key (t,f,u,g) writes the same Boolean to slots 4t+f and 4u+g. Across 9,528 tetrahedra there are 19,056 face pairs. The 590 exact zero faces clear 1,180 slots. The other 18,466 faces require a strict negative flag. Compare all 38,112 slots with `opacities` and the masks in `PLAN199.json`. The replay hashes the compact JSON mask and copies the proposal digest from the case. Compare `MATH_REPLAY.json` with `GATE.json`. The gate checks the proposal bytes, mask digest and counts against the planned target. Only 135 masks occur, so the mask alone cannot identify the proposal. The math-only run stops before the kernel.

### Five saved masks in kit 197

To compare all five cases, use Part V §4.2 and run the following in `v2`. The command reads saved certificates. The chapter key `4 hyper` checks a separate set of seven local cases.

~~~sh
unset PYTHONPATH PYTHONOPTIMIZE
w=$(mktemp -d)
export TMPDIR="$w" TEMP="$w" TMP="$w"
python3 -B -s VERIFY.py proofs \
  --name 2L14ah_5509 --name 2L14ah_5760 --name 2L14ah_10043 \
  --name 2L14nh_27715 --name 2L14nh_30940 --output "$w/five"
~~~

Expect five `MATH_ONLY_PASS` rows and a final count of zero native signatures. Open `D4/engine/PUB197_KIT/PROOF/VERIFY133.py` and the corresponding `CASES/<name>/fixed/` directory.

| Name | Route | Paired faces | Strictly negative | Transparent | Mask slots |
|---|---|---:|---:|---:|---:|
| 2L14ah_5509 | Gaussian | 64 | 62 | 2 | 128 |
| 2L14ah_5760 | Gaussian | 64 | 62 | 2 | 128 |
| 2L14ah_10043 | Gaussian | 64 | 62 | 2 | 128 |
| 2L14nh_27715 | Reflection | 54 | 49 | 5 | 108 |
| 2L14nh_30940 | Reflection | 52 | 44 | 8 | 104 |

**Gaussian cases.** Start with the list in `shapes.json`. The call to `check_diagnostic` compares the original tilt rows and their three class counts with `diagnostic.json`. In `GAUSSIAN.proof` the four isolated centres replace the boxes on tetrahedra 0 through 3. Each of the 192 paired faces has different lower and upper endpoints on this second pass, even though the negative flags agree. Follow `gaussian_replay` into `proof.json`. The zero keys come from `exact.tilt`. Use `interval` after replacement for the mask and compare it with `opacities` in the same proof. For 2L14ah_10043, the face keys (0,0,2,3) and (1,0,3,2) clear slots 0, 11 and 4, 14 respectively.

**Reflection cases.** Here `shapes.json` holds both `shapes` and `tilts`. In `reflection_replay` the first tilt calculation and the calculation inside `certify` use the same boxes. The unresolved faces are sorted for the reflection proof. Compare the full proof, then compare the mask with `mask.json` and follow the topology audit. For 2L14nh_27715, (4,0,5,3) clears slots 16 and 23. The proof below explains why zero inclusion alone cannot certify transparency.

**Read the result.** A key (t,f,u,g) addresses slots 4t+f and 4u+g. Each pair receives the same Boolean. A true slot is opaque. Each opaque face must be strictly negative. The checker rejects repeated keys or occupied slots and checks coverage at the end. The replay counts true slots in pairs and hashes the compact JSON array of Booleans. The proposal digest is copied from the case entry after the adapter checks the inventory and file pins. The first two names share a mask digest because they clear the same four slots. Their proposal digests differ. Keep the case name and proposal with the mask.

### Candidate cells in kit 197

Use the reflection pair in [the route guide](#which-geometric-check-to-run). Open `D4/engine/PUB197_KIT/PROOF/` under `v2`. In `VERIFY133.replay`, compare the tilt intervals with `CASES/<name>/fixed/shapes.json`. Sort the faces whose tilt has not been proved strictly negative. Both `REFLECTION128.certify` and `FLAGS128.candidate_complex` pass this same list to `CELL126.analyse`. Count each tree once.

| Name | Trees | Tetrahedra in trees | Four-subsets | Boundary quadrilaterals | Internal faces | Negative faces |
|---|---:|---:|---:|---:|---:|---:|
| 2L14nh_27715 | 4 | 9 | 30 | 6 | 5 | 49 |
| 2L14nh_30940 | 6 | 14 | 50 | 10 | 8 | 44 |

**Read cell 4 of 2L14nh_27715.** In `proof.json`, find the block joining tetrahedra 4 and 5 across face (4,0,5,3). Start with labels (0,1,2,3) in tetrahedron 4. The gluing carries labels 1, 2 and 3 to local vertices 0, 1 and 2 of tetrahedron 5. Its fourth vertex gets label 4. Use (1,2,3,4) in local order to check the shape of tetrahedron 5.

**Locate the polygon.** Of the five increasing four-subsets in this cell, only (0,2,3,4) has a cross-ratio box meeting the real axis. The triangles opposite local vertex 1 in tetrahedron 4 and local vertex 0 in tetrahedron 5 have labels {0,2,3} and {2,3,4}. Find them together in `complex.faces[16]`. The interval test proposes a boundary patch. Exact vanishing of the internal tilt still requires the reflection argument under the completeness assumptions.

**Check the mask.** The internal face clears slots 4×4+0 and 4×5+3 in `mask.json`. Face index 16 above and mask slot 16 belong to separate numbering systems. Compare the full proof, mask and audited zero count. For the other example, cell 7 starts with tetrahedron 7 and visits 10 before 9. Its three quadrilaterals correspond to just two internal faces.

The three Gaussian cases in kit 197 and all 295 in kit 199 skip this tree calculation. The separate FACE3R route below has its own inputs and checks.

## Saved gluing and face proofs

For E09, begin at Part III §6.3 and Part IV §3.2. Use the software in Part V §4.2, including SymPy. The selection and index checks do not run the two saved proofs below. From the extracted v2 directory run

~~~sh
set -eu
unset PYTHONPATH PYTHONOPTIMIZE
w=$(mktemp -d)
export TMPDIR="$w" TEMP="$w" TMP="$w"
python3 -B -s VERIFY.py proofs --name 3L14ah_7210 --name 2L12ah_1007 --output "$w/saved"
~~~

Expect two MATH_ONLY_PASS results, zero native signatures and empty standard error. Inspect each UNIFIED.json. Use [EvidenceFiles.csv](EvidenceFiles.csv) to locate the inputs, code and witnesses under D4/engine. To include all 365 applicable records, replace both name options by `--all-proofs` and supply a fresh output path.

### Reflection checks in kit 197

Use the two reflection names in [the route guide](#which-geometric-check-to-run). The chapter key `4 hyper` covers seven local cases. The two names here belong to the earlier exceptions and use `proofs`. In each fixed directory compare `proof.json` with the result of `REFLECTION128.certify`.

| Name | Polygon occurrences | Flags | Image of flag 0 | Fixed tetrahedra with odd action | Blocks | Internal faces |
|---|---:|---:|---:|---|---:|---:|
| 2L14nh_27715 | 92 | 564 | 2 | 0, 3, 10, 22 | 4 | 5 |
| 2L14nh_30940 | 78 | 488 | 50 | 12, 15, 21, 23 | 6 | 8 |

**Select the action.** Each flag specifies a polygon occurrence, a boundary edge and one endpoint. Retain the stored order at each level. In `FLAGS128`, the four moves change the endpoint, the incident edge, the polygon within the cell, or the side of the gluing. The image of flag 0 determines every other image because the graph is connected. The two successful seeds in increasing order give the identity and the map at index 1. Use `flag_action` to check that the latter squares to the identity and fixes the two cusps. FACE3R has four maps and uses a separate test.

**Follow a vertex.** In `induced_maps`, all flags of a polygon must have the same target polygon. All occurrences of a vertex in a cell must give the same target cell and vertex. Check that these maps are bijective on cell vertices and respect both the paired faces and their vertex identifications. An odd permutation on a fixed singleton tetrahedron witnesses orientation reversal. For the first name the permutation on tetrahedron 0 interchanges 2 and 3. In cell 4 the vertex images in order are (2,1,0,4,3), with orbits {0,2}, {1}, {3,4}. In cell 7 of the second name the images are (2,5,0,4,3,1).

**Check the sign.** Assume that the marked proposal gives the intended manifold and that the boxes contain the complete positive solution. Rigidity and the lift acting on the distinct developed vertices give an anti-Möbius involution on each invariant block. From the first three conjugated vertices and their images, `reflection_matrix` builds an invertible matrix A. Its product with its entrywise conjugate is a real scalar times the identity by the projective involution argument in `PROOF128.md` beside the module. In `check_scalar`, the diagonal real intervals must overlap and both lower endpoints must be positive. The diagonal imaginary intervals and both coordinates of each off-diagonal entry must contain zero. Compare the smaller real lower endpoint with `scalar_positive_lower` in each block. Interval overlap alone cannot establish the scalar identity.

**Account for every face.** The positive sign gives a plane reflection. With the cusp decoration preserved, three vertex orbits place the decorated vertices in a common affine 3-plane. The two tilt contributions cancel on each internal face. For a block of k tetrahedra, `internal_faces` retains k−1 faces in input order. Compare their union with the candidates. Then `VERIFY133` compares the full proof, checks the mask on both sides of every face and calls `AUDIT_TOPO130.audit` for the combinatorial check. The saved replay produces no new native signature.


### From shapes to a cusp check

For 2L12ah_1007, ADAPTER203 binds the triangulation, root certificate and shape data. In all 33 cases ADAPTER203 evaluates the tilt intervals first, runs GLUE158 and then checks the face signs and exact witnesses. Compare the glue field in MATH_REPLAY.json. For 3L14ah_7210, REPLAY177 calls TENSOR176 with two fixed cubic embeddings. It compares the resulting report to GLUE_RESULT.json in PUB205_KIT/exact. The latter case has 30 edge classes and three cusps.

Both routes require positive imaginary parts. Thus neither the shape nor its difference from one vanishes. This permits cancellation of the corresponding factors in cross-products at the selected embedding. Exact product one forces an integral number of turns. Strict angle bounds in units of π/8 include 16 and exclude both zero and 32. Together these tests give one turn. Each cusp with N triangles uses N−1 directed transitions to set the scales and checks all 2N+1 remaining directions, including reverse tree directions. The three cusps in the tensor example give 243 checks. Doubling one side must break each edge identity and the first checked identity at each cusp.

### Local tilts on supplied boxes

Follow Part III §6.3 and Part IV §3.2. The seven local masks use the command `4 hyper`. For the earlier cases, choose a new external output directory and run the following from v2. The four names select the two earlier proof kits, an ordinary stage 201 case and its separate 18-tetrahedron block.

~~~sh
unset PYTHONPATH PYTHONOPTIMIZE
w=$(mktemp -d)
export TMPDIR="$w" TEMP="$w" TMP="$w"
python3 -B -s VERIFY.py proofs --name 2L14ah_10043 --name 2L14ah_10076 --name 2L13ah_2644 --name 3L14ah_7145 --output "$w/local"
~~~

The 331 earlier cases below form a subset of the 365 saved mathematical replays. The seven local masks are a separate group. Filter [Steps.csv](Steps.csv) by paths ending in INTERVAL106.py. The 77 matching rows identify 11 functions in each of the seven copies. Each interpreter uses the parser and interval arithmetic in its own kit.

| Route | Names | Calls | Face pairs in the final rows | Requiring exact evidence |
|---|---:|---:|---:|---:|
| PUB197_KIT/PROOF | 5 | 10 | 298 | 19 |
| PUB199_KIT/PROOF | 295 | 590 | 19,056 | 590 |
| PUB201_KIT/PROOF, ordinary | 30 | 30 | 1,798 | 60 |
| PUB201_KIT/PROOF/SPECIAL | 1 | 1 | 60 | 2 |
| FACE2 | 2 | 2 | 120 | 4 |
| FACE3R | 3 | 6 | 144 | 16 |
| FIELD2/inputs | 2 | 2 | 88 | 8 |
| Total | 338 | 641 | 21,564 | 699 |

**Which boxes enter the sum?** In stages 197 and 199, VERIFY133 first reproduces the saved intervals. For 298 Gaussian cases, GAUSSIAN.proof then replaces selected boxes by isolated candidates and recomputes the intervals. Compare the first pass with diagnostic.json and the second with proof.json. In the two reflection cases the same input is used twice. Stage 201 has 30 ordinary replacements and one special intersection in TILT109. For the latter, check REPORT108 and REPORT109 against the saved bytes before comparing the interval rows and the 120 slots. The standalone decimal pilot does not supply the boxes for these replays.

In the seven local cases FACE2 uses the Gaussian replacement, FACE3R repeats the calculation on the original boxes, and FIELD2 checks the proposal rows before testing the field identities. The Calls column includes repeated evaluations on identical data. The face counts use only the last evaluation for each name. All 338 masks depend on the stated geometric and exact local hypotheses.

**Read the calculation.** The vertices are ordered ∞, 0, 1, z. For the link at v, the side jk opposite f has squared length D(j,k)D(v,f), where D is the squared modulus of the homogeneous determinant. The products for 01 and 23, 02 and 13, and 03 and 12 are |1−z|², |z|² and 1, respectively. This choice gives area Im(z)/2. The geometry routines below use a different initial scale. They agree in the geometric normalization, but their rounded endpoints need not agree.

1. Search for `transport 7145`. Start the first corner on each cusp at squared scale one. Across a shared side multiply the current scale by the source squared length, then divide by the target squared length. Rounding takes place after each operation in units of 2⁻⁵¹². A disjoint revisit or an unreachable corner stops the calculation. Overlap checks consistency only.
2. Divide each scaled squared circumradius by the total scaled cusp area and take the square root. For each paired face, add the two contributions in Part II (6.3). The smaller slot comes first. A tetrahedron contributes four slots, so n tetrahedra give 2n face rows.
3. Search for `half_tilt FIELD2`. The lower and upper fields are rational strings. The negative flag requires a strictly negative upper endpoint. A zero endpoint leaves the sign open. The caller must rule out positive tilts, check the exact witness for every proposed transparent face and assign both mask slots. A second interval pass alone cannot establish coplanarity.

### Two transparent faces in a Gaussian block

Search the [offline index](index.html) for `pending_faces 10043`, `verify_one 10076` or `local_tilt FACE2`. For each of these routes, [Steps.csv](Steps.csv) lists twelve functions in GAUSSIAN.py, nine in ELIM118.py and forty-one in LOCAL106.py. Use all three files from the same directory.

| Entry | Data under D4 | What to compare |
|---|---|---|
| proofs, stage 197 (3 names) | engine/PUB197_KIT/PROOF/CASES/2L14ah_10043/fixed/ | diagnostic.json before substitution, proof.json after it |
| proofs, stage 199 (295 names) | engine/PUB199_KIT/PROOF/CASES/2L14ah_10076/fixed/ | the same two files, then the mask in PLAN199.json |
| hyper, FACE2 (2 names) | verified_routes/FACE2/ | the name-prefixed PROPOSAL_REPORT and OFFLINE_LOCAL_REPORT, then evidence/name/LOCAL_REPORT.json and MASK.json |

Both earlier kits run ADAPTER197 and VERIFY133.replay. VERIFY133 first reproduces every diagnostic row from shapes.json. FACE2 enters through face_check.replay with a saved report and runs the interval calculation only after substitution. The native FACE2 worker also calls proof when that separate route is requested. The two reflection cases in 197 import GAUSSIAN without entering proof. Stage 201 has its own adapter. The standalone main and its proposal search are outside these saved replays.

1. **Identify the two faces.** Match each ordered pair of slots to the gluing. Recount the rational interval labels, then match the native labels by face. A native interval in the report is a saved observation. The replay does not ask SnapPy to evaluate it again. Require exactly two intervals meeting zero and exactly one common block of four distinct tetrahedra. DIAGNOSTIC117 originally proposed the centres i, 1+i and (1+i)/2 by proximity. Read each coordinate as a fraction and check its candidate index.
2. **Read one row witness.** In relation, take one exponent vector e on the eight factors z and 1−z of the ordered block. ELIM118.relations eliminates outside columns first. It searches among rows with 2m times the sum of absolute exponents at most 64. LOCAL106.verify_one reconstructs the cusp cycles and checks that the indicated integer combination equals m e on the block and zero elsewhere. Squaring removes the sign ambiguity of unoriented vectors. Separate the positive and negative parts of 2m e to obtain a polynomial difference. This is a necessary equation for the assumed complete solution. A failed search leaves the case unresolved.
3. **Identify the solution.** In exact.isolation, check that all four polynomial differences vanish at the proposed centre c. With J the Jacobian, the recorded A satisfies A J(c) = I exactly. The four interval row sums bound the complex infinity norm of I − A J throughout the coordinate box of radius 10⁻⁶. Each bound is strictly below one. Integrate the derivative of z − A F(z) along the segment between any two roots in this convex box. Their distance would strictly decrease unless they coincide. The exact centre supplies existence for these four equations. Identifying it with the relevant shapes still assumes a complete solution in the supplied enclosures. Each enclosure must lie in the uniqueness box and contain the corresponding centre coordinate.
4. **Check the cancellation.** LOCAL106.local_tilt evaluates the five terms at c. Inspect exact.tilt. Remove zero terms, then match each remaining term once with an opposite sign on the same cusp. Multiply the squared scale ratios along the recorded path. The first squared coefficient must equal this product times the second. For 3L14ah_6047 the face at slots 3 and 8 has signs (+,+,−,−,0). The pairs (0,2) and (1,3) each give 1/2 = (1/2) × 1. The local identities apply to the complete shapes by the preceding uniqueness and inclusion checks.
5. **Read the new mask.** Compare interval with the second evaluation in the earlier kits or the sole evaluation in FACE2. Require strict negativity on every other pair. On the two proved pairs, inclusion of zero is a consistency test. Each slot 4t+f occurs exactly once, with four false entries in all. A conflicting sign, missing proof or reused slot stops the replay. Compare the entire returned certificate with the saved JSON. No native signature is certified here.

The elimination trial and the final verification each restore the module's previous CENTRE in a finally block. The final check restores it before narrowing a copy of the shape list. The caller receives the four substitutions only after all face and slot checks succeed. Run the kits in separate interpreters as supplied.

### How the four local equations are selected

Use the [procedure index](Steps.csv) to open ELIM118.py in the same kit as the case. Start at `relations`. For 197 and 199, read PROOF/CASES/name/fixed/proof.json inside the kit. For FACE2, read evidence/name/LOCAL_REPORT.json. The selected rows are in `relation.relations`. The local isolation data are in `exact.isolation`. Kits 197 and 199 use this search for 3 and 295 names, respectively. FACE2 uses it for two. The ordinary stage 201 adapter starts from saved relations.

**Follow a pivot.** Number all raw rows from zero, including zeros and repetitions. For raw row Rᵢ, start with the coefficient 1 at i. During elimination the current row a always equals the sum of the raw rows with coefficients w. To eliminate an existing pivot, subtract the same multiple of its row and of its coefficient vector. If the pivot is new, divide both vectors by the pivot entry. A row reduced to zero creates no pivot.

**Keep the two orders distinct.** Columns outside the chosen block come first. They are followed by the two columns of each tetrahedron in block order. A row whose leading column is in the block must vanish outside it. Iterate through such rows in the order in which their pivots were discovered. In 2L14ah_10043 the local columns appear as 1, 0, 2, 3. Sorting them would change the order of the equations and the Jacobian.

**Clear denominators twice.** Let D be the least common multiple of the denominators in a. The eight block entries of D a give the integral vector e. Now let m clear the denominators of D w. Store m, e and the nonzero raw coefficients m D w in increasing row order. If E denotes e extended by zeros, the stored integer combination is m E.

| Name and pivot | D | m | What to check |
|---|---:|---:|---|
| 3L14ah_6047, column 1 | 1 | 2 | The row is already integral. Its coefficients on rows 5 and 7 are 1 and −1/2. |
| 2L14ah_12075, column 32 | 2 | 1 | The row has halves. Multiplication by two also clears the witness. |

For the second example the block is [16,17,18,19]. The first local equation has e = (2,−1,1,1,−1,2,1,−2). In the raw matrix, add twice rows 8, 42, 45 and 77, add rows 19 and 56, and subtract rows 18 and 76. Compare the result with e in columns 32 through 39 and zero elsewhere. The next three pivots are 33, 35 and 34.

**Test and select.** The row signs have been discarded, so the squared equation uses 2m e. The search skips a vector if the sum of the absolute entries of 2m e exceeds 64. Equality is allowed. Compare the two monomial products exactly at the four Gaussian centres. For the surviving candidates try four-element index combinations in lexicographic order. A singular pivot or a failed isolation check allows another attempt. The first success fixes the order. Restore the original centre even if an unexpected exception propagates.

All 300 saved cases have four local candidates and pass the first trial. Thus the replays do not exercise the retry branch. Exhaustion would leave the case unresolved. LOCAL106.verify_one separately rebuilds the raw matrix and checks each chosen witness, the internal edge, isolation and cancellation. Passing the search does not identify the complete geometric solution on its own.

### Which edges lie in the block?

Use [Steps.csv](Steps.csv) to locate `internal_edges` in the kit for the name being checked. Number tetrahedra and vertices from zero. A triple (t,j,k) with j < k denotes one occurrence of an **unoriented** edge. An edge of the quotient triangulation is a class of these occurrences. Its degree counts occurrences, including repeated visits to a tetrahedron.

**Follow one edge in FACE2.** In `D4/verified_routes/FACE2/evidence/3L14ah_6047/`, use the gluings in `PROPOSAL.tri` and the block [0,1,2,3] from `LOCAL_REPORT.json`. Begin at (0,0,1). Only the faces opposite vertices 2 and 3 contain this edge. Across face 2 the map [0,1,3,2] takes it to (1,0,1). Across face 3 the map [3,1,2,0] sends the endpoints to 3 and 1 in tetrahedron 2. Reorder these to obtain (2,1,3). Continue across the other incident faces. Compare the entire sorted class with `exact.internal_edge`.

| Seed | Full class in the proposal | Decision |
|---|---|---|
| (0,0,1) | (0,0,1), (1,0,1), (2,1,3), (3,1,2) | Keep all four occurrences. |
| (0,0,2) | (0,0,2), (2,0,2), (2,2,3), (16,1,2), (21,0,2), (21,1,2) | Discard the whole class. It reaches tetrahedra 16 and 21. |

In `across_edge_face`, the reverse pairing must undo the permutation. Each occurrence enters the pending list once. When the list empties, every incident gluing stays within the visited class and every member is reachable from the seed. This proves that `edge_class` found exactly one class. The least remaining triple starts the next class. Sorting within each class and respecting this seed order fixes the return order. Test support only after closure. Restricting traversal to the block would leave a spurious fragment of the second class above.

**Check the caller.** The Gaussian routes require exactly one internal class of degree four before testing local isolation. The SPECIAL proof for 3L14ah_7145 compares the class on [2,3,4,5] with the four triples in `VERIFY108.py`. Its later 18-tetrahedron calculation has a different scope.

FIELD2 requests all tetrahedra. In `D4/verified_routes/FIELD2/LOCAL_STRUCTURE.json`, select 2L14nh_2867 and inspect the first face [1,1,4,2]. The zero corner is 0. Removing vertices 0 and 1 leaves edge 23 of tetrahedron 1. The returned class at index 8 is (1,2,3), (4,1,3), (8,2,3), (10,0,2). The third face uses the same class. Four selected faces use two classes in each FIELD2 case. Incidence identifies the star used in the subsequent checks. It cannot by itself prove a zero tilt, an exact shape or a verified signature.


### Why the witness is null

Run `4 hyper` from [Commands.csv](Commands.csv). In `D4/verified_routes/FIELD2/`, follow `REPLAY_CERTIFICATE.replay` into `VERIFY_LOCAL_STRUCTURE.solve`. Select the two installed names in the five records of `LOCAL_STRUCTURE.json`. Each proposal has 22 tetrahedra. Of 44 paired faces, 40 have strictly negative upper bounds. The other four require exact tests.

**Extend one map.** Fix the image of tetrahedron 0, then try the 24 vertex permutations in lexicographic order. Process tetrahedra in discovery order. At each corner, the source cusp must retain its previously assigned image. Write p for the current vertex map, r for the gluing across face f and w for the gluing across the image face p(f). If x is the map on the neighbour, then x(r(i)) = w(p(i)) for every vertex i. Check both the neighbouring tetrahedron and its permutation on a revisit. A new neighbour needs an unused target. Stop at the first conflict and try the next seed. Finally require full coverage and injectivity on cusps.

| Name | Seeds | Cusp conflict | Revisit conflict | Reused target | Accepted | Class indices in face order |
|---|---:|---:|---:|---:|---:|---|
| 2L14nh_2867 | 528 | 488 | 31 | 8 | 1 | 8, 18, 8, 18 |
| 2L14nh_2868 | 528 | 488 | 36 | 3 | 1 | 7, 14, 7, 14 |

**Test the first face of 2L14nh_2867.** Its gluing sends vertices [0,1,2,3] to [0,2,1,3]. This sends face 1 to face 2 and the endpoints 2,3 to 1,3. In class 8 the incident pair is (1,2,3), (4,1,3). Its complement is (8,2,3), (10,0,2). The block [1,4,8,10] indexes the cached cycle basis. It omits endpoint data, so use the full triples for the symmetry test.

The test needs four occurrences in four distinct tetrahedra. A map must preserve the class and send the incident pair onto its complement. The first success supplies a zero-based index in the **accepted** list, in discovery order. Each installed case has only the identity at index 0. It fixes each occurrence, so all eight values of `exact_cot_zero_by_edge_star_symmetry` are `null`. A missing witness is a valid outcome. A failed incidence check or a difference from the saved local record stops replay.

**Finish the face calculation.** The cotangent interval and the candidate residual sums contain zero. Even a successful symmetry test would concern only a subterm. In `EXACT_CHECK.field_tilts` inspect the exact squares and the signs from the enclosures. The first face has zero term 2. Terms 0 and 3 cancel, as do 1 and 4, by equal squares and opposite signs on the same cusp. Compare `zero_identities` in `evidence/2L14nh_2867/LOCAL_REPORT.json` and both slots of `MASK.json`. Repeat for each selected face. Identifying the algebraic solution needs containment and isolation under the certified complete positive shape assumptions. Native signature verification is separate.

### From a tree to boundary quadrilaterals

Start in `v2/D4/verified_routes/FACE3R/`. In `2L14nh_12394_OFFLINE_REFLECTION_REPORT.json`, compare `reflection_blocks[0].internal_faces` with the entry in `complex.faces` for cell 0 on vertices 1, 2, 3, 4. The internal face and this boundary polygon play different roles.

**Carry the labels.** The internal face (0,3,1,1) joins tetrahedra 0 and 1. Tetrahedron 0 starts with cell labels (0,1,2,3). On face 3 its gluing permutation is (0,3,2,1). Local vertices 0, 1, 2 therefore map to 0, 3, 2 on the other tetrahedron. Assign the new label 4 to its opposite vertex 1. Reading that tetrahedron in its own local order now gives **(0,4,2,1)**.

**Use the correct order.** In `CELL126.py`, `develop_tree` starts with the least tetrahedron and follows the adjacency lists in input order. A tree with k tetrahedra has k−1 edges and k+3 developed vertices. The pairing check records both directions of an edge. The traversal counts both directions even when the neighbour has already been visited. Singletons outside the candidate edges are added by the callers.

For homogeneous pairs a, b, c, d write [a,b] for their determinant. The cross ratio used here is [a,c][b,d] / ([a,d][b,c]). In `check_development` use (0,4,2,1) to compare both coordinates with the shape box of tetrahedron 1. In `quadruple_record` use increasing cell labels for each of the five four-subsets. These are two different uses of the same formula.

**Find the boundary triangles.** Only (1,2,3,4) in this cell has an imaginary interval containing zero. The triangles opposite local vertex 0 in tetrahedra 0 and 1 have labels {1,2,3} and {1,2,4}. They share the edge {1,2}. Their union is the retained four-subset, so `FLAGS128.boundary_patches` groups them. Look for `triangles` equal to [[0,0],[1,0]] in the face record. The polygon is a topological candidate. The separate reflection argument below establishes exact cancellation at the internal face.

| Name | Trees | Tetrahedra in trees | Four-subsets | Meet the real axis | Boundary quadrilaterals | Internal faces |
|---|---:|---:|---:|---:|---:|---:|
| 2L14nh_12394 | 4 | 8 | 20 | 4 | 4 | 4 |
| 2L14nh_12395 | 4 | 8 | 20 | 4 | 4 | 4 |
| 2L14nh_34577 | 6 | 14 | 50 | 10 | 10 | 8 |

In 2L14nh_34577, cell 2 visits tetrahedra 2, 4, 3. Its six vertices give 15 four-subsets. Three survive the real-axis test, namely (0,1,2,4), (0,3,4,5) and (1,2,3,5). They give three boundary quadrilaterals. The tree itself has two internal faces. For these data each surviving four-subset matches a boundary quadrilateral. The counts alone would not identify its two triangles.

**Read the second test separately.** The six values in `gaussian_orbit` are i, −i, 1+i, 1−i, (1+i)/2 and (1−i)/2. A value survives only if both of its coordinates lie in the intervals. None survives here. Only the real-axis test enters the polygon construction. The Gaussian count records subsets that admit at least one value. Neither test proves equality. The two calls of `analyse` per name come from `ordered_cells` and `candidate_complex`. The table counts each tree once. The intermediate records can be inspected in memory at the return of `analyse`. The saved JSON contains the resulting faces and reflection blocks.

### From a flag to a plane reflection

Open `2L14nh_12394_OFFLINE_REFLECTION_REPORT.json` in `v2/D4/verified_routes/FACE3R/`. Use zero-based indices. The calculation in `REFLECTION_FACE5.py` has two parts. The flag permutation gives a topological action. The sign of a scalar distinguishes the geometric type of its lift under the hypotheses below.

**Follow one flag.** In `complex.faces`, list each edge of a face in order and take its two endpoints in order. The first flag is (face 0, edge {1,3}, vertex 1). In `complex.automorphisms[1].flag_map`, entry 0 is 7 and entry 7 is 0. Look up flag 7 in the same list. Its vertex is 4 in cell 0. Every occurrence of vertex 1 in that cell must give this same image. Use `induced_maps` to read the face and vertex actions. The face numbers here index polygon occurrences in the coarsening. The original tetrahedron face numbers return at the coverage check.

**Check the topology.** With the cells ordered by least tetrahedron, `check_cells` checks both vertex sets. For a paired face, map a vertex across the pairing and then apply the action. In `check_pairings` the result must equal that obtained in the opposite order. Four singleton tetrahedra witness orientation reversal in this example. On tetrahedron 6 the permutation is (0,3,2,1) in image notation. Cell 0, in contrast, has two tetrahedra. Its five vertices have images (0,4,3,2,1), hence three orbits.

**Check the sign.** For homogeneous representatives V of the developed vertices, `reflection_matrix` sends the conjugates of V₀, V₁ and V₂ projectively to V₀, V₄ and V₃ in this example. It evaluates the same homogeneous linear formula at the two coordinate vectors to obtain the columns of A. The determinant must have squared norm bounded away from zero. In `involution_square` the second factor is the entrywise conjugate of A, with no transpose.

The involution supplies the scalar identity under the geometric assumptions below. In `check_scalar` both real diagonal intervals must have positive lower endpoints and must intersect. Their imaginary parts and both off-diagonal entries must enclose zero. The report uses the smaller of the two real lower endpoints. In cell 0 this rational number lies strictly between 3.23 and 3.24. Rescaling A changes its square by a positive factor, so the sign is independent of this choice. Finally, `internal_faces` counts one fewer face than tetrahedra in each developed tree. The union has to equal the candidate set.

| Representative | Flags | Polygon occurrences | Odd singleton witnesses (tetrahedra) | Non-singleton cells |
|---|---:|---:|---|---|
| 2L14nh_12394 | 464 | 76 | 6, 16, 20, 21 | 0, 1, 9, 11 |
| 2L14nh_12395 | 464 | 76 | 7, 12, 16, 21 | 8, 12, 14, 16 |
| 2L14nh_34577 | 536 | 86 | 0, 9, 11, 25 | 1, 2, 7, 9, 10, 14 |

### From reflection blocks to mask slots

Run `python3 -B -S VERIFY.py hyper` in `v2/`. For the three FACE3R lines the last numbers count **glued faces**. Each such face accounts for two false entries. Use zero-based indices throughout. Paths below start at `D4/verified_routes/FACE3R/`, except for the family table in `D4/tables/`.

1. **Find the first unresolved face.** In `2L14nh_12394_PROPOSAL_REPORT.json`, row 3 of `faces` reads (0,3,1,1). The ordered tuple identifies face 3 of tetrahedron 0 with face 1 of tetrahedron 1. In `REPLAY_CERTIFICATE.py`, `read_proposal` checks the triangulation digest against the report. The caller has already checked the pinned inputs. `CELL126.boxes` reads the saved real and imaginary bounds from the file ending in `_PROPOSAL_VERIFIED_SHAPES.json`.
2. **Separate signs from candidates.** `checked_intervals` calls `INTERVAL106.tilt_boxes`. It matches the face, the two rational endpoint strings and the negative flag in order. A strictly negative upper bound settles the sign. The remaining ordered keys go to `REFLECTION_FACE5.certify` with the proposal text and raw shapes. It repeats the interval calculation and checks that the candidate set agrees and that every unresolved interval contains zero. This only establishes consistency.
3. **Read the witness.** In `2L14nh_12394_OFFLINE_REFLECTION_REPORT.json`, inspect automorphism 1 of the candidate complex. It is a cusp-preserving involution. On the fixed singleton tetrahedron 6 it exchanges vertices 1 and 3, reversing orientation. Cell 0 contains tetrahedra 0 and 1. Its vertex orbits are {0}, {1,4} and {2,3}. Its record in `reflection_blocks` gives a positive lower bound for the scalar and lists (0,3,1,1) as an internal face.
4. **Account for both slots.** `checked_reflection` compares the whole JSON report before checking the counts. In `opacity_mask`, an ordered key in the certified zero set clears both slots. Here they are 4×0+3 = 3 and 4×1+1 = 5. Look up that pair with flag 0 in `D4/tables/Faces.csv`. Compare `evidence/2L14nh_12394/MASK.json` with `opacities` in the adjacent `LOCAL_REPORT.json`. The consumer also checks the pairings from the evidence triangulation and compares the entire returned report.

| Name | Negative faces | Reflection blocks | Zero faces | Transparent slot pairs |
|---|---:|---:|---:|---|
| 2L14nh_12394 | 40 | 4 | 4 | (3,5), (9,14), (47,63), (53,76) |
| 2L14nh_12395 | 40 | 4 | 4 | (32,46), (55,70), (61,74), (76,83) |
| 2L14nh_34577 | 48 | 6 | 8 | (7,22), (10,19), (14,16), (43,62), (51,59), (54,66), (64,71), (86,106) |

For 2L14nh_34577, cells 2 and 10 each join three tetrahedra along two faces. The other four blocks each contribute one face. Each side must be unused when written. The checker rejects repeated face keys, conflicting signs and repeated slots. Every certified key must occur, every slot must hold a Boolean and the number of false entries must equal twice the size of the zero set.

**Why the total tilt vanishes.** Assume the recorded boxes enclose the complete positive solution on the intended marked proposal. The coarsening is topological. It presupposes no coplanarity. By Mostow–Prasad rigidity the verified action is realized by an isometry. A lift acts on the developed vertices by the indicated permutation. Its square fixes at least three distinct ideal points. Thus the anti-linear representative satisfies A conjugate(A) = λI. The interval bound proves λ positive, so the lift reflects in a plane. The equation comes from the involution, independently of the interval tests for zero entries.

The common-area cusp decoration is preserved. In Minkowski space the three orbit midpoints span at most an affine plane. Adding the one reversed direction places all decorated vertices of the block in an affine space of dimension at most three. A positive tetrahedron spans three affine dimensions. The two tetrahedra at an internal face therefore have the same supporting covector and opposite face normals. Their tilts cancel exactly. See the argument in `PROOF128.md` for the original examples. Use the three individual reports for the names and block counts here. FIELD2 uses separate algebraic identities, described below. The offline comparison assumes the shape enclosures and the identification of the solution. It does not execute the native retriangulation, transport the marking or certify a new signature.

### From an exact face to the two mask slots

Use `4 hyper` in [Commands.csv](Commands.csv). The FIELD2 subprocess calls `VERIFY_INPUT.load` and then `REPLAY_CERTIFICATE.replay` for each of the two names. Paths in this example are relative to `v2/D4/verified_routes/FIELD2/`. All indices start at zero.

1. Open `cases/2L14nh_2867/PROPOSAL_REPORT.json`. Its sixth face, row 5, has the ordered key (1,1,4,2). In tetrahedron 1 the face opposite vertex 1 is glued to the face opposite vertex 2 of tetrahedron 4. The two slots are 4 × 1 + 1 = 5 and 4 × 4 + 2 = 18. Keep the order of all four entries when looking up the identity.
2. In `checked_structure`, the call to `solve` checks the pinned proposal, recomputes the interval data and reconstructs the local record. Compare it with the matching case in `LOCAL_STRUCTURE.json`. Forty faces have strictly negative tilt. The other four enclosures contain zero. This interval test alone leaves their exact signs open.
3. Follow `exact_evidence`. The two proposals have 88 and 78 signed cycle rows. Each uses 22 selected equations for the separate uniqueness test. Existence of the complete positive solution and its inclusion in the correct box remain hypotheses for identifying it with the candidate. For row 5 above, find the key under `zero_identities` in `evidence/2L14nh_2867/LOCAL_REPORT.json`. Term 2 vanishes and the pairs (0,3) and (1,4) cancel. The symmetry witness is null.
4. In `opacity_mask`, membership in the set of exact keys gives a false flag. This branch requires the class `zero_inclusion`. The other branch requires the negative flag and writes true. The first row (0,0,14,0) gives true at slots 0 and 56. The sixth gives false at 5 and 18. A repeated key or an attempt to fill either slot twice stops the replay.
5. Compare the returned `opacities` with `MASK.json` in the same evidence directory. Every slot must be a Boolean. The four transparent faces occupy eight slots. The other 80 slots belong to 40 opaque faces.

| Name | Transparent slot pairs | Proposal row numbers |
|---|---|---|
| 2L14nh_2867 | (5,18), (28,47), (32,43), (54,69) | 5, 20, 24, 34 |
| 2L14nh_2868 | (6,12), (34,71), (43,81), (76,87) | 5, 22, 29, 42 |

**Which check uses the face table?** In `v2/D4/face_check.py`, the evidence triangulation supplies the unordered pairs, with the smaller slot listed first. The checker compares the set of pairs with `v2/D4/tables/Faces.csv`, then compares the returned mask and full report with their saved copies. Separately, `saved.check_slots` checks the route, disjointness, coverage and the flag on both slots against the table. A permutation of whole rows leaves the pairing intact. Reversing a key in just one source can break the identity lookup.

**Standalone replay.** From `v2/`, choose a new output path and run

~~~sh
w=$(mktemp -d)
python3 -B -S D4/verified_routes/FIELD2/REPLAY_CERTIFICATE.py "$w/reports.json"
~~~

The two reports include local uniqueness. The standalone program does not run the outer face-table comparisons. Running `EXACT_CHECK.py` alone leaves uniqueness pending. The native worker has a separate step that uses the mask for canonical retriangulation. Neither offline replay computes a new native signature.

## Exact arithmetic behind the two FIELD2 reports

Follow the two calls to `REPLAY_CERTIFICATE.replay` under `4 hyper`. In `D4/verified_routes/FIELD2/`, `VERIFY_INPUT.load` first checks the pinned inputs. Reading the pins or importing the module alone performs none of the following calculations. Search [the code index](index.html) for `divmodp 2867` or `K.inv 2868`.

### Read a residue

In `EXACT_FIELD.py`, index j denotes the coefficient of b to the power j. Thus

    P = 16 + 64b + 32b² − 96b³ − 168b⁴ + 48b⁵ + 16b⁶
        + 104b⁷ − 23b⁸ − 8b⁹ + 2b¹⁰ + b¹².

The zero at index 11 matters. The input to the polynomial helpers consists of rational coefficients (`Fraction`). The constructor of K converts each coordinate to this form. The polynomial helpers themselves do not validate the coefficient type. A zero polynomial becomes an empty list. A stored residue is a tuple, empty for zero. Only high-degree zeros are removed. For instance, in proposal 2L14nh_2867, tetrahedron 18 has real part (2+b²)/4. The stored coefficients are (1/2, 0, 1/4). The middle zero preserves the degree.

In `mul`, terms with indices i and j contribute to slot i+j. In `sub`, align the constants first. In `divmodp`, trim both operands and reject an empty divisor. Begin with zero quotient and remainder A for dividend A. For divisor B and remainder R of at least the same degree, put j = deg R − deg B and c = lc(R)/lc(B). Write c in quotient slot j. Subtract c times B shifted by j slots, then trim. The invariant is A = QB + R. The degree falls strictly until R is zero or shorter than B. The helper `mod` uses B = P and keeps just R.

### Check a division in the face calculation

The first call to `K.inv` in 2L14nh_2867 comes from the first squared circumradius, with denominator 4 times the square of the imaginary part of shape 0. Its denominator a has degree 11 and leading coefficient −78779/62032. In the division of P by a, the two leading cancellations have (j, c) equal to (1, −62032/78779) and (0, 5864009024/6206130841). The successive remainder degrees are 11 and 10.

Start `unit_coefficient` with (r,s) = (P,a) and (u,v) = (0,1). Maintain r ≡ ua and s ≡ va modulo P. Divide r by s to get q and t. Replace (r,s) by (s,t), and (u,v) by (v,u−qv) using both **old** coefficients. Once s vanishes, require r to be a nonzero constant. This rejects zero and any nonunit. Divide u by r, reduce the result to a candidate h, and verify ah = 1 in K. Failure of this last equality stops the calculation. No irreducibility assumption on P enters the argument.

### Connect the two uses

For a pair Z = x+iy, multiplication uses (xu−yv, xv+yu) against u+iv. The call `Z.norm()` returns x²+y² in K. At a real root this is the squared modulus. Both real and imaginary residues enter the comparison of cycle products. Negative row entries send a factor to the other side with positive exponent. In `binary_power`, an odd low bit contributes the current base to the product. Halve the exponent and square the base if further bits remain. The identity is returned at exponent zero. Z rejects negative exponents. The integer powers in K allow negative exponents through a checked inverse. Only Z powers occur here.

| Proposal suffix | Z powers of 1 | Z powers of 2 | Z products | Squared moduli | Checked inverses |
|---|---:|---:|---:|---:|---:|
| 2867 | 852 | 10 | 1,734 | 44 | 628 |
| 2868 | 684 | 30 | 1,458 | 44 | 628 |

These counts cover one pass through the two proposals. For each name the 628 divisions comprise 264 cotangents, 88 squared circumradii, 264 scale transfers and 12 squared face terms. The saved report gives the face identities and mask. To see the divisions, follow `exact_triangles`, `spread_scale` and `face_squares` in `EXACT_CHECK.py`. The identities specialize at the isolated real root. Identifying the candidate with the complete positive solution still requires the enclosure and uniqueness hypotheses discussed below.

## From the shared root to a signed cycle

Use `4 hyper` in [Commands.csv](Commands.csv) to replay the local reports. The files below are relative to `v2/D4/verified_routes/FIELD2/`. The two names share a real algebraic generator b. Their triangulations, shape lists and choices of equations are separate. Number rows, tetrahedra and slots from zero.

**Locate the root.** In `NEWTON_HIGH.json` take `shapes[6][1]` under `2L14nh_2867/PD_EXTERIOR.tri`. This is the imaginary coordinate of a shape in the exterior triangulation. It suggests a bracket for both proposals. Parse the decimal exactly as a rational s. Put a = floor(10⁹⁰ s)/10⁹⁰ and c = a + 10⁻⁹⁰. For the polynomial P in `EXACT_FIELD.py`, the constant coefficient comes first. Exact evaluation gives P(a) < 0 < P(c). On the outward dyadic enclosure of [a,c], the interval for the derivative is strictly positive. This isolates one real root in the bracket, approximately 1.100580490205089. The saved `root_bracket` contains the original rational endpoints. The decimal approximation and the numerical residual play no role in the sign tests.

**Decode a coordinate.** In `REPS.json` use the key ending in `/PROPOSAL.tri`. Each shape has two vectors of length 13, real first. The first twelve entries are coefficients of an ascending polynomial U. The last entry d multiplies the unknown coordinate x. Solve U(b) + d x = 0 with d nonzero. For instance, the real vector at tetrahedron 18 of `2L14nh_2867` is

~~~text
[-2, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4]
~~~

Thus x = (2 + b²)/4. Its reduced polynomial has three coefficients, including the zero linear term. Evaluate each coordinate by Horner's rule with outward rounding. Compare all four bounds with the same entry of `cases/<name>/PROPOSAL_VERIFIED_SHAPES.json`. The integer units are 2⁻⁵¹². The code allows equality at the sides of a closed rectangle and requires a strictly positive lower bound on the imaginary coordinate. All 44 actual shapes have strict margins on every side. The integer relations supply candidates. Their discovery is outside the replay.

**Restore the sign before squaring.** Parse the proposal, build all 264 directed cusp rows, discard zeros, remove duplicates and sort lexicographically. Write f[2t] = zₜ and f[2t+1] = 1−zₜ. For each signed row, multiply positive powers on the left and the absolute powers of negative entries on the right. Compare the real and imaginary remainders modulo P. Equal products have sign +1 and opposite products have sign −1. Any other result stops the replay. These polynomial identities hold at the isolated root without an irreducibility assumption.

For 2867, row 0 gives f[5] f[6] f[41] = −f[0] f[7] f[24] f[36]. Row 87 reverses the sides and has the same sign. Row 0 is also the first selection in the next calculation. Squaring duplicates each slot and removes the minus sign.

| Name | Distinct nonzero rows | Equal | Opposite | Equal among 22 | Opposite among 22 |
|---|---:|---:|---:|---:|---:|
| 2L14nh_2867 | 88 | 46 | 42 | 8 | 14 |
| 2L14nh_2868 | 78 | 34 | 44 | 8 | 14 |

**Find the records.** The installed replay recomputes the bracket for each name and compares the whole returned certificate with `evidence/<name>/LOCAL_REPORT.json`. Compare the same fields in `OFFLINE_REPLAY_REPORT.json` for reference. The reports store the cycle counts. For the individual signs, run the following from the extracted `v2/` directory with a fresh output path outside the distribution.

~~~sh
w=$(mktemp -d)
python3 -B -S D4/verified_routes/FIELD2/EXACT_CHECK.py "$w/identities.json"
~~~

Read `cases[0].signs` and `cases[1].signs` in sorted row order. This standalone calculation uses one bracket, reads the saved local structure and leaves uniqueness pending. The installed route also checks the pinned files, reconstructs the local structure and bounds the Jacobian for 22 selected rows. Identification with the complete positive geometric solution still requires the enclosure hypothesis. The face identities and the native signature are separate checks.

### Local uniqueness in 22 variables

Under `D4/verified_routes/FIELD2/`, follow command `4 hyper` from [Commands.csv](Commands.csv). In its FIELD2 subprocess, `VERIFY_INPUT.load` checks the pins. For each name, `REPLAY_CERTIFICATE.replay` checks the local structure and the algebraic candidate before calling `ISOLATE.verify`. Use [Steps.csv](Steps.csv) to locate the functions and [EvidenceFiles.csv](EvidenceFiles.csv) to locate their inputs. All indices below start at zero.

**Find the equations.** Parse `cases/<name>/PROPOSAL.tri` and read the 22 complex rectangles in tetrahedron order from the accompanying `PROPOSAL_VERIFIED_SHAPES.json`. Of 264 directed rows from `cycle_rows`, 92 are nonzero in each case. Remove duplicates, retain opposite rows separately and sort the signed 44-tuples lexicographically. Read `selected_rows` under the key `<name>/PROPOSAL.tri` in `NEWTON_HIGH.json` in the order shown. The two lists each contain 22 distinct integers.

| Name | Sorted rows | Selected indices, inclusive ranges | Largest error row | Approximate bound |
|---|---:|---|---:|---:|
| 2L14nh_2867 | 88 | 0–18, 20–22 | 6 | 3.743 × 10⁻⁴³ |
| 2L14nh_2868 | 78 | 0–10, 12–17, 20–22, 24–25 | 17 | 3.360 × 10⁻⁴³ |

For example, equation 19 for 2867 uses sorted row 20. Its Jacobian row pairs with **column 19** of the multiplier. The error row with the largest bound instead refers to a shape coordinate. The replay tests the displayed bounds as exact fractions. The rounded values in this table are for orientation.

**Differentiate one row.** Factor slots 2t and 2t+1 hold zₜ and 1−zₜ. For exponent e, append 2|e| copies of the slot on the left if e is positive and on the right if negative. Ignore zeros. This clears denominators and removes a sign by squaring. The first selected equation of 2867 has left slots 5, 5, 6, 6, 41, 41 and right slots 0, 0, 7, 7, 24, 24, 36, 36. For each occurrence j, multiply the prefix ending before j by the suffix starting after j. Keep the other copy. Each occurrence of slot 5 contributes with a minus sign to the derivative in z₂. Subtract the right gradient from the left. The order of these products matters for outward rounding.

**Read the certificate.** Let F denote the vector of these 22 polynomial differences. Its interval Jacobian J has equations as rows and shape coordinates as columns. Enclose each decimal pair from `INVERSES.json` as a complex rectangle to obtain the 22 by 22 left multiplier A. The argument requires no exact inverse identity. In `error_entry`, sum A[i,k] J[k,j] over k and subtract from the identity entry. For each resulting rectangle use the sum of the absolute real and imaginary bounds. Sum across j. All endpoints are integers in units of 1/D with D = 2^512. Stop at the first row whose upper endpoint is at least D. Compare the largest fraction, in lowest terms, with `uniqueness.max_norm_upper` in `evidence/<name>/LOCAL_REPORT.json`. The installed face checker compares the whole record and the mask.

**Interpret the result.** On the convex box, the derivative bound makes the distance between the images of any two distinct points under z ↦ z − AF(z) strictly smaller in the maximum norm. Two zeros would both be fixed. This proves at most one zero without requiring a self-map of the box. The exact field identities and containment give a candidate. Identification requires the premise that the complete positive geometric solution lies there and satisfies these equations. Squaring alone does not recover signs. The face identities and the native signature require their own checks.

**Check the limits of the entry points.** A bad index range, a wrong number of distinct indices, a matrix of the wrong dimensions or a failed strict inequality stops verification. The index test counts distinct values. An extra repeated index can pass that test and leave a trailing equation unused by the matrix product. The file pins fix the actual lists. Use the full replay when checking a distribution. Running `ISOLATE.py` alone reads the saved matrices without checking the input pins or comparing the face reports. Its optional `--make` branch overwrites the matrix file with a numerical proposal and is unnecessary for replay. Importing the module runs neither branch. The four-variable Gaussian block calculation in `LOCAL106.py` uses a different system.

### The five squared terms

In `D4/verified_routes/FIELD2/`, use `4 hyper` to follow the two installed cases through `REPLAY_CERTIFICATE.py`. Open `EXACT_CHECK.py` at `field_tilts`. The standalone calculation in that file reads the saved local structure directly. It leaves uniqueness pending. The installed replay also recomputes that structure and runs `ISOLATE.verify`.

**Build the triangles.** Write y for the positive imaginary part of a shape. At a corner let A, B and C denote the three squared side lengths, with C opposite the angle of interest. The area is y/2. Thus the squared circumradius is ABC/(4y²), and the cotangent is (A+B−C)/(2y). The code works in the rational polynomial quotient specified in `EXACT_FIELD.py`. Each inverse is checked by multiplication. Irreducibility of the supplied polynomial is unnecessary.

**Transport the scale.** Start at the first corner of each cusp with squared scale 1. Across a glued side of squared lengths L and L′ require sL = s′L′. Each proposal has 88 corners. Of 264 directed side crossings, 86 reach a new corner and 178 check a previous assignment. The replay stops on an inconsistent scale or an unreached corner. The common normalization on a cusp can be deferred because cancellation is tested within that cusp.

**Recover the five entries.** For face (t,f,u,h), start with the two scaled squared circumradii. Then visit each source vertex other than f in increasing order. With a and b the two cotangents at the corresponding corners, the square of the shared term is sL(a+b)²/4. Squaring the sum retains the cross term. The squares determine magnitudes. Obtain signs separately from the recomputed intervals in the local record.

For `2L14nh_2867`, face (1,1,4,2) occupies slots 5 and 18. Number the terms from zero.

| Term | Corner | Cusp | Interval sign | Exact comparison |
|---|---|---|---|---|
| 0 | (1,1) | 0 | positive | Same square as 3 |
| 1 | (4,2) | 1 | positive | Same square as 4 |
| 2 | (1,0) | 1 | undetermined | Zero polynomial remainder |
| 3 | (1,2) | 0 | negative | Same square as 0 |
| 4 | (1,3) | 1 | negative | Same square as 1 |

The zero at index 2 is an algebraic identity. Its interval alone leaves the sign open. After removing it, `cancel_squares` first tries (0,1), which fails the cusp test. It takes (0,3) and then (1,4). Each accepted pair has opposite certified signs and equal exact squares. Check the same order in `zero_identities` of `evidence/2L14nh_2867/LOCAL_REPORT.json` and both false entries in `MASK.json`. A second zero, no zero or an unmatched term stops the check.

| Name | Exact zero indices in face order | Pairs tried | Different cusps | Accepted pairs |
|---|---|---:|---:|---:|
| 2L14nh_2867 | 2, 2, 2, 4 | 13 | 5 | 8 |
| 2L14nh_2868 | 2, 4, 2, 4 | 15 | 7 | 8 |

These eight face identities hold at the supplied algebraic shapes. To identify the shapes with a complete positive solution, use the certified enclosure assumption, the algebraic containment tests, the necessary cycle relations and the uniqueness bound in `PROOF_EN.md`. The offline replay returns a mask. A fresh native signature calculation requires the separate procedure in Part V §4.2.

### Checking local uniqueness

Open `D4/verified_routes/FACE2/evidence/3L14ah_6047/LOCAL_REPORT.json`. Use `relation.block` to order the four variables and `centres` to read their real and imaginary parts as rational numbers. In [Steps.csv](Steps.csv), follow `LOCAL106.py` in the same directory as the verifier. Keep the four equations in the order of `relation.relations`.

1. **Read the exponent.** The integer witness represents m times the embedded row e. The sign disappears on squaring, so `squared_powers` returns 2m e. Dividing out m could change the permitted roots. On nondegenerate shapes the signed monomial equation becomes F = P₊ − P₋ = 0. Each product takes the absolute powers from its own side of zero, in the column order z₀, 1−z₀, …, z₃, 1−z₃. An empty product is one.
2. **Check a derivative.** In the second row m = 2. Write wₖ = 1−zₖ. The polynomial is (w₀ z₁ z₂ w₃)⁴ − (w₁ w₂)⁴. At c = (i, i, 1+i, (1+i)/2), both products agree. Its gradient is (8+8i, −8+8i, −8−8i, 16+16i). In `partial`, omit one occurrence per term, retain the original product order and negate the term for wₖ. Subtract the derivative of the negative side. This works at a vanishing factor without division. Combining identical terms or changing parentheses can change interval endpoints.
3. **Check the centre and the inverse.** In `local_jacobians` all four residuals must vanish exactly over the Gaussian rationals. Read A from `exact.isolation.inverse`. Multiply it on the left of J(c) and check all sixteen entries against the identity. A missing nonzero pivot or a failed identity prevents acceptance.
4. **Enclose the derivatives.** Use the coordinate radius in `box_radius`, 1/1000000. For each real and imaginary coordinate x, round x−r down and x+r up on the grid of spacing 2⁻⁵¹². Evaluate the same products on this box X. For each entry of I−AJ(X), sum the four products in increasing index order before subtracting from the identity. Bound the modulus by the sum of upper bounds for the absolute real and imaginary parts.
5. **Compare the four rows.** Add the four bounds in each row. Read `row_bounds` as fractions. For this example they are approximately 0.0041735252, 0.0006815056, 0.0029345191 and 0.0003407528. The first row gives `max_norm_upper`. The decision uses the exact fractions. A row equal to or above one fails. An interval containing zero does not establish an exact zero.

For two zeros u and v in this convex box, integrate the derivative of z ↦ z−AF(z) along their segment. The complex maximum norm of u−v is bounded by q times itself, where q is the largest row bound. Since q < 1 the zeros agree. The exact centre provides one local zero. This argument needs no claim that the map sends the box into itself. To identify the intended shapes, separately establish the complete solution on the marked proposal, the applicability of the witnessed relations and containment of its four coordinate enclosures. Exact tilt cancellation and the mask checks follow separately.

**Which call produced the record?** In kits 197 and 199 and in FACE2, `fits_centre` tests individual candidates. `first_isolating_four` tries a tuple, and `verify_one` checks the selected witnesses and repeats isolation. A ValueError or a missing pivot (StopIteration) during a trial permits the next tuple. Other exceptions propagate. The prior centre is restored on exit. Exhaustion leaves the case unresolved. During final verification a failure stops the check. Kit 201 uses saved relations for its 30 ordinary cases. For example, read `RELATION.json` and `LOCAL_REPORT.json` under `D4/engine/PUB201_KIT/PROOF/CASES/2L13ah_2644/`. SPECIAL, FACE3R and FIELD2 use other checks.

### From a cusp crossing to a numbered witness

Start with [the procedure index](Steps.csv) and search [the offline guide](index.html) for `cycle_rows FACE2`, `cycle_rows 7145` or `tree_exponents 2867`. Row and column numbers start at zero. For n tetrahedra the unreduced matrix has 12n rows and 2n columns. Each corner (t,v) belongs to a cusp and has three outgoing crossings.

**Recover one crossing.** The gluing across face f sends tetrahedron t to u by an odd permutation p. Check that the inverse is the gluing at (u,p[f]) and that the label at v agrees with the label at p[v] for v different from f. In an oriented triangulation these odd face identifications give compatible complex charts. At corner v the side opposite f joins the two remaining vertices j and k. Write the four points in homogeneous coordinates as (1,0), (0,1), (1,1), (z,1) and write [ij] for a determinant. Sending v to infinity gives a side vector proportional to [jk]/([vj][vk]). Absorb the product of all three determinants at v into a corner scale. The resulting factor, up to sign, is [jk][vf].

| Opposite edge pair | Factor up to sign | Column receiving 1 |
|---|---|---|
| 01 and 23 | 1−z | 2t+1 |
| 02 and 13 | z | 2t |
| 03 and 12 | 1 | none |

The two scaled sides agree up to sign. Dividing the source factor by the target factor transports the corner scale. Subtract target exponents from source exponents and keep negative entries. On a complete Euclidean cusp the linear holonomy around a loop is one. Dropping the signs of the side vectors leaves a monomial with value ±1. Its square is one. This necessary equation alone neither selects a sign nor establishes completeness.

**Rebuild a numbered row.** Visit cusps in increasing order. At each cusp take the first (tetrahedron, vertex) in lexicographic order as root. A breadth-first search visits faces in increasing order and records the exponent sum s on the first path to each corner. Failure to reach every corner stops the check. For a crossing a to b with exponent change d, go out along the tree, cross and return along the tree. The row is s(a)+d−s(b). Emit rows in cusp, tetrahedron, vertex and face order, independently of discovery order. Keep reverse crossings, tree zeros and repeated rows. The reduced row space cannot recover a stored row number.

**Check an integer witness.** In `D4/verified_routes/FACE2/evidence/3L14ah_6047/LOCAL_REPORT.json`, read the second entry in `relation.relations`. Its block is [0,1,2,3]. In the matrix built from PROPOSAL.tri, the first eight entries are

| Row | z₀ | 1−z₀ | z₁ | 1−z₁ | z₂ | 1−z₂ | z₃ | 1−z₃ |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| R₅ | 1 | 0 | 1 | 0 | 0 | −1 | −1 | 1 |
| R₇ | 2 | −2 | 0 | 2 | −2 | 0 | −2 | 0 |
| 2R₅−R₇ | 0 | 2 | 2 | −2 | 2 | −2 | 0 | 2 |

All 52 other coordinates vanish. Thus the witness [[5,2],[7,−1]] gives 2E, where E is the extended exponent vector. In general, embed the eight entries in block order, multiply by the positive denominator m and check the sum in **every** column. The squared equation uses 2mE, here 4E. Dividing by m could discard roots of unity. In these four-tetrahedron cases check the four identities and the single internal edge of degree four before checking isolation and the two exact cancellations. The internal edge is a separate incidence test. Identifying the complete shapes still requires the geometric assumptions and box checks in Part V.

| Replay | How the matrix is used |
|---|---|
| Kits 197 and 199, FACE2 | ELIM118.relations constructs candidates. LOCAL106.verify_one rebuilds the matrix and checks the chosen witnesses. |
| Ordinary kit 201 | ADAPTER201 reads RELATION.json and calls verify_one directly. |
| SPECIAL in kit 201 | For 3L14ah_7145, VERIFY108 uses CERT108.json for 2, 21 and 18 identities. VERIFY109 reuses the last 18 in the existence check. These witnesses already give the stated vectors. |
| FIELD2 | VERIFY_LOCAL_STRUCTURE uses all rows to find local support. EXACT_CHECK and ISOLATE remove zeros and duplicates and sort the remaining tuples lexicographically. The 22 indices per name in NEWTON_HIGH.json refer to this list of 88 or 78 rows for 2L14nh_2867 or 2L14nh_2868, respectively. Opposite rows remain distinct. |
| FACE3R | The saved reflection replay imports the module without calling cycle_rows. |

An invalid permutation, inverse, orientation, cusp label or disconnected cusp stops the replay. An invalid index or a failed row identity stops the witness check. Such failures leave the proposed certificate unverified.

### Following a cancellation path

Use [Steps.csv](Steps.csv) to find the copy of LOCAL106.py belonging to the chosen case. The saved replays enter `local_tilt` in four directories. The other three copies supply definitions to their own kits. Their replays do not enter this function. Counts below exclude proposal searches.

| Directory below D4 | Caller of verify_one | Names using local_tilt | Where to inspect exact.tilt |
|---|---|---:|---|
| engine/PUB197_KIT/PROOF | GAUSSIAN.exact_certificate | 3 | CASES/name/fixed/proof.json |
| engine/PUB199_KIT/PROOF | GAUSSIAN.exact_certificate | 295 | CASES/name/fixed/proof.json |
| engine/PUB201_KIT/PROOF | ADAPTER201.gaussian_faces | 30 | CASES/name/LOCAL_REPORT.json |
| verified_routes/FACE2 | GAUSSIAN.exact_certificate | 2 | evidence/name/LOCAL_REPORT.json |

Replace name by a representative name. For 2L13ah_2644 the ordinary stage 201 adapter reads RELATION.json and uses the ordered centres already in LOCAL106. For 3L14ah_7145 the separate SPECIAL directory supplies an 18-tetrahedron calculation. FACE3R and FIELD2 have their own exact certificates. Importing LOCAL106 in any of these three directories does not add another local cancellation to this table.

**Form the five terms.** For vertex v of tetrahedron t, let S(v,f) denote the squared side opposite f in the vertex link, in the scale of the preceding section on local tilts. If y is the imaginary part of the shape, the triangle area is y/2. The squared circumradius is the product of its three squared sides divided by 4y². The cotangent opposite the side with square S is the sum of the other two squared lengths minus S, divided by 2y. Start with the two positive radii. For each shared vertex in increasing source order, let c be the sum of the two corresponding cotangents. The contribution has the sign of −c and squared magnitude S(v,f)c²/4. A zero coefficient is accounted for separately.

**Read one path.** Search for `scale_path FACE2`. In 3L14ah_6047 take face [0,3,2,0]. The pair with indices [0,2] starts at corner (0,3) and ends at (0,0). Each step is [source corner, crossed face, destination corner, squared scale ratio]. Divide the source squared side by its image squared side.

| Source | Face | Destination | Ratio | Running product |
|---|---:|---|---:|---:|
| (0,3) | 2 | (1,2) | 1 | 1 |
| (1,2) | 0 | (3,2) | 1 | 1 |
| (3,2) | 0 | (1,0) | 1/2 | 1/2 |
| (1,0) | 3 | (0,0) | 1 | 1/2 |

The other pair [1,3] has three ratios 2, 1/4 and 1. Each product gives the same test on squared magnitudes, 1/2 = (1/2) × 1. The signs in each pair are opposite and the two corners lie on one cusp. Term 4 is zero. Compare the first face [4,3,6,0] in 2L13ah_2644 by searching for `first_partner 2644`.

**Reproduce the stored choice.** For each least unused index, try larger unused indices in order. Only a path inside the block can supply the scale ratio. Breadth-first search visits faces in increasing order and records each corner at its first visit. Several choices can give valid cancellation. These conventions fix which paths and pairs appear in the saved report. If a term has no partner, this replay stops without trying a different earlier pair. A failed search does not determine the sign of the tilt. The identity at the candidate centres applies to the complete solution only under the isolation, containment and geometric hypotheses above.

### From a corner to a face interval

Use the two geometry entries in [Locations.csv](Locations.csv). The kit directories below are relative to D4/engine. The dispatch process loads its own copy of the parser. The adapter runs in a separate interpreter.

| Driver | Executed geometry routine | Input and next check |
|---|---|---|
| REPLAY177 | PUB205_KIT/exact/FACE176.py | TENSOR176 supplies two real cubic embeddings. Compare the face report and pass its unresolved faces to ZERO176. |
| ADAPTER203 | PUB203_KIT/PROOF/INTERVAL_TILT.py | Recheck the two Rouché bounds and evaluate the shape polynomials in the box of radius 2⁻³⁰⁰ in each coordinate. Check GLUE158 and the exact branch for the case. |

The first routine imports interval arithmetic and the triangulation parser from its local INTERVAL_TILT. The gate in PUB203_KIT uses the file at the kit root for parsing. Neither call invokes geometry in those two files. For the other saved routes and the seven local masks, look for INTERVAL106 and the local proof code. A shared filename does not identify the test.

1. **Input.** Match the oriented shapes to tetrahedra. Each lower bound for Im(z) must be positive. Both routines use integer endpoints in units of 2⁻⁵¹² with outward rounding. Division by an interval containing zero and a square root with a negative lower bound stop the run.
2. **Corner triangle.** Write D(j,k) for the squared determinant of vertices j,k in the order ∞, 0, 1, z. At v the squared side jk is D(j,k)/(D(v,j) D(v,k)). The area is Im(z) divided by twice the product of the three determinants squared at v. With side lengths a,b,c and area A, the circumradius is abc/(4A).
3. **Cusp normalization.** Start at the first corner of each cusp with squared scale one. Transport it across face f by the ratio of the two squared lengths of the shared side. Read scale_tree as a parent corner and the face crossed from it. A revisit must overlap the first scale. An empty or disconnected cusp fails. Divide the scaled squared radii by the total scaled area before taking square roots. Exact consistency requires the separate gluing calculation.
4. **Paired face.** Visit the smaller slot first. Each side contributes its opposite radius minus three products of a radius and a cosine, as in Part II (6.3). For each shared vertex replace the two products by half the normalized shared length times the sum of the two cotangents. This gives five terms. The two enclosures must overlap. They use the same shapes and supply a consistency check.
5. **Decision.** Only the eight-term interval controls sign. A strictly negative upper endpoint gives an opaque face. A positive lower endpoint is rejected by the caller. Otherwise both term lists remain available to the exact check, even when the five-term sum has a definite sign. The approximate midpoint has no role in this decision. Check two face pairs per tetrahedron and both slots of every pair.

Across the 33 polynomial examples, 1,786 pairs have a strictly negative tilt bound and 126 require exact witnesses. For local reports the adapter compares the interval record with the stored record. The other branches check the algebraic witnesses directly. The final mask is bound to the named proposal. Search the offline index for `five_terms 1007` or `cusp_tree 7210`.

### Reading the five terms

FACE176 gives 58 strictly negative faces and two undecided faces in FACE_RESULT.json. On each undecided face the first two terms are radii. The next three correspond to shared vertices in increasing order on the first side. ZERO176 checks exact numerators and transports squared lengths only within one cusp. A pair requires strictly opposite signs and equal squared magnitudes at a common scale. Indices start at zero.

| Face | Opposite pairs | Zero numerator |
|---|---|---|
| (4,2,6,0) | (0,2), (1,3) | 4 |
| (5,0,7,3) | (0,2), (1,4) | 3 |

Compare ZERO_RESULT.json and the opacity mask in AUDIT176.json. All five terms must be accounted for once. An interval containing zero merely leaves the sign open. These checks assume the saved triangulation and shape convention. A fresh identification with the input diagram, peripheral transport and verified native certification are separate obligations.

## Terminal paths in 14C5 and 14C6

Use Part III §4.2, Part IV §2.6 and Part V §3.3 with E05 and E06. From the extracted v2 directory, with a C compiler on PATH and a writable directory outside the distribution, run

```sh
unset PYTHONPATH PYTHONOPTIMIZE
w=$(mktemp -d)
sh D3/check.sh 14C5 replay "$w/14C5"
sh D3/check.sh 14C6 replay "$w/14C6"
```

Both commands regenerate the C10 maps and check the C11 orbit enumeration. The ledger command alone only reconciles totals.

**14C5.** In `14C5/data/paths86678.tsv` read each path from its node to its anchor. F and C refer to the one-based positions in the forest of `D3/14C5/c13/RESULT_D5.json` and the certificates of `D3/14C5/c14/EXTRA16_PRIORITY.json`. A plus sign follows the stored direction. A minus sign reverses it. A lone dash denotes an empty path. Breadth-first traversal minimizes the number of records, with each multi-move certificate counting once. The moves themselves are checked in `D3/five.py`.

Contract the 453 open trees. The 141 oriented internal records give 126 edges after accounting for 15 opposite pairs. The 327 connected components each have one exit to an anchored tree. Since 453 − 327 = 126, the contracted graph is a forest. Check the 1,058 new assignments separately from the 7,462 split witnesses in `sides7462.tsv`. For a split, complement the C83 lower mask before transporting the upper mask to C13. Several upper masks may be valid.

**14C6.** In `D3/14C6/RESULT.json`, 822 edges partition 1,170 nodes into 348 trees. Check 74 direct representatives and 269 reductions, then compare every base assignment. Four residual paths come from `EXTRA_RESULT.json`. Only the null certificate for `38081:753` is supplied by `LAST_RESULT.json`. Its successive crossing counts are 16, 16, 16 and 14. Each path must end in a tree already anchored before these five additions. Compare `14C6/data/verified.json` byte for byte with `D3/14C6/VERIFIED.json`, including all final assignments.

These two replays support their own domain bounds. The combined upper bound requires the generation, paths and terminal checks for all 17 domains.
