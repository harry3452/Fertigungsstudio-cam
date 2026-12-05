# Standard tools and cutting-data calculator

[Deutsch](windows-standard-tools-2026-12-05.md) · [English](windows-standard-tools-2026-12-05.en.md)

As of 2026-12-05 · branch dev/mach4-post-20261205 · user testing pending.

## Included

| Group | Templates |
| --- | ---: |
| HSS, HSSE-Co and solid-carbide twist drills | 117: 39 sizes per family, 1–20 mm at 0.5-mm intervals |
| Milling tools | 135: end, roughing, ball, corner-radius, face, tapered, chamfer and threading tools |
| Turning tools | 42: external/internal holders, boring bars, parting and threading variants |

The library list and editor display original schematic SVG drawings based on editable nominal dimensions. These are generic tool forms, not verified manufacturer SKUs. Drawings do not extend toolpath/collision geometry support. Turning CAM is still a future feature.

## Usage

On first start, missing templates are appended to existing milling, turning and drilling libraries. Existing tools and material data remain intact. Matching library names are reused; missing libraries are created. A one-time internal library backup precedes persistence. A storage failure cancels the addition. Holders and STEP holder data remain separate and preserved. Keep your own library export too.

Older projects can contain their own tool list: use **Tool library → Add standard tools**. This button also deliberately restores deleted templates; restarting does not. Repeated additions are idempotent. Projects now support up to 3000 tools; older applications with a 300-tool limit cannot open larger projects. After changing project tools, recheck/recalculate existing toolpaths before posting.

**Edit tool** provides Vc, spindle speed n, table feed F and an optional RPM cap. Calculations work in both directions:

- Milling: F = n × z × fz; fz = F / (n × z).
- Drilling/turning: F = n × f; feed per revolution rather than per tooth.
- n = 1000 × Vc / (π × D); for turning, D means workpiece diameter, not holder shank diameter.

Example: F600 mm/min, n12000 rpm, z2 give fz0.025 mm/tooth. Strategy overrides remain editable. Legacy drill profiles without explicit units convert while preserving their previous table feed. Thread tools with revolution feed use their stored pitch; no threading cycle is implemented by this addition.

## Starting values and files

Profiles are generated for recognized aluminium, steel, stainless steel, cast iron and plastic groups. Unknown materials receive no invented cutting data. All nominal dimensions and starting values need checking against your actual tool, material and machine; insert/holder combinations are generic forms.

The public [JSON](../windows/catalogs/standard-tools-20261205.json) and [CSV](../windows/catalogs/standard-tools-20261205.csv) contain generic templates with three example materials only, no private user records. In-app addition uses your own materials. CSV is a reference list; JSON is an interchange/reference dataset, not a newly promised import dialog.

## Validation and update

Passed: 22 JavaScript suites; 67 inline scripts parsed; six canonical modules and DE/EN catalogs checked against embedded copies. Real browser checks cover existing libraries, original-data backup, drawings, drill-unit migration, bidirectional arithmetic, RPM cap, English controls, preserved user names and project roundtrip above 300 tools. Existing tool-data transfer into four operation types also passed.

Cumulative ZIP: CNC-PathForge-Standardwerkzeuge-Testupdate.zip in local Update-Downloads. [Updater source](../windows/updates/standard-tools-2026-12-05/Update-Standardwerkzeuge.ps1). Twelve known source versions are validated and the original file backed up; unknown versions rejected. Nothing is installed automatically. main/full installer 0.3.4 unchanged. User testing of this update is pending.

## Technical references

[Sandvik milling formulas](https://www.sandvik.coromant.com/en-gb/knowledge/machining-formulas-definitions/milling-formulas-definitions) for n/F/fz; [Sandvik turning formulas](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-turning-metric-enu.pdf) for revolution feed. [Gühring drill catalog](https://guhring.com.au/downloads/catalogues/Guhring-drills.pdf) as a reference for common drill families and standard lengths. [Dormer Pramet](https://www.dormerpramet.com/us/en/what-cutting-data-should-I-use-and-where-can-I-find-it/) explains tool/material-dependent cutting data. Numerical starting profiles here are generic templates, not copied manufacturer recommendations.
