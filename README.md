# New Link Table

Kengo Kishimoto, Osaka Institute of Technology

Data and verification materials for [*A New Table of Prime Non-Split Links and Their Geometric Classification*](https://arxiv.org/abs/2612.16549v2).

**Version 2.0.0** This edition covers Parts I–V. Section 4 of the revised article describes the computations in greater detail. The only ancillary file for arXiv v2 is the revised *Supplementary Data Guide*. The two CSV tables are unchanged from [arXiv v1](https://arxiv.org/abs/2612.16549v1). You can find both tables and their license files in `v2/PartI/` after extracting the release archive. References to arXiv v1 in the archive reflect the version available when the data were released.

The table lists 115,702 prime non-split link types with at least two components and at most fourteen crossings. We identify mirror images and disregard component order and orientation. The geometric classification gives 114,796 hyperbolic types, 20 Seifert fibered types and 886 JSJ types. The correspondence assigns 120,574 historical Hoste–Thistlethwaite names to representatives.

## Install the complete edition

The [v2.0.0 release](https://github.com/kengokishimoto-math/new-link-table/releases/tag/v2.0.0) has two assets, `NLT-v2.0.0.zip` (380,866,246 bytes) and `SHA256SUMS`. The repository source archives omit the verification tree.

Use a new empty directory containing just the two downloaded assets. Compare the ZIP digest with `a4552190a40888c634f38ec3abc615e96542d5d9165fd142aea86e445261d2f8`. On Linux run

~~~sh
set -eu
sha256sum --quiet -c SHA256SUMS
test ! -e NLT-v2.0.0
unzip -q NLT-v2.0.0.zip
cd NLT-v2.0.0
sha256sum --quiet -c SHA256SUMS
~~~

Read START.md and open docs/v2/index.html locally. The reader root is v2. Keep all generated files outside the installation. The two files named SHA256SUMS above cover the download and its contents respectively. The reader has a further inventory for the verification commands.

## Choose a starting point

- Browse the [Electronic Diagram Collection](https://kengokishimoto-math.github.io/new-link-table/).
- Start with [Part II · Mathematical Foundations of the New Link Table](docs/v2/NLT_v2_PartII_EN.pdf) for the mathematical conventions and hypotheses.
- Follow a procedure in [Part III · Algorithms and Implementation](docs/v2/NLT_v2_PartIII_EN.pdf). Each entry in the [reading index](docs/v2/Reading.csv) gives a printed body page and a PDF page.
- Inspect the witnesses in [Part IV · Computational Certificates](docs/v2/NLT_v2_PartIV_EN.pdf). For example, use E03 to compare both endpoint maps with the [68 dart images](docs/v2/records/Darts.csv). The [file index](docs/v2/EvidenceFiles.csv) gives paths relative to the verification root.
- Use the [Parts III and IV companion](docs/v2/NLT_v2_III_IV_Companion_EN.pdf) to locate the implementation and the conditions for each claim. The [implementation index](docs/v2/Implementation.csv) and [certificate index](docs/v2/Certificates.csv) follow the section numbers of the mathematical text.
- Read [Part V · Reproduction Guide](docs/v2/NLT_v2_PartV_EN.pdf). Page iv gives starting points for the four tables in the article. Page v indexes the evidence.
- To search offline, open [index.html](docs/v2/index.html) from the extracted [guide directory](docs/v2/). Search all 142 sections, 24 evidence entries, 59 commands and [846 source locations in selected procedures](docs/v2/Steps.csv). Search for `exclude_local` (E13), `decorated_key` (E11) or `match_groups` (E06) to follow the decisions below. Each step gives a source file, line number and function name. The kit 199 reflection module is imported but its audit is unused by the supplied cases. The [evidence index](docs/v2/Evidence.csv) and [command index](docs/v2/Commands.csv) also work as plain CSV files.

From the reader root, for E02 run `python3 -B -S Orbits.py` after preparing the environment below. A C compiler is required. Compare the entire output with `D3/expected/orbits.out`. For E11 use both `standard` and `rebuild`.

## Check the tables

From the extracted NLT-v2.0.0 directory, enter `v2` as shown below. It contains `VERIFY.py`, `PartI/LinkTable.csv` and `PartI/HT_Correspondence.csv`. Use a read-only copy on Linux with CPython 3.11 or later and assertions enabled. Choose an executable temporary directory outside the reader.

~~~sh
set -eu
cd v2
unset PYTHONPATH PYTHONOPTIMIZE
w=$(mktemp -d)
export TMPDIR="$w" TEMP="$w" TMP="$w"
sh D1/reader/check.sh check
sh D2/reader/run.sh A
~~~

Each script prints the log location and compares the remaining lines with its fixed output. Inspect the status and standard error there. Case A illustrates how the dimensions of linear systems over the field with seven elements distinguish two representatives.

## Scope of the checks

In Part V, the coverage ledger records a conditional upper bound of 115,702. Chapter 3 describes separate commands for generation, paths and terminal certificates. Chapter 4 distinguishes saved receipts from geometric recertification under the stated software and mathematical assumptions. A numerical diagnostic alone does not certify a signature. The JSJ evidence establishes geometric type without giving a complete decomposition. Chapter 5 explains the eight comparisons and the crossing counts.

Chapter 6 starts from the supplied correspondence and saved evidence. To start from external DT codes, obtain the separate inputs identified in §6.2. The original HT database and wheel are excluded. Chapter 3 includes separate GPLv2+ files for [4,276 signed DT arrays](docs/v2/Sources.md#historical-dt-records-inside-the-reader) and [1,424 HT-derived PD arrays](docs/v2/Sources.md#historical-pd-records-inside-the-reader). Each has an accompanying COPYING file. The external replay follows saved paths. The full HT run regenerates the base forest for 142 from C65 and uses seven supplied base tables. See the chapter guides for compilers, libraries and storage requirements.

## Follow a decision

Use the evidence numbers in the [offline index](docs/v2/index.html). The first command opens the check. The last column identifies the extra evidence needed for the conclusion.

| Evidence | Start with | What to check next |
|---|---|---|
| E01–E02 | 3 all shadows | Use 3 orbits for the formula and three worked examples. The generation theorem supplies the completeness argument. |
| E03–E06 | 2 B and 3 domains | Check the endpoint maps, then the [split witnesses and terminal paths](docs/v2/Sources.md#terminal-paths-in-14c5-and-14c6). Appendix A lists all 17 domains. |
| E07–E09 | 4 hyper | Trace the meridians and the full decorations. See [the route guide](docs/v2/Sources.md#selected-checks-in-the-source) for local masks, saved proofs and fresh comparisons. |
| E10–E12 | 2 A and 5 rebuild | Follow the [eight tests and residual pairs](docs/v2/Sources.md#from-keys-to-decisions). Check the mixed pair with 2 C, 4 types and 4 hyper. |
| E13–E15 | 4 prime and 5 table1 | Check the 906 nonhyperbolic rows. Use the detailed bounds and distinctness argument before taking cumulative differences. |
| E16–E19 | 4 types | Check both sides of each torus and the Seifert exclusions. Use 5 models for the table comparisons. |
| E20–E24 | 6 ledger | Use 6 figures for panel labels and 6 table2 for the counts. Section 6.2 of Part V covers the separate external DT check. |

## Editions and reuse

[Version 1.0.0](https://github.com/kengokishimoto-math/new-link-table/releases/tag/v1.0.0) remains available for citation and comparison. Its archives are `NEW_LINK_TABLE_CSV_PUB387.zip` and `NEW_LINK_TABLE_VERIFICATION_PUB386.zip`. Verify both archives with `SHA256SUMS_PUB387.txt` from that release or the repository’s [top-level SHA256SUMS](SHA256SUMS).

For version 2.0.0, use `SHA256SUMS` from the v2.0.0 release. Part V identifies the external inputs for additional checks.

Each complete [Part I table](docs/v2/Sources.md#part-i-tables) is offered under GPL v2 or later upon authorized release. Keep its .csv.license notice and v2/PartI/COPYING with the CSV. The separate CC BY offer for eligible original contributions adds no conditions to GPL use.

The release includes 40 further evidence files under GPL v2 or later. See v2/Reuse/README.md for the individual notices and v2/Reuse/COPYING for the terms. The separate CC BY 4.0 grant covers the coordinates in v2/D6/reader/data/trace.json and the line drawings they reproduce. It excludes the rest of the article, including captions, layout, tables and other illustrations.

Consult [sources and reuse](docs/v2/Sources.md), [routine locations](docs/v2/Locations.csv) and the bundled v2/NOTICES.md. The reader includes source and attribution notes. Third-party materials retain their own terms.

## How to cite

Please cite both the article and the edition you used.

- Kengo Kishimoto. *A New Table of Prime Non-Split Links and Their Geometric Classification*. [arXiv:2612.16549v2](https://arxiv.org/abs/2612.16549v2) (2026).
- Kengo Kishimoto. *A New Table of Prime Non-Split Links and Their Geometric Classification — Data and Verification Materials*. [New Link Table](https://github.com/kengokishimoto-math/new-link-table), version 2.0.0.

For computations, include the evidence key, command, input digests and software versions. See [CITATION.cff](CITATION.cff) for the citation metadata.
