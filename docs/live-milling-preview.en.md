# Experimental live Rust milling preview

Four buttons select facing, rectangular outside contour, rectangular pocket and drilling. With the local server they open calculation dialogs; directly opened HTML only shows illustrative demo paths and a disconnected-server status.

Run cargo run --locked --offline --example preview_server, or Start-Fertigungsstudio.cmd, and open its loopback URL. Facing uses stock/tool/depth/step/feed inputs. Outside contour offsets stock; pocket uses X/Y margins; drilling uses four symmetric points. Peck zero means no intermediate retract, positive peck fully retracts after each step. The saved preview library contains milling tools only; drill data is separate, without real tool changes.

POST /api/facing keeps its 11-number input and fertigungsstudio-facing-v1 output; other operations use dedicated endpoints and neutral paths. Loopback/same-origin checks remain active. Cancellation never displays a partial path. See milling-operations.md for detailed contracts. Tests: cargo test --locked --offline --workspace --all-targets and node prototype/test-live.cjs after server build.

[Deutsch: dated original](live-milling-preview.md) · [English documentation index](README.en.md)
