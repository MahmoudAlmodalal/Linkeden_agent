# LinkedIn Post Agent

A project for turning engineering notes into draft LinkedIn posts and branded code cards. It separates draft generation from publishing so a person can review the content in Telegram before anything is published. Generated text and code snippets are drafts, not evidence that they were posted or executed.

- [Architecture](docs/architecture.md) describes the draft and approval stages.
- [Specification](docs/spec.md) describes the intended behavior.
- [Architecture decisions](docs/adr) record the trade-offs behind the approach.

## Verify the offline code-card renderer

Use the Node.js version declared in `package.json`:

```sh
node --test tests/code_card.test.js
```

This focused check renders synthetic Python and SQL strings locally. It does not ask a model to generate code, upload images, send messages, or publish a post. Treat project notes and service credentials as private inputs, and do not put them in the repository.
