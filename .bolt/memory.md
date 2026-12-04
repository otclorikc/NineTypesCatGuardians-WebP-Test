# Project memory

## Product intent & audience

- Personality/constitution quiz app (中医体质 type quiz): cover page → multi-step quiz → result pages, with shareable result posters.
- Consumer-oriented, playful, social-share product; results include 9 constitution types (气虚、阳虚、阴虚、痰湿、湿热、血瘀、气郁、特禀、平和).

## Brand personality & voice

- Playful, character-driven tone; Chinese-language content.

## Visual design & UX direction

- Flow: cover → quiz → result; result page has share modal with poster preview/download.
- Separate PC and mobile layouts, styled independently.
- Asset-heavy, illustrated, image-forward styling (backgrounds, characters).

## Decisions, constraints & rationale

- Framework: Vite + React.
- User explicitly wants their code left untouched — no edits without request; prefer read-only inspection when asked to "just show" code.
- Quiz logic: every 4 questions map to one type; result = highest-scoring type; "伴生体质" (companion type) button shown on a tie between top two; "再测一次" restarts quiz.
- No authoritative `.bolt/prompt` instructions exist yet.

## Open questions & assumptions

- Whether results persist via backend/database (raised, unanswered).
- No hidden preview switcher yet — user hasn't confirmed wanting one to jump directly to any of the 9 results.
- Sharing targets (download vs. social links) still unconfirmed.