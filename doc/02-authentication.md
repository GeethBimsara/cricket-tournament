# Authentication
## Login & Redirect Behavior
- Signing in with Google returns the user to `?redirect=` (or `location.state.from`) if it is a safe internal path.
- If no redirect target is given, users return to Home (`/`).


## Enforcement Layers
- **UI / Routing:** `ProtectedRoute` guards private routes and sends unauthenticated users to `/login?redirect=...`.
- **Database:** Firestore security rules enforce `ownerUid` checks, `admins` doc existence, and state-machine transitions.
