# STEP edge picking and frozen viewport - 30 November 2026

**Updated test status:** Initial positive feedback is provisional. The user reports further problems; detailed testing and reproduction information are pending. Not finally accepted.

[Deutsch](windows-step-auswahl-2026-11-30.md)

Status: reproduced on the specific user model, correction verified on both local STEP fixtures. The user confirmed the corrected installed application works on 30 November 2026 and authorized completion. The previous model-picking FIX failed the user test.

The user identified Test inv.stp; testteil.step is in the same local folder. Both were used only as local developer inputs. No model bytes, embedded fixture payloads or previews were added to Git.

Root cause: located CAD contour records from CADGeometry.locate do not contain original segments records. Z-edge extraction nevertheless called wire.segments.filter, raising TypeError and interrupting the drawing loop. Picking and subsequent visible camera movement therefore failed. Earlier synthetic STL tests missed this STEP contract.

Fix: use original, optionally rotated STEP topology with curve-segment records. Circle centres are translated into the same placed coordinates as mesh edges. Pure edge extraction also tolerates absent optional segment lists without throwing. Curved edges are not automatically treated as straight.

Evidence: Test inv.stp provides 30 candidates. For both local parts an actual screen click selects a real edge and aligns it to Z. Right drag changes camera state AND triggers fresh canvas drawing before selection and after selecting/closing setup. No uncaught JS errors; 37 embedded scripts pass syntax.

Regression tests: part-orientation.test.cjs covers located contours without raw segments. step-axis.browser.cjs takes local files only through CPF_STEP_SOURCE, CPF_STEP_PREVIEW and CPF_STEP_TOPOLOGY; run with an isolated Chromium/Edge debug port 9350, never a personal profile. Fixture files are not bundled.

Update directory windows/updates/step-auswahl-2026-11-30 accepts SHA256-checked prior picking/Z/speed-scale builds. Result HTML b1bc4a88256da79a51e43974fb20a03334888ccf769fa3ae1f6a70e09c7890b4. No automatic installation. This does not establish a general fix for the separate target-face issue.


## Test-status clarification, 30 November 2026

The user clarified that the initial positive feedback was provisional: behavior is not yet as desired and further problems remain. Detailed practical testing and reproduction information will follow later. Revision 33a50e1 is not finally accepted. No further feature changes today.
