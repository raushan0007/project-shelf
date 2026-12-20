# Project Shelf

An unofficial prototype of one change to the Handshake profile: let a student choose which projects a recruiter sees first.

**Live:** https://raushan0007.github.io/project-shelf/

Made for the AI Skills Studio mission "Build Your Take on a Handshake Feature". Not made or endorsed by Handshake.

## The problem

Projects on a Handshake profile appear in one long list. On a real profile with more than 40 projects (checked December 2026), the owner's view had no search, no skill filter, and no pin or sort control. Roughly five projects fit on a laptop screen, so work that matches a job can sit many screens down.

## What the prototype does

- **Shelf:** pin up to three projects to the top and change their order.
- **Skill filter, search and sort:** find the right work in a long list.
- **Tailored link:** copies a link that opens on the chosen skill and pins, one link per application.
- **Preview as recruiter:** shows exactly what that link opens.
- **Today's list:** a switch to the plain list, to compare.

## Other problems considered

- Mission cards in AI Skills Studio don't show which missions you have already submitted.
- "Explore all missions" opens in batches behind a "Show more" button, so seeing the full list takes many clicks.

Both cost a student some time. The project list was chosen because it affects what an employer sees.

## What is faked

The student, school and projects are invented. Pins are saved in your own browser; there is no server. A real version would need to store the shelf on the profile and respect each project's visibility setting.

## Run it

Open `index.html`. There is no build step and nothing to install.

## How AI was used

Claude wrote the code, the copy and this README, and tested the page in Chromium at desktop and phone widths.
