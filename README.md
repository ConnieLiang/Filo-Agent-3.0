# Filo Agent 3.0

Filo Agent 3.0 is a product preview for a fictional iOS app called Filo: an autonomous AI email operating system and persistent cognitive workspace.

Filo is not a traditional inbox, an AI email client, or a chatbot layered on top of Gmail. It is designed as an operational agent that works with a user continuously across email, scheduling, workflows, approvals, negotiations, relationship context, and long-term memory.

The core idea is simple: the user delegates work to Filo, and Filo keeps operating.

## What Filo Does

Filo helps manage the hidden operational work that usually lives across old emails, calendar threads, follow-ups, notes, and unfinished decisions.

It can:

- Triage and prioritize incoming email.
- Draft replies in the user's preferred style.
- Negotiate schedules and meeting times.
- Track ongoing workflows.
- Remember preferences, approval boundaries, and relationship context.
- Surface risky actions for approval before sending.
- Continue safe background work without constant user input.
- Maintain persistent context across long-running work.

## The Main Concept: Sessions

In Filo, email is not the center of the interface.

The core unit is a Session.

A Session represents a long-running operational workspace, such as:

- Series B Fundraising
- Hiring Founding Partners
- WWDC Launch Coordination
- Tokyo Investor Trip
- Board Preparation
- Vendor Negotiation

Each Session can contain memory, participants, approvals, drafts, workflows, agent actions, and historical context. This makes Filo feel less like an inbox and more like an executive operating layer.

## App Modes

The preview shows two product states.

### New User

Filo has just been connected and is still learning. The experience focuses on trust, transparency, and onboarding.

In this state, Filo explains what it notices, suggests safe triggers, and builds memory before taking larger actions.

### Experienced User

Filo already understands the user's work patterns. The experience becomes more autonomous and operational.

In this state, Filo prioritizes active sessions, executes background work, surfaces approvals, maintains memory, and supports direct conversation through the Agent tab.

## Key Screens

### Sessions

The Sessions screen shows active workstreams and live execution. It is where Filo communicates what it is handling, what needs attention, and which workflows are currently moving.

The `4 APPROVALS WAITING` action opens a review sheet where the user can inspect drafts, edit them, approve and send, or discard them.

### Memory

The Memory screen shows what Filo has learned about the user's preferences, approval boundaries, planning cadence, recurring risks, and long-term operational context.

For a new user, this page starts empty and invites the user to upload memory.

### Agent

The Agent screen is a direct conversation surface for delegation. The user can ask Filo to find information, prepare replies, coordinate work, or handle multi-step tasks.

For experienced users, the Agent has context. For new users, it starts with an empty state and a prompt to connect apps.

### Settings

The Settings sheet includes account, connections, triggers, notifications, language, appearance, and app information.

## How To View Locally

Install dependencies:

```bash
npm install
```

Run the local preview:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

The production build is generated in:

```text
dist
```

## Sharing Publicly

This project is configured for GitHub Pages with relative asset paths.

To publish:

1. Create a new GitHub repository.
2. Build the site with `npm run build`.
3. Copy the generated `dist` output into the repository's `docs` folder.
4. Go to `Settings` -> `Pages`.
5. Choose `Deploy from a branch`.
6. Select the `main` branch and `/docs`.

GitHub will generate a public link like:

```text
https://yourusername.github.io/repository-name/
```

## Project Type

This is a React and Vite product preview site. It is intended for concept communication, product storytelling, investor/design review, and visual exploration. It is not connected to real email accounts or backend services.
