#!/bin/sh
# Same HTML test payload as Windows. Never installs a Windows executable.
set -eu
ROOT=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
APP=${1:-"${XDG_DATA_HOME:-$HOME/.local/share}/cnc-pathforge-studio/current"}
APP=$(realpath -- "$APP")
TARGET="$APP/_internal/ui/CNC-PathForge-Studio.html"
SOURCE="$ROOT/CNC-PathForge-Studio.html"
EXPECTED='e5f5c80ac12b9516685268f2287215cb8ff0afa81936c0b44f2b2a7243cdae41'
BASES='4cea28da808137f517952060a49ef0aca81ccd173d2ab0b7d9d379f4b9702e85 32e4de65a0b9e07613f030d2983a42d7ce7abf28f6764c7363794d222acd285e 1b3686bde06d959f1336e951b0ca29bf71c0c1201f5a55a296e029883c6971c3 43d9592210537bb57f736184ed4ea2366a9604e97a21973a8750abff0605bf59 b3769d9862fa466f2c37b7530d95ed718201b4fe13cc70224885a04f3683e6ec ea9095b5c2e607e0bfc7ec9ed9bee33a388acb4f6810029439776e91529189ae d0b07d2beab07d479627d050a7356121a60c807b66f63d96119f6a82c3ba7a24 9b39d7edcbfcf32d0224a2b8806fb4d394925fce79b9f60d39617e98099d3ea6 6b4d6e267f7dbf96aa03f3275defe8d91d68e4b9ee1fd05ca9f94efe4911db76 2721b08ef92f952524126ab188e258856ef06a299a3683301d9579447a1599bb 89f9ac2c58d03cdcaa232181923ffc111ec79eb02df9d93996ed68f9cfb2b12a'
[ -f "$APP/CNCPathForgeStudio" ] && [ -f "$TARGET" ] && [ ! -L "$TARGET" ] || { echo 'Choose the complete Linux app directory / Vollstaendigen Linux-Programmordner waehlen.' >&2; exit 1; }
for PROC in /proc/[0-9]*/exe; do
 [ -e "$PROC" ] || continue
 EXE=$(readlink -f -- "$PROC" 2>/dev/null || true)
 [ "$EXE" != "$APP/CNCPathForgeStudio" ] || { echo 'Close PathForge first / PathForge zuerst schliessen.' >&2; exit 1; }
done
ACTUAL=$(sha256sum -- "$SOURCE" | cut -d ' ' -f 1)
[ "$ACTUAL" = "$EXPECTED" ] || { echo 'Invalid update checksum / Update-Pruefsumme falsch.' >&2; exit 1; }
CURRENT=$(sha256sum -- "$TARGET" | cut -d ' ' -f 1)
[ "$CURRENT" != "$EXPECTED" ] || { echo 'Already installed / Bereits installiert.'; exit 0; }
case " $BASES " in *" $CURRENT "*) ;; *) echo 'Unknown application state; unchanged / Unbekannter Programmstand; unveraendert.' >&2; exit 1;; esac
mkdir -p -- "$APP/Backups"
BACKUP=$(mktemp -d "$APP/Backups/Fraesstrategien-$(date +%Y%m%d-%H%M%S)-XXXXXXXX")
cp -- "$TARGET" "$BACKUP/CNC-PathForge-Studio.html"
[ "$(sha256sum -- "$BACKUP/CNC-PathForge-Studio.html" | cut -d ' ' -f 1)" = "$CURRENT" ] || exit 1
STAGE=$(mktemp "$(dirname -- "$TARGET")/.cpf-turning-XXXXXXXX")
MOVED=0
cleanup() {
 STATUS=$?
 if [ "$STATUS" != 0 ] && [ "$MOVED" = 1 ]; then cp -- "$BACKUP/CNC-PathForge-Studio.html" "$TARGET" || echo 'Restore backup manually / Sicherung manuell wiederherstellen.' >&2; fi
 rm -f -- "$STAGE"
 exit "$STATUS"
}
trap cleanup EXIT
trap 'exit 1' HUP INT TERM
cp -- "$SOURCE" "$STAGE"
[ "$(sha256sum -- "$STAGE" | cut -d ' ' -f 1)" = "$EXPECTED" ] || exit 1
mv -f -- "$STAGE" "$TARGET"
MOVED=1
[ "$(sha256sum -- "$TARGET" | cut -d ' ' -f 1)" = "$EXPECTED" ] || exit 1
echo '3D turning test update installed. Restart PathForge and recalculate paths. / Fraes-Testupdate installiert. Neu starten und Bahnen neu berechnen.'
echo "Backup / Sicherung: $BACKUP"
