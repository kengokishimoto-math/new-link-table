# New Link Table

Data and computational verification materials for *A New Table of Prime Non-Split Links and Their Geometric Classification*, by Kengo Kishimoto (Osaka Institute of Technology).

**Data edition PUB384; hyperbolic verification update PUB386 — Version 1.0.0 release preparation.** The release assets are currently in a draft release; they become downloadable when the release is published.

The table contains 115,702 types of prime non-split links with at least two components and at most 14 crossings, up to mirror image and disregarding component orientations and order. The geometric counts are 114,796 hyperbolic, 20 Seifert fibered and 886 JSJ. The correspondence table covers 120,574 historical Hoste–Thistlethwaite names.

## Three entry points

1. [Electronic Diagram Collection](https://kengokishimoto-math.github.io/new-link-table/) — browse and search link diagrams.
2. [Link table data (Releases)](https://github.com/kengokishimoto-math/new-link-table/releases) — `NEW_LINK_TABLE_CSV_PUB384.zip` (5,792,265 bytes), containing LinkTable.csv, HT_Correspondence.csv, documentation and a standalone data checker.
3. [Computational verification materials (Releases)](https://github.com/kengokishimoto-math/new-link-table/releases) — `NEW_LINK_TABLE_VERIFICATION_PUB386.zip` (511,577,668 bytes), containing the tables, geometric evidence and 17 adopted conditional upper-bound routes.

Use [SHA256SUMS](SHA256SUMS) or the release asset `SHA256SUMS_PUB386.txt` to check the downloads.

## Start here

Extract the selected archive once into a new empty directory. For the CSV archive, follow its README and run:

```sh
python3 -B -S VERIFY_DATA.py
```

For the computational verification archive, use Linux and Python 3.11 or later, and a C++17 compiler and a C compiler where required. Run from the extracted archive root:

```sh
python3 -B -S VERIFY.py check
```

The expected final line is `PASS_DATA_GEOMETRY_CLOSURE_AND_17_DOMAIN_INCLUDED_INPUTS`. This is an integrated input and consistency check, not a fresh replay of every mathematical proof. See the archive's README.md, REPLAY_GUIDE.md, COVERAGE_ROUTES.csv and module documentation for the scope and commands of individual mathematical replays. Do not use Python -O or -OO. Use fresh output directories outside the archive. Install external dependencies separately.

The hyperbolic module provides the unchanged decorated isometry signature index and replay routes covering all 114,796 hyperbolic links: 114,422 verified API cases, 367 existing exceptional cases and seven cases with exact face certificates. See `geometry/hyperbolic/README.md` for the commands, certificate scope and software requirements.

Earlier mathematical replays, saved evidence and fresh computations are distinguished in the archive. The historical census qualifications and fixed lower-table assumptions remain in force. Not every selected-package interface has been fully replayed in this edition. The JSJ evidence establishes the geometric type, not a complete JSJ decomposition.

## Citation and reuse

See [CITATION.cff](CITATION.cff), [LICENSE-SCOPE.md](LICENSE-SCOPE.md), [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md), [LICENSE-CODE.txt](LICENSE-CODE.txt) and [LICENSE-DATA.txt](LICENSE-DATA.txt). Original eligible data and code are covered by CC BY 4.0 and MIT respectively, within rights held. Third-party materials retain their original terms. The original HT DT source CSV is not included.

No public release, DOI or arXiv identifier has yet been assigned.
