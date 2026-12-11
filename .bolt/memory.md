# Project memory

## Product intent & audience

- Personal portfolio site (Vite + React) showcasing projects to prospective employers/recruiters.
- Projects section curated to a single featured project: Library Management System (book catalogue management, issuing/returning books, member records).
- Removed projects: Student Record Management System, Banking Management System — deliberately deleted, do not re-add.

## Brand personality & voice

- Professional tone for project descriptions; concise feature-focused copy.

## Visual design & UX direction

- Maintain the existing Projects section design/layout when editing content; keep card styling, buttons (GitHub, View Project), and spacing consistent with the rest of the site.
- When a link URL is unavailable, buttons are rendered as disabled/greyed-out placeholders rather than removed.

## Decisions, constraints & rationale

- Edits to Projects section must not touch any other section.
- GitHub repository link for Library Management System is still pending from the user; component built to accept it once provided (earlier iteration had a `githubUrl` field that was removed pending the URL).
- No secrets, credentials, or tokens should be stored in the project.

## Open questions & assumptions

- Awaiting the GitHub repository URL for Library Management System to make the GitHub/View Project buttons live.
- Assumed "View Project" should also point to the repo or a demo link — confirm with user.