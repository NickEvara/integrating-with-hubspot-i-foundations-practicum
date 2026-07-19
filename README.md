# Integrating With HubSpot I: Foundations - Practicum (Evara)

This sample Node app implements the practicum requirements: an Express app with three routes and Pug templates to create and list CRM records using the HubSpot API.

Setup

1. Copy `.env.example` to `.env` and set your values (do NOT commit your access token).

```bash
cp .env.example .env
# edit .env to add HUBSPOT_ACCESS_TOKEN and HUBSPOT_ACCOUNT_ID
```

2. Install dependencies and start the app:

```bash
npm install
npm start
```

3. Open `http://localhost:3000`.

Custom object list link for submission

Replace `<test-account-id>` and `<custom-object-id>` with your test account and custom object id and add this link to your README when submitting:

```
https://app.hubspot.com/contacts/<test-account-id>/objects/<custom-object-id>/views/all/list
```

Notes

- The app uses `HUBSPOT_OBJECT_TYPE` environment variable; set it to your custom object type (or keep `contacts` if using standard contacts).
- The `updates` form accepts a JSON object in the `properties` field. Example:

```json
{"email":"test@example.com","firstname":"Evara","company":"Acme"}
```

Do NOT commit your `HUBSPOT_ACCESS_TOKEN`.
