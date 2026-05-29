# Photon Connect Sandbox Walkthrough

A minimal end-to-end integration against Photon's Neutron sandbox, built as part of evaluating the Photon Connect platform.

## What it does

1. Exchanges M2M credentials for an access token via Photon's OAuth endpoint
2. Creates a patient via the `createPatient` GraphQL mutation
3. Embeds `<photon-prescribe-workflow>` in a local HTML page
4. Listens for prescription and order events

## Why I built it

I wanted to walk Connect's new-customer integration path firsthand — treating the docs and sandbox as a real Connect customer would on day one.

## Stack

- Node + plain HTML
- `@photonhealth/elements` from npm
- Photon GraphQL API via `fetch`

## Run it

1. `npm install`
2. Copy `.env.example` to `.env` and fill in your Neutron credentials
3. `node sync-patient.js` to create a test patient
4. Update `index.html` with the returned patient ID
5. `npx serve -p 3000` to view the Element at localhost:3000

## Files

- `sync-patient.js` — M2M auth + creates a patient via GraphQL
- `index.html` — Embeds `<photon-prescribe-workflow>` and logs events

## What I observed

See the teardown doc for findings. Highlights:

- Patient address required for prescribing but not for patient creation — silent gap between API contract and Element workflow
- Elements failed silently when loaded from CDN, worked from npm
- Phone validation error message uninformative (reserved 555 range rejected without context)
- The `externalId` propagates cleanly through to the prescriber UI — smart design call
