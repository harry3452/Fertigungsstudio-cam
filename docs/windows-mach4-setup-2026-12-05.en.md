# Mach4: same-tool setup

[Deutsch](windows-mach4-setup-2026-12-05.md) · [English](windows-mach4-setup-2026-12-05.en.md)

Post → Output scope → **Entire setup · one tool**. All current facing/contour operations are output together in tree order, including hidden ones. Single-operation mode remains available. One tool and shared length reference, RPM and coolant mode; feeds and spindle direction come from each strategy. Other tools, unsupported strategies, missing, stale or preview-only paths block the entire setup. No silent omissions.

Between operations: retract to the highest clearance of all sources, move XY to the next start, then Z to that operation's own clearance. Spindle/coolant stop between sections and restart as specified. One initial length activation and M0 inspection stop, one program end. No T/M6 changes or assumed machine parking moves. Source/order checks run again before download. Setup options are stored separately from single-operation options in project-v6; regenerate NC after reopening.

Automated evidence: 18 JS suites, including 48 independently replayed setup/frame/length combinations, mixed clearances, feeds, spindle directions, ordering and rejection cases. Browser with real CAM checks facing/contour, hidden operations, common retract, complete download, reordered-source rejection, named errors, English controls and option persistence. Updater checks seven compatible baselines and original backups.

The user reviewed the previous single-operation code and said it looked good; this is not execution in Mach4. New setup output awaits user testing. No collision or machine approval. Tool changes, other strategies and then collision checking remain next steps.

[Update sources](../windows/updates/mach4-setup-2026-12-05/) · [Base post and command reference](windows-mach4-post-2026-12-05.en.md). Development branch dev/mach4-post-20261205; not included in the complete 0.3.4 installer.

Follow-up: [additional strategy support](windows-mach4-strategies-2026-12-05.en.md), including surface roughing and linked finishing.
