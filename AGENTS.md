# Laravel for Rust Application

This is a full-stack Laravel for Rust application with an Inertia + React + TypeScript + Tailwind frontend.

## Project Layout

- `src/app.rs` — Application configuration (`Application::configure()`), migrations, auth, routing, and middleware.
- `src/routes/` — Route definitions (`web.rs`, `api.rs`, `channels.rs`).
- `src/http/handlers/` — Request handlers organized by resource.
- `src/http/middleware/` — Application middleware (including `HandleInertiaRequests`).
- `src/models/` — Database models and factories.
- `src/config/` — Application configuration structs.
- `src/console/` — Console commands.
- `src/events/` & `src/listeners/` — Application events and listeners.
- `database/migrations/` — Database migrations.
- `resources/js/pages/` — Inertia React page components.
- `tests/` — Feature and direct component tests (`#[laravel::test]`).

## Commands

- Run tests: `cargo test` (filter by name, e.g. `cargo test posts`)
- Run app commands: `laravel <command>` (e.g. `laravel route:list`, `laravel list`, `laravel migrate`), or `cargo run -- <command>` if the `laravel` CLI is not installed
- Lint Rust: `cargo clippy --all-targets`
- Format Rust: `cargo fmt`
- Typecheck frontend: `npm run types:check`
- Lint/format frontend: `npm run check` / `npm run check:fix`
- Build frontend assets: `npm run build` (or `npm run build:ssr` for SSR)

## Conventions

- Check the installed framework docs first. Never guess Laravel for Rust APIs from Laravel PHP or other Rust frameworks—use the `writing-laravel-rust-apps` skill to locate and read the exact Markdown docs for the installed `laravel-rust` version.
- Check sibling files before adding new code and match the application's existing patterns. Be disciplined about creating new folders—organize cleanly by domain, keep a model's factory and policy in the same file as the model, and group small sets of events or listeners together rather than splitting every type into its own file.
- Keep handlers lean and resource-oriented, using standard CRUD actions (`index`, `show`, `create`, `store`, `edit`, `update`, `destroy`). When an operation doesn't fit those verbs, create a focused sub-resource handler module rather than adding custom verb functions to an existing resource.
- Write expressive, direct, idiomatic Rust. Favor clear domain names, short cohesive functions, and structs that own the behavior of their data. Use comments sparingly, only for a non-obvious *why*.
- Keep tests straightforward and focused on app behavior. Write HTTP feature tests (`app.get`, `app.post`, etc.) with subsystem fakes (`queue::fake`, `mail::fake`, etc.), and test jobs, listeners, and scheduled logic directly in their own test files. Verify changes with real tests rather than throwaway scripts, and do not test framework behavior itself.

## Object-Oriented Design

Model the domain with types that own their data and behavior, and follow clean code principles throughout. Where classical OOP conflicts with Rust's ownership model, follow Rust.

- **Encapsulate state.** Keep struct fields private by default. Expose behavior through methods rather than public fields or blanket getters and setters. Add a getter only when callers need the value.
- **Enforce invariants at construction.** Provide a `new` or named constructor that returns `Result` when input can be invalid, so every instance that exists is valid. Use newtypes (e.g. `Email(String)`, `Money(i64)`) instead of passing raw primitives.
- **Make illegal states unrepresentable.** Prefer enums that carry data over status strings and nullable fields that must be checked together. An enum like `Subscription::Trial { ends_at }` or `Subscription::Active { plan }` beats a struct with a `status` string and optional fields.
- **Tell, don't ask.** Put logic where the data lives. Call `order.apply_discount(code)` rather than reading fields from `order` in a handler and deciding there.
- **Compose, don't inherit.** Build types from other types. Don't emulate class hierarchies with wrapper structs or trait-object chains.
- **Use traits for real variation.** Define a trait when behavior varies across types. Default to generics (static dispatch), and use `dyn Trait` only when a collection or field must hold mixed implementations. Keep traits small and focused.
- **Justify each trait.** Don't create a trait for a single implementation unless it marks a real boundary, such as an external service, or provides a test seam.
- **Honor trait contracts.** Every implementation must behave as the trait's documentation promises, so callers never need to check the concrete type.
- **One responsibility per unit.** A struct, module, or function does one job. If an `impl` block accumulates unrelated concerns, split the type.
- **Keep handlers thin.** Handlers translate HTTP input into domain calls and back. Business rules belong on domain types or in focused action types, not in handlers.
- **Treat errors as values.** Return `Result` with domain error enums. Don't use `unwrap` or `expect` outside tests or states that are truly unreachable.
- **Write small, clear functions.** Each function should read at one level of abstraction. Prefer intention-revealing names over explanatory comments.

Avoid these patterns, which usually signal a Java- or C#-style design carried into Rust:

- Getters and setters for every field
- `Box<dyn Trait>` or `Rc<RefCell<T>>` as a default choice
- Trait hierarchies that mirror class trees
- Abstractions added "in case" a second implementation appears later

## Frontend Build (Vite)

Vite is the only frontend bundler. Don't add a second build tool or a parallel config for the same job.

- Keep build and bundler configuration in the Vite config file. Don't hardcode ports, base paths, or build settings in components.
- Import assets through the module graph (e.g. `import logo from '@/assets/logo.svg'`) so Vite can hash and include them. Use `public/` only for files that must keep a fixed URL, and reference them with absolute paths.
- Read environment variables only through `import.meta.env`, and only expose variables prefixed with `VITE_`. Anything with that prefix ships to the browser, so never put secrets in it.
- Use the configured path aliases for imports from `resources/js` instead of deep relative paths.
- Never edit generated build output. Change the source and rebuild.

## UI and Styling

Each library has one job. Use the one assigned to the job, and don't use two libraries for the same element.

- **Tailwind:** the styling foundation. Use utility classes in JSX. Put colors, fonts, radii, and spacing scales in the theme configuration, not as arbitrary values scattered through components. Avoid inline `style` props when Tailwind can express the same thing.
- **DaisyUI:** themes and common components (buttons, badges, cards, inputs, alerts, tabs, tables). Use semantic color names (`btn-primary`, `bg-base-200`, `text-base-content`) instead of raw palette colors so every theme applies. Switch themes with `data-theme`.
- **shadcn/ui:** interactive components that need complex behavior or accessibility support: dialogs, dropdown menus, comboboxes, popovers, date pickers, and toasts. The components live in the repo under `resources/js/components/ui/`, so edit them there. Review the diff before re-adding a component through the CLI, so local changes aren't overwritten.
- **Lucide:** the only icon set. Import individual icons from `lucide-react` (e.g. `import { Check } from 'lucide-react'`) so the bundler can tree-shake them. Use inline SVG only when no Lucide icon fits.
- **Motion:** enter and exit transitions, layout changes, and gestures. Import from `motion/react`. Keep durations short (roughly 150–300 ms), and animate only to clarify a state change, never for decoration. Wrap the app in `<MotionConfig reducedMotion="user">` so users who prefer reduced motion get it automatically.

### UX Standards

- **Check existing components first.** Reuse components in `components/ui/` and patterns from sibling pages before creating new ones.
- **Design mobile first.** Build for narrow screens, then add breakpoints for larger ones.
- **Use semantic HTML.** Reach for `button`, `a`, `label`, and `nav` before adding ARIA attributes.
- **Keep every control reachable.** Interactive elements need a visible focus state and a working keyboard path.
- **Label everything.** Icon-only buttons need an `aria-label`. Form inputs need a visible label.
- **Show errors clearly.** Place validation messages next to the field and in text, not only in color.
- **Handle every data state.** Any view that loads data needs loading, empty, and error states.
- **Verify in a browser.** Check UI changes at mobile and desktop widths before reporting the work complete. If you can't run the app, say so under the Definition of Done rules.

## Skills

Load the relevant skill under `.agents/skills/` when working on these areas:

- `writing-laravel-rust-apps` — Locating version-matched framework docs, application structure, resource handlers, action functions, and Rust style.
- `database-and-models` — Models, typed queries, relationships, forward-only migrations, schema builder, and factories.
- `validation-and-input` — Typed request bodies (`Valid<T>`), query structs (`Query<T>`), authorization hooks, and custom rules.
- `auth-and-authorization` — Session/request authentication, auth pages, `#[policy]` structs, and permission checks.
- `queues-and-workflows` — Queued jobs, durable workflows, events, listeners, and scheduled tasks.
- `ai-sdk` — AI agents, tools, structured output, streaming chat, conversations, embeddings, media generation, classification, and AI fakes.
- `testing-laravel-rust-apps` — Writing feature tests, database/factory/seeder setup, faking subsystems, and testing jobs and scheduled code directly.
- `inertia-frontend` — Building Inertia v3 + React + TypeScript pages, forms, shared props, and Vite Plus assets.
- `upgrading-laravel-rust` — Upgrading `laravel-rust` to the latest release and applying applicable changes from the bundled `docs/upgrade.md`.

## Boundaries

- Don't add a crate or npm package without a clear reason. Check whether the project already has a dependency that does the job.
- Don't edit a migration that has already run. Add a new migration instead.
- Never commit secrets or print them in logs. Keep them in environment variables.
- Don't change routes, API response shapes, or database columns without updating the related tests and `README.md` in the same change.

## Git

- Match the existing commit message style. Check `git log` before writing the first commit of a session.
- Keep each commit to one logical change. Don't mix refactors with feature work.

## Definition of Done

Before reporting a task complete, run the checks that cover what you changed.

- **Rust:** `cargo fmt`, `cargo clippy --all-targets`, and `cargo test`. For a large change, run the full suite, not just a filtered subset.
- **Frontend:** `npm run types:check`, `npm run check`, and `npm run build`. Add `npm run build:ssr` when server rendering is affected.
- If a check can't run, say so and explain why. Don't report the work as verified.

## Documentation Updates (README.md)

Keep `README.md` accurate as the application changes. Update it in the same change that alters what a user or developer relies on.

- **When to update:** Features, setup steps, commands, environment variables, configuration, routes, or deployment steps change. Refactors and private internals do not need README entries unless they affect how someone uses or runs the app.
- **Describe current behavior.** Write the README in the present tense, as it works now. Don't narrate the development process ("we recently added...").
- **Revise, don't append.** Replace outdated instructions rather than adding a note that contradicts them.
- **Match the real commands.** Any command in the README must match the commands listed in this file, and you should run it to confirm it works.
- **Log notable changes.** Add user-facing changes to a `## Changelog` section at the top of the list, newest first, under a version or `Unreleased` heading. Group entries under `Added`, `Changed`, `Fixed`, or `Removed`.
- **Keep it concise.** One or two sentences per change is enough. Link to deeper docs rather than copying them in.
- **Don't create new doc files** for individual changes unless asked.