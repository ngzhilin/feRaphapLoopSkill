# Ralph Loop

Markdown state machine-based single-agent frontend development workflow.

Inspired by the Ralph AI feedback loop pattern.

## What is Ralph Loop?

Ralph Loop is a 6-stage iterative workflow for AI-driven development:

1. **Explore & Refine** - Understand requirements and scope
2. **Design Specification** - Write complete design doc
3. **Implementation Plan** - Break into small tasks
4. **Iterative Implementation** - Code one task at a time with automatic verification
5. **Self-Review** - Automatic quality and security checks
6. **Complete** - Ready for review/merge

## Principles

- **Documentation-first**: All design and planning recorded before coding
- **Self-optimizing**: AI verifies and reviews its own work
- **Full automation**: End-to-end automation with human-in-the-loop approval when needed
- **Markdown state machine**: Everything is tracked in a human-readable `loop-state.md` file

## Installation

```bash
npm install -g ralph-loop
```

Or use with npx:

```bash
npx ralph-loop init my-project
```

## Usage

### Initialize a new project

```bash
ralph-loop init my-project
cd my-project
```

### Check current status

```bash
ralph-loop status
```

### Run verification

```bash
ralph-loop verify
```

### Advance to next stage

```bash
ralph-loop next
```

## Demo

The `examples/weather-app` directory contains a complete React weather app built with Ralph Loop.

Features:
- Search by city
- Geolocation support
- 5-day forecast
- Responsive design with Tailwind

See [examples/weather-app/README.md](./examples/weather-app/README.md) for instructions.

## Claude Code Skill Integration

Ralph Loop can be used directly as a skill in Claude Code.

### Install in Claude Code

**1. Clone and build:**
```bash
git clone <your-repo-url>/ralph-loop.git
cd ralph-loop
npm install
npm run build
```

**2. Add to Claude Code:**
- Open Claude Code settings
- Go to "Skills" → "Add Local Skill"
- Select the `ralph-loop` directory
- Restart Claude Code

### Usage in Claude Code

After installation, you can use these slash commands:

| Command | Description |
|---------|-------------|
| `/ralph-loop start <project-name>` | Start a new Ralph Loop project |
| `/ralph-loop status` | Show current workflow status |
| `/ralph-loop verify` | Run all verification hooks |
| `/ralph-loop next` | Advance to next stage |
| `/ralph-loop continue` | **Full Automatic**: verify → advance to next stage |

### Fully Automatic Workflow

For fully automatic operation where Claude drives the entire loop:

```
You: /ralph-loop start login-page
Claude: ✓ Initialized. Starting Explore & Refine...

... Claude does exploration ...

Claude: Exploration complete, all requirements clarified.
        `/ralph-loop continue`

Claude (auto): ✓ All verifications passed
         ✓ Advanced to Design Specification
         Now writing design document...

... Claude writes design ...

Claude: Design complete.
        `/ralph-loop continue`

Claude (auto): ✓ All verifications passed
         ✓ Advanced to Implementation Plan
         ...

... this continues automatically until Complete ...
```

### Manual Step-by-Step Workflow

```
You: /ralph-loop start login-page

Claude: ✓ Ralph Loop project initialized
        Current stage: Explore & Refine

You: Help me implement a login page with email/password

Claude: (explores requirements, updates loop-state.md)
        Exploration complete. Run: `/ralph-loop next`

You: /ralph-loop next

Claude: ✓ Advanced to Design Specification
        Now writing the design document...
```

## License

MIT
