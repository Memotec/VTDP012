# Security Specification & Threat Model for Megaplex Cards Database

## 1. Data Invariants
- **MegaplexCard (`/cards/{cardId}`)**:
  - Valid `cardId` string matching alphanumeric/hyphen/underscore patterns (`^[a-zA-Z0-9_\\-]+$`).
  - Required fields: `tenVatTu` (string, max 256 chars), `sn` (string, max 128 chars).
  - All optional string properties must not exceed specified bounds to prevent denial-of-wallet payload bloat attacks.
  - Authenticated users can read and query cards. Authenticated verified users can create, update, or delete cards.
- **UserProfile (`/users/{userId}`)**:
  - `userId` must match `request.auth.uid`.
  - Users can read their own profile. Users can only write/update their own profile data. Role escalation is blocked.
- **Connection Test (`/test/connection`)**:
  - Read-only probe for client Firestore health check.

## 2. The Dirty Dozen Payloads
1. **Unauthenticated Write**: Writing a card without authentication token -> `PERMISSION_DENIED`.
2. **Card ID Poisoning**: Using a 2KB junk character string as `{cardId}` -> `PERMISSION_DENIED`.
3. **Missing Mandatory Field**: Creating a card without `sn` or `tenVatTu` -> `PERMISSION_DENIED`.
4. **Huge String Injection (Denial-of-Wallet)**: Inverting `noiDung` with 10MB text -> `PERMISSION_DENIED`.
5. **User Profile Impersonation**: User A trying to overwrite User B's `/users/{userId}` document -> `PERMISSION_DENIED`.
6. **Cross-Tenant / Rogue Collection Creation**: Writing to `/arbitrary_collection` -> `PERMISSION_DENIED`.
7. **Type Violation**: Passing a Boolean or Number array as `tenVatTu` -> `PERMISSION_DENIED`.
8. **Negative Length/Corrupted Key Arrays**: Sending unexpected malicious object shapes -> `PERMISSION_DENIED`.
9. **Role Self-Escalation**: Normal user updating their own profile with `role: 'superadmin'` -> `PERMISSION_DENIED`.
10. **Unauthenticated List Query**: Anonymous client attempting to dump entire `/users` collection -> `PERMISSION_DENIED`.
11. **Direct DB Deletion without Auth**: Attempting to delete a card without sign-in -> `PERMISSION_DENIED`.
12. **Malformed JSON/Array Injection**: Submitting nested raw executable data into text metadata -> `PERMISSION_DENIED`.
