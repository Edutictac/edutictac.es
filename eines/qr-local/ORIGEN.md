# QR Local

Aplicació de Kriss, versió 2.6.2: https://github.com/KrisOsoM/qr-local

Llicència MIT; vegeu LICENSE i THIRD_PARTY_NOTICES.md. Adaptació EduTicTac: enllaç de retorn al portal.

Correccions pròpies que cal conservar si s'actualitza la versió (proves en `tests/eines.spec.js`):

- `csvEscape`: neutralitza les fórmules de full de càlcul en `manifest.csv`.
- `tableFromRows`: numera les columnes amb el mateix nom perquè cada una conserve les seues dades.
- `parseXLSX` i `tableFromRows`: rebutgen les cel·les fora de la columna XFD i les taules de més de 2 milions de cel·les, que bloquejaven la pestanya.
- Si es canvia de fitxer, es descarta el lot anterior encara que falle la importació.
- `batchItems` comprova també els noms generats amb sufix perquè cap fitxer en substituïsca un altre dins del ZIP.
- `genBatch` manté el nom original del ZIP encara que es trie un altre fitxer durant la compressió.
- `<meta http-equiv="Content-Security-Policy">` amb `connect-src 'none'`: l'eina no pot enviar cap dada a la xarxa (prova en `tests/eines-seguretat.spec.js`).
