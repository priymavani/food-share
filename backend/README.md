# Food Share Backend API

This document describes the API routes available in the Node.js backend, their URLs, required headers, expected request bodies (JSON or multipart/form-data), sample responses, and socket events.

Server entry: `server.js`

Base URL (example): http://localhost:5000

Authentication: JWT (Bearer token)
- After login or register you receive a token: `{ token: "..." }`
- Send it as: `Authorization: Bearer <token>` for protected routes.

---

## Routes

### 1) Register
- Method: POST
- URL: `/api/auth/register`
- Auth: No
- Content-Type: `application/json`

Request body (JSON):
```json
{
  "email": "alice@example.com",
  "password": "Password123!",
  "role": "donor",           // or "ngo"
  "name": "Alice",
  "location": { "latitude": 12.34, "longitude": 56.78 },
  "phone": "+1234567890",
  "needs": ["food", "clothes"] // used for NGOs
}
```
Response (201):
```json
{
  "token": "<jwt>",
  "user": { "id": "<userId>", "role": "donor" }
}
```

Errors:
- 400 { message: 'User exists' }
- 500 { message: '<error>' }


### 2) Login
- Method: POST
- URL: `/api/auth/login`
- Auth: No
- Content-Type: `application/json`

Request body (JSON):
```json
{
  "email": "alice@example.com",
  "password": "Password123!"
}
```
Response (200):
```json
{ "token": "<jwt>", "user": { "id": "<userId>", "role": "donor" } }
```

Errors:
- 401 { message: 'Invalid credentials' }
- 500 { message: '<error>' }


### 3) Post a Donation
- Method: POST
- URL: `/api/donations`
- Auth: Yes (Authorization header required)
- Middleware: `upload.array('photos', 5)` (multipart/form-data)

Form-data fields (example):
- title (text) — e.g. `Fresh bread`
- description (text) — e.g. `Leftover bakery items`
- quantity (number) — e.g. `10`
- expiry (string/date) — e.g. `2025-10-15`
- location (string or JSON) — e.g. `{"latitude":12.34,"longitude":56.78}`
- photos (file) — up to 5 files under field name `photos`

Notes:
- The middleware currently in code (`multer-storage-cloudinary`) stores uploaded files and `postDonation` reads `req.files.map(file => file.path)` to obtain photo URLs/paths. If you change the upload middleware, controller may need updating.
- After creating a donation, the server triggers matching logic to find an NGO. If a match is found and the NGO has a socketId, the server emits a `newMatch` socket event.

Response (201): returns created donation object.

Errors:
- 403 if the authenticated user is not a donor
- 500 on server error


### 4) Get available Donations
- Method: GET
- URL: `/api/donations`
- Auth: Yes
- Query params: none implemented in code

Response (200): Array of donations with status 'available', populated with donor name/location.

Errors: 500 on server error


### 5) Accept Match
- Method: POST
- URL: `/api/matches/accept`
- Auth: Yes (NGO user expected)
- Content-Type: `application/json`

Request body (JSON):
```json
{ "donationId": "<donationId>" }
```
Response (200):
```json
{ "message": "Accepted", "chatId": "<chatId>" }
```

Side-effects:
- donation.status set to 'claimed'
- creates a Match document
- creates a Chat document between donor and NGO

Errors:
- 403 if the requester is not the matched NGO
- 500 on server error


### 6) Send Message
- Method: POST
- URL: `/api/chats/:chatId/send`
- Auth: Yes
- Content-Type: `application/json`

Request body (JSON):
```json
{
  "chatId": "<chatId>",   // controller reads from body; also include it in URL
  "text": "Hi, I can pick this up tomorrow."
}
```
Response (200): `{ "message": "Sent" }`

Side-effects:
- Appends message to the Chat document's messages array
- Emits socket event `newMessage` to other participants with payload: `{ chatId, text, senderId }`

Errors:
- 403 if requester is not a chat participant
- 500 on server error


### 7) Get Chat
- Method: GET
- URL: `/api/chats/:chatId`
- Auth: Yes
- Path param: chatId

Response (200): chat document (participants, messages, etc.)

Errors:
- 403 if requester not a participant
- 500 on server error


### 8) Get Dashboard
- Method: GET
- URL: `/api/dashboard`
- Auth: Yes

Response (200):
```json
{
  "totalSaved": 123,
  "co2Reduced": 12.3,
  "badges": ["Bronze Donor"]
}
```
- For donors: totals are calculated from donations where donorId == req.user._id
- For NGOs: totals built from donations where matchedNgoId == req.user._id


---

## Socket.IO events

### Client -> Server
- Event: `registerUser`
  - Payload: `userId` (string)
  - Action: server saves socket id to the user document: `User.findByIdAndUpdate(userId, { socketId: socket.id })`
  - Call this after connecting so the server can push events to this user.

### Server -> Client
- Event: `newMatch`
  - Emitted when a donation is matched to an NGO.
  - Payload example: `{ "donationId": "<id>", "message": "New match found!" }`

- Event: `newMessage`
  - Emitted when a chat message is sent to other participants.
  - Payload example: `{ "chatId": "<id>", "text": "...", "senderId": "<userId>" }`


---

## Headers
- `Authorization: Bearer <token>` required for protected routes.
- `Content-Type: application/json` for JSON endpoints.
- `Content-Type: multipart/form-data` for `POST /api/donations` (file upload).


## Known issues & suggestions
- `chatController.js` references `User` when emitting messages but does not import it. Add at top of file:
```js
const User = require('../models/User');
```

- `sendMessage` controller reads `chatId` from `req.body` while route also has `:chatId`; include chatId in both the URL and the body or update the controller to read `req.params.chatId`.

- Dependency conflict: `multer-storage-cloudinary@4.0.0` has a peer dependency requiring `cloudinary@^1.21.0` but your project uses `cloudinary@^2.7.0`. To resolve:
  - Temporary: run `npm i --legacy-peer-deps`
  - Recommended: remove `multer-storage-cloudinary` and implement upload via `multer.memoryStorage()` + `cloudinary.v2.uploader.upload_stream` (no peer conflict). I can provide the code change if you want.


---

## Example curl snippets

Login:
```bash
curl -X POST "http://localhost:5000/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"email":"alice@example.com","password":"Password123!"}'
```

Create donation (multipart):
```bash
curl -X POST "http://localhost:5000/api/donations" \
  -H "Authorization: Bearer <token>" \
  -F "title=Fresh bread" \
  -F "description=Bakery leftovers" \
  -F "quantity=10" \
  -F "location={\"latitude\":12.34,\"longitude\":56.78}" \
  -F "photos=@/path/to/pic1.jpg" \
  -F "photos=@/path/to/pic2.jpg"
```


---

If you want, I can also:
- Add example Postman collection JSON.
- Implement the upload middleware change to avoid the Cloudinary peer dependency issue.
- Fix `chatController.js` import and make `chatId` handling consistent.

Let me know which follow-up you'd like and I'll implement it.