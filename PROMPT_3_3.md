# Prompt 3.3 export test

This branch contains changes to the exported HTML5 build. The GDevelop project
source is not included here. Re-exporting from GDevelop will overwrite these
runtime changes unless they are also applied in the editor.

## Play locally

From this folder, run `node serve.cjs`, then open
http://127.0.0.1:8080. Press Ctrl+C to stop the server.
Node.js is required. You can also deploy this branch with GitHub Pages to
test the hosted export.

On Windows, you can instead run `powershell -ExecutionPolicy Bypass -File .\serve.ps1`
from this folder. This uses the built-in PowerShell TCP server and does not
require Node.js or administrator access.

## Changes

- Migrated selected dialog, status and Almanac panel definitions to the
  existing thin-border 9-patch textures, retaining their original dimensions.
- Battle action backgrounds use 9-patch panels and responsive positioning.
  The original input objects remain in place with transparent drawing.
- Added a fit view for boards at least 9 by 9. Pointer input releases the
  initial fit so the existing camera controls can be used.
- Existing exported button-state logic remains in place. Battle action
  panels also show selected and disabled states where applicable.

The HTML5 export cannot add native GDevelop editor behaviors or repair
invalid parameters in the editor's event sheets. Apply those changes in the
editable project before the next export. Other UI drawing objects are retained.

## Automated checks

Run `node tests/export-smoke.cjs` with Node.js 24 and Chrome installed.
Set `VA_CHROME` to the Chrome or Edge executable if needed. The test opens
a temporary headless browser profile and checks Battle rendering at three
viewport sizes, AGI priority, PAR deflection, SPD accumulation, cooldown
cleanup and the large-board fit. It uses synthetic combat state and does not
replace a full playthrough or editor validation.
