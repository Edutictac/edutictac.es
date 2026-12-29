# QR Local

Aplicació de Kriss, versió 2.6.2: https://github.com/KrisOsoM/qr-local

Llicència MIT; vegeu LICENSE i THIRD_PARTY_NOTICES.md. Adaptació EduTicTac: enllaç de retorn al portal.

Correccions pròpies que cal conservar si s'actualitza la versió (proves en `tests/eines.spec.js`):

- `csvEscape`: neutralitza les fórmules de full de càlcul en `manifest.csv`.
- `tableFromRows`: numera les columnes amb el mateix nom perquè cada una conserve les seues dades.
