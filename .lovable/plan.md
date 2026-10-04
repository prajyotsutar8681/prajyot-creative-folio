# Rebuild Prajyot Sutar’s portfolio

## Outcome
A complete, premium one-page portfolio that feels editorial and cinematic while remaining fast, accessible, recruiter-friendly, and unmistakably specific to Prajyot’s work.

## Build
- Replace the template screen with a responsive portfolio using the supplied charcoal, off-white, coral, and warm-orange palette.
- Create a persistent premium navigation, oversized animated introduction, editorial statement, alternating project stories, impact metrics, about, interactive toolkit, experience, credentials, process, philosophy, contact, and oversized footer.
- Use the uploaded resume as the factual source of truth and the existing site for exact social, repository, live-demo, and profile-image links.
- Connect the uploaded resume for both viewing and downloading.
- Add restrained scroll reveals, project interactions, progress tracking, mobile navigation, cursor treatment on pointer devices, and reduced-motion fallbacks.
- Add custom visual artwork for the three featured projects without inventing product claims.

## Quality checks
- Verify links and controls, keyboard and screen-reader basics, reduced motion, and metadata.
- Inspect the full page at mobile, tablet, laptop, and wide desktop sizes; fix overflow, spacing, legibility, and animation issues.
- Confirm the preview builds cleanly with no console or runtime errors.

## Technical details
- Keep the existing TanStack Start structure and implement the experience at `/`.
- Centralize all portfolio facts and URLs in one typed data file.
- Use semantic Tailwind v4 design tokens and lightweight CSS/React motion rather than a heavy animation dependency.
- Store uploaded media through the project asset pipeline.
