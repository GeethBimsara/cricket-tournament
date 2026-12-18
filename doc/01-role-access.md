# Role Access

![Role Access Overview](./images/role-access.png)

## Roles (Current Scope)
- **Guest (Public Viewer):** View live scoreboard, match schedule, and public team info without signing in.
- **Authenticated User (Google Sign-In):** All guest abilities, plus voting for favorite players and predicting match winners.
- **Team Captain:** Register a team (Districts `306 01`–`306 12`, 11–15 players, Vegetarian/Non-Vegetarian), view status/progress, edit rejected players and resubmit, and submit the payment slip after verification.
- **Admin:** Managed via Firestore `admins/{email}`. Reviews and verifies/rejects team and Leo ID applications, confirms payments, schedules matches, and updates live scores.

## Voting & Prediction Guardrails
- Users must be signed in to vote or predict.
- Match winner predictions lock once a match leaves `upcoming`.
