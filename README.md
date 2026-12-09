# Permit Practice

Free practice for the US learner permit knowledge test, for all 50 states and Washington, DC.

## Features

- **Practice** with a shared bank of general driving questions plus state-specific questions.
- **Exam simulator** with numbered exams for each state, using the state's official test length and passing score where published, and a countdown timer where the state publishes a time limit.
- **Progress tracking**: every exam is marked Passed, Tried or Not started, with a progress panel per state.
- **Progress backup**: save progress to a file and load it in another browser or device.
- **Signs and signals**, **State rules** and **Missed questions** modes, with a Previous button outside the exam.

Progress is stored in the browser (`localStorage`); nothing is sent to a server.

## Run locally

It's a static site with no build step. Serve the folder with any static file server, for example:

```
npx serve .
```

or

```
python -m http.server 8000
```

Then open http://localhost:8000.

## Deploy on Render

This repo includes a `render.yaml` blueprint for a free static site.

1. In the Render dashboard, choose **New > Blueprint**.
2. Connect this GitHub repository.
3. Render reads `render.yaml` and deploys the site.

## Project layout

| File | Contents |
|---|---|
| `index.html` | The app: layout, styles and logic |
| `core*.js` | Questions that apply in every state |
| `states.js` | State list and state-specific questions |
| `render.yaml` | Render static site configuration |

## Disclaimer

This is an independent study tool, not an official DMV site. Laws change; check every rule against your state's current official driver handbook.
