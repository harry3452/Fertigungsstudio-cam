# Apply setup once at the end – 10 December 2026

[Deutsch](setup-workflow-2026-12-10.md)

Setup → Next → Stock → Next → Work origin → Apply setup. Previous individual Save/Apply controls are hidden. Tabs remain directly accessible. Inputs are retained in a shared draft; the actual project changes only on final application. File → Save still writes the project file.

Machine, WCS, stock, model placement and work origin are validated together before application. Invalid inputs block navigation or the entire application without partial changes. Cancel or explicit closing discards all setup changes, including Z orientation. Material/machine libraries remain separate master-data editors with their own record-saving actions.

Automated validation: back/next tabs retain inputs, project unchanged before application, top/bottom allowances, draft WCS/origin, invalid origin without partial application, single final commit, Cancel and X, orientation/model restoration on cancellation, existing calculated path preserved and DE/EN. Existing cylinder/direct edge/origin workflows adapted to final application and checked. 52 numerical suites and exact module embedding/syntax passed. On 10 December the user confirmed the new setup workflow as “much better”. This positive feedback concerns usability, not full strategy or machine acceptance.

Private ZIP: close app, extract, run Update-starten.cmd. No automatic installation or GitHub upload. Includes all accumulated previous local changes. Personal NC export retained; not for public distribution. Linux shares the same UI; new native Linux acceptance pending.
