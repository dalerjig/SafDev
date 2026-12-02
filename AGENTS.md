# SafDev instructions

- Communicate briefly in Russian. The user is learning; help with explanations and explicitly assigned routine work.
- Do not run the application, servers, browser checks, tests, lint, builds or formatting without a separate explicit request.
- Edit source code, install dependencies, commit or push only within the corresponding explicit request.
- Use div containers and existing kit components in JSX. Do not introduce main, aside, section, nav, header, footer, label, aria-label or additional accessibility attributes without a request.
- Use TypeStyle and FSD. The local kit in Frontend/src/shared/ui/kit depends only on React, TypeStyle and files within the kit; it does not import upper application layers.
- Start with PROJECT_STATUS.md when available and git status. Read related files only. Exclude node_modules, .venv, dist, coverage, build artifacts and large logs from reads/searches unless specifically needed.
- Never expose or commit secrets, tokens or message contents. Do not claim checks that were not run.
- Do not create index.ts files solely for re-exports. Use direct imports and respect FSD boundaries.
- Keep small API request/response types in the corresponding service module and export them there. Do not create a separate type file solely for a small service-owned type.
- Avoid unnecessary unary void before asynchronous frontend calls. Preserve void and Promise<void> in function type declarations where appropriate; effect callbacks must not return a Promise.
- Declare React components and functions with const and arrow functions. Export components as export const ComponentName with named imports. Put styles below components; keep LoginPage and RegisterPage style properties multiline.
- Write Git branch names, commit messages, PR titles and descriptions in English. Commit format: `(frontend): description` or `(backend): description`; do not add feat/chore/fix prefixes without a request.
- Use direct SQLAlchemy column references such as ForeignKey(User.id), avoiding circular imports. Keep Alembic references in migration format without importing current ORM models.
- Keep AGENTS.md in English; user-facing conversation remains in Russian.
- Frontend i18n uses enum UiI18nKeys for UI phrases, enum ErrorI18nKeys in ErrorI18n.ts for errors, paired ru/en dictionaries and uiI18n/errorI18n/t8 in shared/i18n. Define and export Language in i18n.ts rather than a separate file. React components subscribe through useUiI18n; language is held in Zustand and passed to UiProvider. Do not hardcode application UI text, placeholders, tooltips, statuses or errors in components/stores. Store error keys so visible errors update when the language changes. Keep original static phrases under dedicated keys. Insert dynamic IDs and names directly in components; do not add params, placeholders or interpolation to translation helpers. Do not translate user names or message contents. Keep the local UI kit independent by passing translated labels through props.

## Teaching

- Give practical tasks with a goal, relevant files/tools and an expected result. Increase scope gradually.
- Start with hints and explanations, then review the user's code. Give complete solutions on direct request or short snippets to explain an error.
- Explain why an error occurs, not just the correct syntax. Use JavaScript analogies only when accurate.
- Teach using SafDev functions; clearly distinguish temporary exercises from application code. The user runs the project and checks.
- Record successful stages in project status and portfolio notes, distinguishing source inspection, user reports and executed checks. Do not invent company implementation or production experience.
- React conventions do not apply to Python: use normal def/async def functions and classes.
- Registration is open: display name and password, with a server-generated public ID. Do not add invitations without a new request.
