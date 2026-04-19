# Ralph Loop Design: Single-Agent Frontend Development Workflow

## Overview

**Ralph Loop** is a Markdown state machine-based workflow for single-agent AI-driven frontend development. It follows the principles:
- **Documentation-first**: All design and planning is recorded in documents before coding
- **Self-optimizing**: AI automatically verifies and reviews its own work
- **Full automated cycle**: AI thinks → codes → tests → fixes → repeats until done

This project provides:
1. A reusable workflow framework with templates and tooling
2. A working demo application (weather app) built using the workflow

## Architecture Decision: Markdown State Machine

We chose the Markdown state machine approach:
- The `loop-state.md` file is the single source of truth for the current workflow state
- AI reads the state file to decide what to do next
- AI updates the state file after completing each step
- Humans can inspect and edit the state file at any time
- No complex configuration schema - everything is human-readable markdown

## Directory Structure

```
ralph-loop/
├── package.json                 # Project metadata and CLI commands
├── bin/
│   └── ralph-loop               # CLI entry script
├── src/
│   ├── types.ts                 # TypeScript type definitions
│   ├── init.ts                  # Project initialization
│   ├── loop.ts                  # Loop driving logic
│   ├── verify.ts                # Verification hook execution
│   └── templates/               # Markdown templates for each phase
│       ├── spec.md
│       ├── plan.md
│       ├── loop-state.md
│       └── self-review.md
├── docs/
│   └── specs/                   # Design specifications directory
├── examples/
│   └── weather-app/             # Demo: React weather app
│       ├── src/
│       ├── package.json
│       ├── loop-state.md
│       └── README.md
└── README.md
```

## Workflow Stages

The Ralph Loop consists of 6 sequential stages:

| Stage | Purpose | Output | Exit Criteria |
|-------|---------|--------|---------------|
| **1. Explore & Refine** | Understand requirements, explore existing code | Updated requirements doc, clarified scope | Scope bounded, key decisions recorded |
| **2. Design Specification** | Create complete design document | `docs/specs/<topic>-design.md` | Document complete, no TBD, approved |
| **3. Implementation Plan** | Break down tasks, plan order | `docs/plans/<topic>-plan.md` + task list | Tasks appropriately sized, dependencies clear |
| **4. Iterative Implementation** | Code one task at a time | Working code + passing tests | All tasks complete, all tests pass |
| **5. Self-Review** | Automatically check quality, safety, docs | `self-review.md` + fixes | No critical issues, docs updated |
| **6. Complete** | Summarize, cleanup, ready for merge | Final state update, code ready to ship | All acceptance criteria met |

## Loop Mechanics

- **Iteration**: In stage 4, each task completion triggers verification
- **Auto-retry**: If verification fails, AI attempts to fix automatically (max 3 retries)
- **Circuit breaker**: Stops and asks for human help after repeated failures
- **Progressive state**: `loop-state.md` is updated after every significant step

### loop-state.md Structure

```markdown
# Ralph Loop State

## Current Stage: [Stage Name]
Progress: XX%

## Active Task
- [ ] Task description here

## Completed Tasks
- [x] Task 1
- [x] Task 2

## Blockers / Issues
None currently

## Decision Log
- YYYY-MM-DD: Decision made - description
```

## Verification & Self-Review

### Verification Hooks (Configurable)
Runs after each task completion:
1. `lint` - Code style checking
2. `type-check` - TypeScript compilation check
3. `test` - Run unit tests
4. `build` - Production build check

### Self-Review Checklist (Automatic)
After all implementation tasks are complete:
- [ ] All tests pass
- [ ] Build succeeds
- [ ] All functions have correct TypeScript types
- [ ] Documentation (README, API docs) updated
- [ ] No security issues (hard-coded secrets, etc.)
- [ ] No leftover debug code (console.log)
- [ ] All original requirements satisfied

## Technology Stack

**Framework**:
- Node.js CLI tool
- TypeScript
- No heavy dependencies - keeps it lightweight

**Demo Application**:
- React 18 + TypeScript + Vite
- OpenWeatherMap API for weather data
- Tailwind CSS for styling
- Vitest for unit testing
- Geolocation API for automatic location detection

## Demo Application: Weather App Features

The demo is a complete React weather application that demonstrates the workflow:
- Search for weather by city name
- Automatic geolocation for current weather
- Display temperature, humidity, wind speed
- 5-day forecast
- Weather condition icons
- Error handling for invalid cities/network issues
- Responsive design

## Success Criteria

1. ✅ Framework is usable: `npx ralph-loop init my-project` creates a working project
2. ✅ All design and planning documents are created and maintained
3. ✅ Demo weather app builds and runs without errors
4. ✅ Demo app has passing tests
5. ✅ Self-review mechanism correctly identifies common issues

## Author & Date

- Created: 2026-04-19
- Approved by: [User Approval]
