# Appkontrakt Backend

Detta är backend-tjänsten för Appkontrakt. Den hanterar BankID-signering och skickar avtal via e-post med Resend.

## Funktioner
- Starta och kontrollera BankID-signering
- Skicka avtal via e-post
- Byggd med Node.js, Express och Resend
- Färdig för deployment på Render

## Miljövariabler
- `RESEND_API_KEY` – API-nyckel från Resend
- `BANKID_API_URL` – URL till BankID API (t.ex. test eller produktion)

## Starta lokalt
```bash
npm install
RESEND_API_KEY=din-nyckel BANKID_API_URL=https://appapi2.test.bankid.com/rp/v5.1 npm start
```
