# New Link Table

Data and verification materials for *A New Table of Prime Non-Split Links and Their Geometric Classification*, by Kengo Kishimoto (Osaka Institute of Technology).

**Edition PUB29 — private preparation; not yet published.**

The table contains 115,702 types of prime non-split links with at least two components and up to 14 crossings: 114,796 hyperbolic, 20 Seifert fibered, and 886 JSJ types. The correspondence table covers 120,574 historical Hoste–Thistlethwaite names.

## Data and verification

The intended release asset is `NEW_LINK_TABLE_DATA_PUB29.zip` (104,179,329 bytes). See [SHA256SUMS](SHA256SUMS) for its checksum.

After downloading the asset from Releases, extract it once into a new empty directory. Read the README.md and supplement.pdf **inside the archive** for the data layout and complete verification instructions. The compact PD/DT lookup table and HT correspondence table are in `C23/P13/data/` within the archive.

Python 3.11 or later and a C++17 compiler are required for the documented mathematical checks. For example, from the extracted package root:

```sh
python3 -B VERIFY_CANDIDATE.py --stage inventory --out ../check_inventory
python3 -B VERIFY_CANDIDATE.py --stage records --out ../check_records
```

Do not use Python -O or -OO. Original HT DT data are external inputs and are not distributed in the archive. Saved-report bindings, explicit certificates and fresh computations have different scopes. The checks do not rerun the complete shadow census or all native geometry computations; the historical census qualifications and fixed lower-table completeness assumptions remain in force.

## Citation and reuse

See [CITATION.cff](CITATION.cff), [LICENSE-SCOPE.md](LICENSE-SCOPE.md), and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Original eligible data and code are covered by CC BY 4.0 and MIT respectively, within rights held; third-party materials are not relicensed. The full license texts are included in the data archive.

No public release, DOI or arXiv identifier has yet been assigned.
