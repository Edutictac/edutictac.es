# QR Local

Aplicació de Kriss, versió 2.6.2: https://github.com/KrisOsoM/qr-local

Llicència MIT; vegeu LICENSE i THIRD_PARTY_NOTICES.md.

## Adaptacions EduTicTac (canvis mínims respecte de l'original)

- Enllaç de retorn al portal en la capçalera.
- `<meta http-equiv="Content-Security-Policy">` restrictiva (`connect-src 'none'`):
  reforça que l'eina és totalment offline i no envia cap dada a la xarxa.
- `csvEscape()` antepòn un apòstrof als valors que comencen per `= + - @` (o
  tabulador/retorn) abans d'escriure'ls en `manifest.csv` i en el CSV
  d'estadístiques, per a evitar la injecció de fórmules en obrir-los en Excel
  o LibreOffice Calc.
