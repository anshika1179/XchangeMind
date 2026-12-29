# Contributing to XchangeMind

Thank you for wanting to contribute. XchangeMind is a student project, and it gets better when more people write code, fix bugs and improve docs.

This guide is for everyone: ECWoC 2027 contributors and anyone else who wants to help. Please read it fully before you start.

By contributing, you agree that your work will be released under the MIT License of this repository.

---

## Table of Contents

- [About the project](#about-the-project)
- [Ways to contribute](#ways-to-contribute)
- [Contribution workflow (follow this order)](#contribution-workflow-follow-this-order)
- [Finding an issue and getting assigned](#finding-an-issue-and-getting-assigned)
- [Local setup](#local-setup)
- [Project structure](#project-structure)
- [API overview](#api-overview)
- [Branch naming](#branch-naming)
- [Commit messages](#commit-messages)
- [Pull request rules](#pull-request-rules)
- [Testing and verifying your change](#testing-and-verifying-your-change)
- [Code style](#code-style)
- [Review process and timelines](#review-process-and-timelines)
- [Code of conduct](#code-of-conduct)
- [Communication](#communication)
- [Contact](#contact)

---

## About the project

XchangeMind is a peer-to-peer skill exchange platform for students. A student can teach a skill they know and learn a skill they want, get matched with other students, book online sessions, and rate a teacher after attending. The platform handles advance payments, cancellation refunds, a commission on paid sessions, and a discount for students who leave a rating.

It is built for college students who want affordable learning and for students who want teaching experience and some earning while studying.

The project is at an early stage. The backend already has working APIs for auth, skills and matching, bookings, payments (Razorpay in test mode), reviews and rewards. The mobile app has login, register, home, skills, bookings and profile screens. Real-time notifications, in-app video sessions and fully automatic refunds are still in progress.

Stack:

- `backend/` - Node.js, Express, MongoDB with Mongoose, JWT auth, bcrypt, Socket.IO, Razorpay, Cloudinary
- `mobile/` - React Native with Expo, React Navigation, Axios

---

## Ways to contribute

You do not have to write a big feature. All of these count:

- **Bug fixes** - something is broken, crashes, or shows the wrong data.
- **Features** - a new endpoint, a new screen, a small improvement to matching or booking.
- **Documentation** - README corrections, setup steps, API notes, code comments where the logic is not obvious.
- **UI and UX** - layout fixes, spacing, empty states, loading and error states on the mobile screens.
- **Testing** - the project has no automated tests yet, so adding the first ones is very useful.
- **Accessibility and performance** - small, measurable improvements.

What does not count: reformatting whole files, renaming things with no reason, changing unrelated code, or a PR that only adds your name somewhere.

---

## Contribution workflow (follow this order)

Do these steps in this order. Skipping a step is the most common reason a PR gets sent back.

1. **Star this repository and follow [@anshika1179](https://github.com/anshika1179) on GitHub.** It takes a second, it helps the project get seen by other students, and following me is how you will notice new `woc-2027` issues when they open.
2. **Read the README first.** The [README](https://github.com/anshika1179/XchangeMind#readme) explains what the project does, the stack and how the two folders fit together. You cannot fix something you have not read about.
3. **Understand the codebase before you touch it.** Open `backend/` and `mobile/` and find where the feature you picked lives. Read the route, the model, and the screen that calls it. The [Project structure](#project-structure) and [API overview](#api-overview) sections below are the map. If you cannot find the code for your issue, ask in the issue before you start.
4. **Pick an issue and get assigned.** Choose an issue with the `woc-2027` label, comment with your plan, and wait until it is assigned to you. Do not start coding before that.
5. **Set up the project locally.** Follow [Local setup](#local-setup) and get both the backend and the mobile app running before you change any code. A contributor whose setup does not run cannot verify their own fix.
6. **Work on the issue only.** Create a branch as described in [Branch naming](#branch-naming), change only what the issue asks for, and commit as described in [Commit messages](#commit-messages).
7. **Test your change and take screenshots.** Run the checks in [Testing and verifying your change](#testing-and-verifying-your-change). For any change that affects a screen, attach before and after screenshots, or a short screen recording. A UI change without a screenshot is not accepted.
8. **Open a PR with a proper description.** Use the [Pull request rules](#pull-request-rules) below. The description must say what the issue was, what you changed and where, how you tested it, the screenshots, `Closes #<issue number>`, and anything you are unsure about.
9. **Reply to the review.** Fix what the reviewer asks for, push to the same branch, and reply in the PR. Do not close the PR and open a new one for the same issue.

---

## Finding an issue and getting assigned

1. Open the [Issues](https://github.com/anshika1179/XchangeMind/issues) tab.
2. Filter by the label **`woc-2027`**. Every issue that is part of ECWoC 2027 carries this label. Issues also carry `good first issue`, `bug`, `enhancement`, `documentation`, `help wanted` or `question`, so a beginner can start with `woc-2027` + `good first issue`.
3. Read the whole issue, including the acceptance criteria at the end. If something is unclear, ask in the issue before you start.
4. Comment on the issue with:
   - that you want to work on it,
   - a short plan (which files or which part you will change, and how),
   - a rough time estimate (for example "2 to 3 days").
5. Wait until I assign the issue to you. Do not open a PR for an issue that is not assigned to you. This keeps two people from doing the same work.
6. If you want to work on something that is not in the issue list, open a new issue first with the `enhancement` label, explain the problem and your idea, and wait for approval.

A few rules that keep the queue fair:

- You can hold at most **two assigned issues at a time**. Finish them before asking for another. A third assignment is removed automatically and you will be told why.
- If an issue is assigned to you and there is no PR or update for **3 days**, I may unassign it and give it to someone else. Tell me in the issue if you need more time.
- If you cannot continue, comment on the issue so it can be released. That is not a problem, it is helpful.

---

## Local setup

### What you need

- Node.js 18 LTS or newer, and npm
- Git
- MongoDB, either installed locally or a free MongoDB Atlas cluster
- [Expo Go](https://expo.dev/go) on your Android or iOS phone (easiest way to run the mobile app). Install it from the Play Store or the App Store.
- Optional: Android Studio with an emulator, if you do not want to use a phone
- Optional: VS Code

### 1. Fork and clone

Fork the repository on GitHub, then clone your fork:

```bash
git clone https://github.com/YOUR_USERNAME/XchangeMind.git
cd XchangeMind
```

Add the original repo as `upstream` so you can stay in sync:

```bash
git remote add upstream https://github.com/anshika1179/XchangeMind.git
```

Before starting new work, update your `main`:

```bash
git checkout main
git fetch upstream
git merge upstream/main
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create your environment file from the example.

macOS or Linux:

```bash
cp .env.example .env
```

Windows (Command Prompt):

```bat
copy .env.example .env
```

Now open `backend/.env` and fill in the values. These are the variables the backend reads:

| Variable | What it is | Needed for local work? |
|---|---|---|
| `PORT` | Port the API runs on. Default `5000`. | Yes |
| `NODE_ENV` | `development` locally. | Yes |
| `MONGODB_URI` | MongoDB connection string, for example `mongodb://127.0.0.1:27017/xchangemind`, or your Atlas URI. | Yes |
| `JWT_SECRET` | Any long random string. Used to sign login tokens. | Yes |
| `CLIENT_URL` | Origin allowed by CORS. The Expo dev server uses `http://localhost:8081`. | Yes |
| `RAZORPAY_KEY_ID` | Razorpay key id. Use **test mode** keys only. | Only if your issue touches payments |
| `RAZORPAY_KEY_SECRET` | Razorpay key secret (test mode). | Only if your issue touches payments |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name. | Only if your issue touches image upload |
| `CLOUDINARY_API_KEY` | Cloudinary API key. | Only if your issue touches image upload |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret. | Only if your issue touches image upload |
| `FIREBASE_PROJECT_ID` | Firebase project id for push notifications. | Only if your issue touches notifications |

You can leave the Razorpay, Cloudinary and Firebase values as the placeholders from `.env.example` unless your issue needs them. Never put real live keys anywhere.

Start the backend:

```bash
npm run dev
```

This runs the server with `nodemon`, so it restarts when you save a file. You should see:

```text
MongoDB connected: ...
XchangeMind backend running on port 5000
```

Check it is alive:

```text
http://localhost:5000/api/health
```

It should return `{"status":"ok","service":"xchangemind-backend"}`.

To run it without nodemon, use `npm start`.

### 3. Set up the mobile app

Open a second terminal at the project root:

```bash
cd mobile
npm install
npx expo start
```

Then choose how to open the app:

- press `a` to open it in an Android emulator (needs Android Studio),
- press `w` to open it in the browser,
- or scan the QR code with the Expo Go app on your phone.

**Important for a real phone:** the app talks to the backend through `BASE_URL` in `mobile/src/services/api.js`, which is set to `http://localhost:5000/api`. On a physical phone `localhost` means the phone itself, so change it to your computer's local network IP, for example:

```js
const BASE_URL = 'http://192.168.1.5:5000/api';
```

Find your IP with `ipconfig` on Windows or `ifconfig` / `ip a` on macOS and Linux. The phone and the computer must be on the same Wi-Fi network.

Do not commit your personal IP address. Keep that change out of your PR, or leave the file untouched in your commit. If your issue is about making this configurable through an environment variable, that is a welcome fix.

### 4. Useful checks

- Backend health: `GET http://localhost:5000/api/health`
- The backend needs MongoDB running, otherwise it exits with `MONGODB_URI is not defined` or a connection error.
- If the app cannot reach the API, the cause is almost always the `BASE_URL` IP, the phone being on mobile data, or the backend not running.

---

## Project structure

```text
XchangeMind/
├── backend/
│   ├── src/
│   │   ├── app.js               Express app, middleware, route mounting
│   │   ├── server.js            HTTP server, Socket.IO, database connection
│   │   ├── config/              db.js, cloudinary.js
│   │   ├── controllers/         auth, user, skill, booking, payment, review, reward
│   │   ├── middleware/          auth, admin, error handling
│   │   ├── models/              Mongoose schemas
│   │   ├── routes/              one router per resource
│   │   ├── services/            matching, payment, refund, reward, notification logic
│   │   ├── sockets/             Socket.IO setup
│   │   └── utils/               asyncHandler and helpers
│   └── .env.example
└── mobile/
    ├── App.js
    ├── app.json
    └── src/
        ├── components/common/   Button, Card, Input
        ├── constants/theme.js   colors, spacing, radius
        ├── context/             AuthContext
        ├── navigation/          AppNavigator (stack + bottom tabs)
        ├── screens/             auth, home, skills, bookings, profile
        └── services/api.js      Axios instance and auth token handling
```

Where to put your code:

- New endpoint: add the controller function, add the route in the matching `routes/` file, and keep business logic in `services/`.
- New screen: add it under `mobile/src/screens/`, then register it in `mobile/src/navigation/AppNavigator.js`.
- Reusable UI: `mobile/src/components/common/`.

---

## API overview

All routes are under `/api`.

| Method | Route | Auth | Purpose |
|---|---|---|---|
| GET | `/health` | No | Health check |
| POST | `/auth/register` | No | Create an account |
| POST | `/auth/login` | No | Log in, returns a JWT |
| POST | `/auth/logout` | No | Log out |
| GET | `/users/profile` | Yes | Read your profile |
| PUT | `/users/profile` | Yes | Update your profile |
| POST | `/skills` | Yes | Add a skill you can teach |
| GET | `/skills` | No | List active skills, optional `?category=` filter |
| GET | `/skills/matches` | Yes | Get teachers matching the skills you want to learn |
| POST | `/bookings` | Yes | Create a booking |
| GET | `/bookings` | Yes | List your bookings as learner or teacher |
| PATCH | `/bookings/:id/confirm` | Yes | Confirm a booking (teacher only) |
| PATCH | `/bookings/:id/cancel` | Yes | Cancel a booking |
| POST | `/payments/create-order` | Yes | Create a payment record with the commission split |
| POST | `/payments/verify` | Yes | Mark a payment as paid with its transaction id |
| POST | `/reviews` | Yes | Submit a review for a teacher |
| GET | `/rewards` | Yes | List your rating rewards |
| POST | `/rewards/redeem` | Yes | Redeem a reward |

Auth means the request needs `Authorization: Bearer <token>` from login. `/api/auth` is rate limited to 100 requests per 15 minutes, so automated login loops will fail with 429. That is expected.

Some routes are still basic: for example reviews can be created but not listed, and refunds are calculated but not processed automatically. If your issue is about one of these, say so in your plan.

If your PR adds or changes an endpoint, update this table in the same PR.

---

## Branch naming

Branch from `main`, never commit directly to `main`.

```text
<type>/<short-description>
```

Types:

- `feat/` - new feature
- `fix/` - bug fix
- `docs/` - documentation only
- `refactor/` - code change that does not change behaviour
- `test/` - tests only
- `chore/` - setup, dependencies, tooling

Examples:

```bash
git checkout -b fix/booking-cancel-status
git checkout -b feat/reward-expiry-check
git checkout -b docs/setup-for-windows
```

Use lowercase and hyphens, no spaces, and keep it under about 40 characters. Delete your branch after it is merged.

---

## Commit messages

Use a short first line in this shape:

```text
type: what changed
```

Examples:

```text
fix: return 404 when booking is not found
feat: add reward expiry check on booking
docs: correct the mobile setup steps
```

Rules:

- Lowercase type, then a colon, then a space.
- Write it as an instruction to the code: "add", "fix", "remove", not "added" or "adds".
- Keep the first line under about 72 characters and do not end it with a full stop.
- One logical change per commit. If you touched two unrelated things, make two commits.
- Add a body only if the reason is not obvious from the title. Explain why, not what.

Do not write messages like `update`, `changes`, `final`, `done`, `fixes` or `my work`.

---

## Pull request rules

1. **One issue per PR.** A PR fixes exactly one issue. If you find another bug on the way, open a separate issue for it.
2. **Link the issue.** In the PR description write `Closes #12` so GitHub links and closes it. Without a linked issue the PR will not be reviewed.
3. **Keep it small.** Aim for under about 300 changed lines. A small PR gets reviewed in a day; a big one sits for a week.
4. **Do not touch unrelated files.** No reformatting of files you did not need to change, no dependency upgrades, no renames that the issue did not ask for.
5. **Base it on `main`** and keep it up to date. If there are conflicts, resolve them in your branch.
6. **Fill the PR description** with:
   - what the issue was,
   - what you changed and where,
   - how you tested it (commands you ran, what you saw),
   - screenshots or a short screen recording for any mobile UI change, before and after if possible,
   - anything you could not do or are unsure about.
7. **Screenshots for UI changes are required.** Take a screenshot from the emulator or your phone, or record the screen. A UI PR without a screenshot will be sent back.
8. **Never commit secrets.** No `.env` file, no API keys, no tokens, no `node_modules`. `.gitignore` already covers these, but run `git status` before you commit and check what you are adding.
9. **New dependencies** need a reason. Say in the PR why the existing code cannot do the job. Do not add a package for something ten lines of code can do.
10. **Write code you can explain.** If a reviewer asks "why this line?", you should be able to answer. Copy-pasted code that you cannot explain will be closed.
11. **Spam PRs are closed without merge.** That includes typo-only PRs made only to get a merged PR count, whitespace changes, and PRs that do nothing the issue asked for. Such PRs are also reported to the ECWoC team, as the program rules require.
12. **Do not merge your own PR** and do not force push after a review has started unless you are asked to.
13. **An unassigned PR is closed automatically.** When you open a PR, a workflow checks the issue it links. If that issue is not assigned to you, the PR is closed with a comment. This is not a punishment, it keeps two people from doing the same work. Comment on the issue with your plan, wait for the assignment, then open the PR.

---

## Testing and verifying your change

There is **no automated test suite in this repository yet**, and no CI. So you verify your change yourself and describe it in the PR. Reviewers also run it locally.

Minimum checks before you open a PR:

1. The backend starts: `cd backend && npm run dev` and you see `XchangeMind backend running on port 5000`.
2. `GET http://localhost:5000/api/health` returns `{"status":"ok",...}`.
3. The endpoints you touched respond correctly. Test them with Postman, Thunder Client, or curl. For example:

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Test User\",\"email\":\"test@example.com\",\"password\":\"test1234\"}"
```

4. For a protected endpoint, send the token:

```bash
curl http://localhost:5000/api/bookings \
  -H "Authorization: Bearer YOUR_TOKEN"
```

5. The mobile app still boots: `cd mobile && npx expo start`, log in, and open every screen you touched. Check the empty state and the error state, not only the happy path.
6. Include the exact commands and the result in your PR description.

If your PR adds tests (very welcome):

- Backend: use **Jest** with **Supertest**. Add `"test": "jest"` to the scripts in `backend/package.json` and put tests in `backend/tests/`.
- Keep tests independent of a running MongoDB where possible, or use a test database name.
- A test PR that only adds the setup, with one or two real tests, is a good first contribution.

---

## Code style

There is no linter or formatter configured yet, so the rule is simple: **match the code around you.**

- 2 spaces for indentation, single quotes, semicolons.
- Backend uses CommonJS: `require(...)` and `module.exports`. Do not mix in `import`.
- Mobile uses ES modules: `import` and `export`.
- Backend: keep the split. A route file wires the path, a controller handles the request, a service holds the logic. Wrap async controllers in `asyncHandler` and throw errors with `res.status(...)` plus `throw new Error('message')` so the error middleware formats the response.
- Mobile: functional components with hooks. Styles with `StyleSheet.create`. Colors, spacing and radius come from `mobile/src/constants/theme.js` - do not hardcode new hex colors, and keep the charcoal and cream theme.
- Naming: `camelCase` for variables and functions, `PascalCase` for models, screens and components, `UPPER_CASE` for constants.
- Delete `console.log` lines you added for debugging, and remove commented-out code before you open the PR.
- Keep comments for the reason behind non-obvious code, in English.

---

## Review process and timelines

I am the Project Admin and I review every PR myself.

- **Assignment:** I reply to issue comments within 48 hours. If I am slow, ping me once in the issue.
- **First review:** within 3 working days of your PR being opened. Most PRs get a first response sooner.
- **After you push changes:** I re-review within 48 hours.
- **Review slots:** I keep fixed review slots during the contribution period and announce them on Discord. PRs opened outside a slot are still reviewed, in the order they arrive.
- **No response for 4 days?** Comment once on the PR with a polite ping. If there is still nothing after that, message me on Discord with the PR link.

How reviews go:

- I may ask for changes. Push them to the **same branch** and comment that they are done. Do not open a new PR.
- I merge with a squash merge, so your commits are combined into one. Write your PR title as a good commit message.
- A PR with no activity for 7 days after review comments may be closed. You can reopen it later by commenting.
- A PR that does not follow this guide may be closed with a short reason. You are always welcome to fix it and try again.

Every merged PR is credited to you in the repository history and in the program leaderboard.

---

## Code of conduct

- Be respectful. No harassment, no personal attacks, no discrimination of any kind.
- Assume the other person is trying. Ask a question before you assume bad intent.
- Keep discussion on the topic: the issue, the code, the fix.
- English in issues, PRs and code comments. Hindi or Hinglish in casual chat is fine.
- Do not share another person's private information, screenshots with their data, or credentials.
- Do not spam issues or PRs, and do not pressure anyone for a merge.
- Follow the ECWoC 2027 program rules as well as this document.

If someone behaves badly, tell me privately (email or Discord DM) instead of arguing in the thread. I will handle it.

---

## Communication

- **GitHub issues** - bugs, feature requests, questions about the code. This is the record everyone can read, so technical decisions belong here.
- **Discord** - the Elite Coders Discord server, where ECWoC contributors and admins talk (the invite link is on the ECWoC site and in your contributor onboarding). Ask short questions there, and check the announcement channel for review slots and program updates.
- **Email** - for anything private, such as a code of conduct report.

When you ask for help, include: what you tried, the exact command, the full error message, and your OS. That usually gets you an answer in one round instead of five.

---

## Contact

**Anshika Rai** - Project Admin, XchangeMind, ECWoC 2027

- GitHub: [@anshika1179](https://github.com/anshika1179)

Reach me on GitHub - open an issue, or comment on the issue or PR you are working on. That is the fastest way and it keeps the discussion where other contributors can see it.

Thank you for contributing. Small, careful PRs are what make this project good.
