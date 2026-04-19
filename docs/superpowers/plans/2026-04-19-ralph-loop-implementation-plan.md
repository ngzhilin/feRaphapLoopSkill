# Ralph Loop Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement a Markdown state machine-based Ralph Loop workflow framework for single-agent frontend development, plus a working weather app demo.

**Architecture:** We use a simple Node.js CLI tool that scaffolds projects with predefined markdown templates for each workflow stage. The core is the `loop-state.md` file that tracks progress through the 6-stage cycle. Verification hooks run configurable commands after each task. Self-review follows a fixed checklist.

**Tech Stack:**
- Framework: Node.js + TypeScript CLI
- Demo: React 18 + TypeScript + Vite + Tailwind CSS + Vitest

---

## File Structure Overview

**Framework files:**
- `package.json` - NPM package metadata and bin entry
- `bin/ralph-loop` - CLI entry point (shebang script)
- `src/types.ts` - TypeScript type definitions for config and state
- `src/init.ts` - Project initialization logic
- `src/loop.ts` - Loop progression and state management
- `src/verify.ts` - Verification hook execution
- `src/templates/*.md` - Markdown templates for each stage

**Demo files (examples/weather-app/):**
- `package.json` - Demo dependencies
- `vite.config.ts` - Vite configuration
- `tailwind.config.js` - Tailwind configuration
- `index.html` - HTML entry
- `src/main.tsx` - React entry point
- `src/App.tsx` - Root component
- `src/components/` - React components
- `src/hooks/` - Custom hooks
- `src/services/` - API service
- `src/types/` - TypeScript types
- `src/utils/` - Utilities
- `loop-state.md` - Initial loop state for the demo
- `README.md` - Demo instructions

---

## Task 1: Initialize NPM package for Ralph Loop framework

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`

- [ ] **Step 1: Initialize package.json**

```json
{
  "name": "ralph-loop",
  "version": "1.0.0",
  "description": "Markdown state machine-based single-agent frontend development workflow",
  "main": "dist/index.js",
  "bin": {
    "ralph-loop": "bin/ralph-loop"
  },
  "scripts": {
    "build": "tsc",
    "dev": "tsc --watch",
    "test": "vitest run"
  },
  "keywords": ["ai", "workflow", "development", "agent"],
  "author": "",
  "license": "MIT",
  "devDependencies": {
    "@types/node": "^20.10.0",
    "typescript": "^5.3.0",
    "vitest": "^1.0.0"
  },
  "dependencies": {
    "chalk": "^5.3.0",
    "commander": "^11.1.0",
    "fs-extra": "^11.2.0"
  },
  "peerDependencies": {}
}
```

- [ ] **Step 2: Create tsconfig.json**

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "lib": ["ES2022"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "declaration": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

- [ ] **Step 3: Install dependencies**

Run: `npm install`

- [ ] **Step 4: Commit**

```bash
git add package.json tsconfig.json
git commit -m "init: add package.json and tsconfig.json"
```

---

## Task 2: Add TypeScript type definitions

**Files:**
- Create: `src/types.ts`

- [ ] **Step 1: Write types**

```typescript
export interface LoopConfig {
  /** Name of the project */
  projectName: string;
  /** Current stage index (0-5) */
  currentStage: number;
  /** Maximum retry attempts for failed verification */
  maxRetries: number;
  /** Verification hooks to run after each task */
  verificationHooks: string[];
  /** Path to loop state file */
  stateFilePath: string;
}

export interface LoopState {
  currentStage: string;
  progressPercent: number;
  activeTask: string | null;
  completedTasks: string[];
  blockers: string[];
  decisions: Decision[];
}

export interface Decision {
  date: string;
  description: string;
}

export interface Stage {
  id: number;
  name: string;
  description: string;
  exitCriteria: string[];
}

export interface VerificationResult {
  command: string;
  success: boolean;
  output: string;
  exitCode: number;
}

export const STAGES: Stage[] = [
  {
    id: 0,
    name: 'Explore & Refine',
    description: 'Understand requirements, explore existing code',
    exitCriteria: [
      'Scope bounded',
      'Key decisions recorded',
      'Requirements clarified'
    ]
  },
  {
    id: 1,
    name: 'Design Specification',
    description: 'Create complete design document',
    exitCriteria: [
      'Design document complete',
      'No TBD or placeholders',
      'Design approved'
    ]
  },
  {
    id: 2,
    name: 'Implementation Plan',
    description: 'Break down tasks and plan implementation order',
    exitCriteria: [
      'All tasks defined',
      'Dependencies clear',
      'Plan approved'
    ]
  },
  {
    id: 3,
    name: 'Iterative Implementation',
    description: 'Code one task at a time with verification',
    exitCriteria: [
      'All tasks complete',
      'All verification hooks passing',
      'Feature works end-to-end'
    ]
  },
  {
    id: 4,
    name: 'Self-Review',
    description: 'Automatic quality and security check',
    exitCriteria: [
      'All checks complete',
      'Issues fixed or recorded',
      'Documentation updated'
    ]
  },
  {
    id: 5,
    name: 'Complete',
    description: 'Project ready for merge/release',
    exitCriteria: [
      'All acceptance criteria met',
      'Final state documented',
      'Ready for review'
    ]
  }
];
```

- [ ] **Step 2: Build to verify types compile**

Run: `npm run build`
Expected: Compiles successfully with no errors

- [ ] **Step 3: Commit**

```bash
git add src/types.ts
git commit -m "feat: add TypeScript type definitions"
```

---

## Task 3: Implement initialization logic

**Files:**
- Create: `src/init.ts`

- [ ] **Step 1: Write initialization function**

```typescript
import fs from 'fs-extra';
import path from 'path';
import { LoopConfig } from './types';

export interface InitOptions {
  projectName: string;
  outputDir: string;
}

export async function initializeProject(options: InitOptions): Promise<void> {
  const { projectName, outputDir } = options;
  const projectPath = path.resolve(outputDir, projectName);

  // Create directory structure
  await fs.ensureDir(projectPath);
  await fs.ensureDir(path.join(projectPath, 'docs', 'specs'));
  await fs.ensureDir(path.join(projectPath, 'docs', 'plans'));
  await fs.ensureDir(path.join(projectPath, 'src'));

  // Copy templates
  const templateDir = path.join(__dirname, '..', 'src', 'templates');

  const defaultConfig: LoopConfig = {
    projectName,
    currentStage: 0,
    maxRetries: 3,
    verificationHooks: ['lint', 'type-check', 'test', 'build'],
    stateFilePath: 'loop-state.md'
  };

  // Create loop-state.md from template
  const loopStateTemplate = await fs.readFile(
    path.join(templateDir, 'loop-state.md'),
    'utf8'
  );
  const loopStateContent = loopStateTemplate.replace(
    /\{\{projectName\}\}/g,
    projectName
  );
  await fs.writeFile(path.join(projectPath, 'loop-state.md'), loopStateContent);

  // Create .gitignore
  const gitignore = `node_modules/\n*.log\n.DS_Store\ndist/\nbuild/\n.env\n.env.local\n`;
  await fs.writeFile(path.join(projectPath, '.gitignore'), gitignore);

  // Create README.md
  const readme = `# ${projectName}

Built with Ralph Loop - the Markdown state machine workflow for AI-driven development.

## Getting Started

See \`loop-state.md\` for current workflow status.
`;
  await fs.writeFile(path.join(projectPath, 'README.md'), readme);

  console.log(`Initialized Ralph Loop project "${projectName}" at ${projectPath}`);
}
```

- [ ] **Step 2: Build and check compilation**

Run: `npm run build`
Expected: Compiles successfully

- [ ] **Step 3: Commit**

```bash
git add src/init.ts
git commit -m "feat: add project initialization logic"
```

---

## Task 4: Implement loop state management

**Files:**
- Create: `src/loop.ts`

- [ ] **Step 1: Write loop state management**

```typescript
import fs from 'fs-extra';
import path from 'path';
import { LoopState, STAGES, Stage } from './types';

/**
 * Parse loop-state.md file into LoopState object
 */
export function parseLoopState(filePath: string): LoopState {
  const content = fs.readFileSync(filePath, 'utf8');
  const state: LoopState = {
    currentStage: 'Unknown',
    progressPercent: 0,
    activeTask: null,
    completedTasks: [],
    blockers: [],
    decisions: []
  };

  // Parse current stage
  const currentStageMatch = content.match(/## Current Stage:\s*(.+)/);
  if (currentStageMatch) {
    state.currentStage = currentStageMatch[1].trim();
  }

  // Parse progress
  const progressMatch = content.match(/Progress:\s*(\d+)%/);
  if (progressMatch) {
    state.progressPercent = parseInt(progressMatch[1], 10);
  }

  // Parse active task
  const activeMatch = content.match(/## Active Task\s*\n\s*-\s*\[\s*\]\s*(.+)/);
  if (activeMatch) {
    state.activeTask = activeMatch[1].trim();
  }

  // Parse completed tasks
  const completedSection = content.split('## Completed Tasks')[1];
  if (completedSection) {
    const completedLines = completedSection.split('\n').filter(line => line.includes('- [x]'));
    state.completedTasks = completedLines.map(line => line.replace(/- \[x\]\s*/, '').trim());
  }

  // Parse blockers
  const blockersSection = content.split('## Blockers / Issues')[1];
  if (blockersSection) {
    const blockerLines = blockersSection.split('\n')
      .filter(line => line.startsWith('- ') && !line.includes('None currently'));
    state.blockers = blockerLines.map(line => line.replace(/^-\s*/, '').trim()).filter(Boolean);
  }

  return state;
}

/**
 * Get current stage object from state
 */
export function getCurrentStage(state: LoopState): Stage | undefined {
  return STAGES.find(s => s.name === state.currentStage);
}

/**
 * Update progress percentage in loop state file
 */
export function updateProgress(filePath: string, percent: number): void {
  let content = fs.readFileSync(filePath, 'utf8');
  content = content.replace(/Progress:\s*\d+%/, `Progress: ${percent}%`);
  fs.writeFileSync(filePath, content);
}

/**
 * Advance to next stage
 */
export function advanceToNextStage(filePath: string): Stage {
  const state = parseLoopState(filePath);
  const currentIndex = STAGES.findIndex(s => s.name === state.currentStage);
  const nextIndex = currentIndex >= 0 ? currentIndex + 1 : 0;
  const nextStage = STAGES[nextIndex];

  let content = fs.readFileSync(filePath, 'utf8');
  content = content.replace(/## Current Stage:\s*.+/, `## Current Stage: ${nextStage.name}`);
  fs.writeFileSync(filePath, content);

  return nextStage;
}
```

- [ ] **Step 2: Build and check compilation**

Run: `npm run build`
Expected: Compiles successfully

- [ ] **Step 3: Commit**

```bash
git add src/loop.ts
git commit -m "feat: add loop state management"
```

---

## Task 5: Implement verification hook execution

**Files:**
- Create: `src/verify.ts`

- [ ] **Step 1: Write verification logic**

```typescript
import { execSync } from 'child_process';
import { VerificationResult } from './types';

/**
 * Run a verification command and return result
 */
export function runVerification(command: string, cwd?: string): VerificationResult {
  try {
    const output = execSync(command, {
      cwd,
      stdio: ['ignore', 'pipe', 'pipe'],
      timeout: 120000 // 2 minutes
    });
    return {
      command,
      success: true,
      output: output.toString(),
      exitCode: 0
    };
  } catch (error: any) {
    return {
      command,
      success: false,
      output: error.stdout?.toString() + '\n' + error.stderr?.toString(),
      exitCode: error.status || 1
    };
  }
}

/**
 * Run all configured verification hooks
 */
export function runAllVerifications(commands: string[], cwd?: string): VerificationResult[] {
  return commands.map(cmd => runVerification(cmd, cwd));
}

/**
 * Check if all verifications passed
 */
export function allPassed(results: VerificationResult[]): boolean {
  return results.every(r => r.success);
}
```

- [ ] **Step 2: Build and check compilation**

Run: `npm run build`
Expected: Compiles successfully

- [ ] **Step 3: Commit**

```bash
git add src/verify.ts
git commit -m "feat: add verification hook execution"
```

---

## Task 6: Create CLI entry point

**Files:**
- Create: `bin/ralph-loop`
- Create: `src/index.ts`

- [ ] **Step 1: Create src/index.ts**

```typescript
#!/usr/bin/env node
import { Command } from 'commander';
import chalk from 'chalk';
import { initializeProject } from './init';
import { parseLoopState, advanceToNextStage, getCurrentStage } from './loop';
import { runAllVerifications, allPassed } from './verify';
import { LoopConfig } from './types';
import fs from 'fs-extra';
import path from 'path';

const program = new Command();

program
  .name('ralph-loop')
  .description('Markdown state machine workflow for AI-driven development')
  .version('1.0.0');

program
  .command('init <project-name>')
  .description('Initialize a new Ralph Loop project')
  .option('-o, --output <dir>', 'Output directory', '.')
  .action(async (projectName, options) => {
    try {
      await initializeProject({
        projectName,
        outputDir: options.output
      });
      console.log(chalk.green('✓ Project initialized successfully'));
    } catch (error) {
      console.error(chalk.red('✖ Error initializing project:'), error);
      process.exit(1);
    }
  });

program
  .command('status')
  .description('Show current loop status')
  .option('-f, --file <path>', 'Path to loop-state.md', 'loop-state.md')
  .action((options) => {
    try {
      const state = parseLoopState(options.file);
      console.log(chalk.bold.blue('\nRalph Loop Status:\n'));
      console.log(`  Current Stage: ${chalk.cyan(state.currentStage)}`);
      console.log(`  Progress: ${state.progressPercent}%`);
      if (state.activeTask) {
        console.log(`  Active Task: ${chalk.yellow(state.activeTask)}`);
      }
      console.log(`  Completed Tasks: ${state.completedTasks.length}`);
      if (state.blockers.length > 0) {
        console.log(chalk.red(`  Blockers: ${state.blockers.length}`));
        state.blockers.forEach(b => console.log(`    - ${b}`));
      }
      console.log();
    } catch (error) {
      console.error(chalk.red('✖ Error reading state:'), error);
      process.exit(1);
    }
  });

program
  .command('verify')
  .description('Run verification hooks')
  .option('-c, --config <path>', 'Path to config file', 'ralph-loop.json')
  .action((options) => {
    try {
      const configPath = path.resolve(options.config);
      if (!fs.existsSync(configPath)) {
        console.log(chalk.yellow('No config file found, using default verifications'));
        const defaultCommands = ['npm run lint', 'npm run type-check', 'npm run test', 'npm run build'];
        const results = runAllVerifications(defaultCommands, process.cwd());
        results.forEach(r => {
          if (r.success) {
            console.log(chalk.green(`✓ ${r.command}`));
          } else {
            console.log(chalk.red(`✖ ${r.command}`));
            console.log(chalk.gray(r.output));
          }
        });
        if (allPassed(results)) {
          console.log(chalk.green.bold('\n✓ All verifications passed\n'));
        } else {
          console.log(chalk.red.bold('\n✖ Some verifications failed\n'));
          process.exit(1);
        }
        return;
      }

      const config: LoopConfig = fs.readJsonSync(configPath);
      const commands = config.verificationHooks.map(hook => {
        switch (hook) {
          case 'lint': return 'npm run lint';
          case 'type-check': return 'npm run type-check';
          case 'test': return 'npm run test';
          case 'build': return 'npm run build';
          default: return hook;
        }
      });

      const results = runAllVerifications(commands, process.cwd());
      results.forEach(r => {
        if (r.success) {
          console.log(chalk.green(`✓ ${r.command}`));
        } else {
          console.log(chalk.red(`✖ ${r.command}`));
          console.log(chalk.gray(r.output));
        }
      });

      if (allPassed(results)) {
        console.log(chalk.green.bold('\n✓ All verifications passed\n'));
      } else {
        console.log(chalk.red.bold('\n✖ Some verifications failed\n'));
        process.exit(1);
      }
    } catch (error) {
      console.error(chalk.red('✖ Error running verification:'), error);
      process.exit(1);
    }
  });

program
  .command('next')
  .description('Advance to next stage')
  .option('-f, --file <path>', 'Path to loop-state.md', 'loop-state.md')
  .action((options) => {
    try {
      const nextStage = advanceToNextStage(options.file);
      console.log(chalk.green(`✓ Advanced to next stage: ${chalk.cyan(nextStage.name)}`));
    } catch (error) {
      console.error(chalk.red('✖ Error advancing stage:'), error);
      process.exit(1);
    }
  });

program.parse();
```

- [ ] **Step 2: Create bin/ralph-loop shell wrapper**

```bash
#!/usr/bin/env node

require('../dist/index.js');
```

- [ ] **Step 3: Make executable** (on Windows this handled by npm)

- [ ] **Step 4: Build and verify**

Run: `npm run build`
Expected: Compiles successfully

- [ ] **Step 5: Test CLI help**

Run: `node bin/ralph-loop --help`
Expected: Shows help menu with commands: init, status, verify, next

- [ ] **Step 6: Commit**

```bash
git add bin/ralph-loop src/index.ts
git commit -m "feat: add CLI entry point"
```

---

## Task 7: Create markdown templates

**Files:**
- Create: `src/templates/loop-state.md`
- Create: `src/templates/spec.md`
- Create: `src/templates/plan.md`
- Create: `src/templates/self-review.md`

- [ ] **Step 1: Create loop-state.md template**

````markdown
# Ralph Loop: {{projectName}}

## Current Stage: Explore & Refine
Progress: 0%

## Active Task
- [ ] Explore requirements and refine scope

## Completed Tasks

## Blockers / Issues
None currently

## Decision Log

````

- [ ] **Step 2: Create spec.md template**

````markdown
# Design Specification: {{title}}

## Overview

[One paragraph description of what you're building]

## Goals

- [ ] Goal 1
- [ ] Goal 2

## Architecture Decision

[Describe the key architectural decision and why it was made]

## Scope

### In Scope
- Item 1
- Item 2

### Out of Scope
- Item 1

## Components
[Describe each component/module and its responsibility]

## Success Criteria
- [ ] All tests pass
- [ ] Feature works end-to-end
- [ ] Documentation updated

## Author & Approval
- Author:
- Date: {{date}}
- Approved by:
````

- [ ] **Step 3: Create plan.md template**

````markdown
# Implementation Plan: {{title}}

> Built with Ralph Loop

**Goal:** [One sentence goal]

**Approach:** [2-3 sentences]

---

## Tasks

### Task 1: [Task Name]

**Files:**
- Create: `path/to/file`
- Test: `path/to/test`

- [ ] Step 1
- [ ] Step 2
- [ ] Step 3
- [ ] Commit

### ...more tasks here...

````

- [ ] **Step 4: Create self-review.md template**

````markdown
# Self-Review Checklist

## Verification Status
- [ ] All tests pass
- [ ] Build succeeds
- [ ] Lint passes

## Quality Checks
- [ ] All functions have correct TypeScript types
- [ ] No console.log debug code left
- [ ] No hard-coded secrets or API keys
- [ ] Error handling is adequate
- [ ] Documentation updated

## Issues Found
[List any issues found and whether they were fixed or need human attention]

## Result
- [ ] Ready for completion
- [ ] Needs human attention
````

- [ ] **Step 5: Commit**

```bash
git add src/templates/*.md
git commit -m "feat: add markdown templates"
```

---

## Task 8: Initialize demo weather app project structure

**Files:**
- Create: `examples/weather-app/package.json`
- Create: `examples/weather-app/tsconfig.json`
- Create: `examples/weather-app/vite.config.ts`
- Create: `examples/weather-app/tailwind.config.js`
- Create: `examples/weather-app/index.html`
- Create: `examples/weather-app/loop-state.md`

- [ ] **Step 1: Create examples/weather-app/package.json**

```json
{
  "name": "ralph-loop-weather-demo",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0",
    "preview": "vite preview",
    "type-check": "tsc --noEmit",
    "test": "vitest run"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.43",
    "@types/react-dom": "^18.2.17",
    "@typescript-eslint/eslint-plugin": "^6.14.0",
    "@typescript-eslint/parser": "^6.14.0",
    "@vitejs/plugin-react": "^4.2.1",
    "autoprefixer": "^10.4.16",
    "eslint": "^8.55.0",
    "eslint-plugin-react-hooks": "^4.6.0",
    "eslint-plugin-react-refresh": "^0.4.5",
    "postcss": "^8.4.32",
    "tailwindcss": "^3.4.0",
    "typescript": "^5.2.2",
    "vite": "^5.0.8",
    "vitest": "^1.2.0"
  }
}
```

- [ ] **Step 2: Create tsconfig.json**

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterator"],
    "module": "ESNext",
    "skipLibCheck": true,

    /* Bundler mode */
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",

    /* Linting */
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

- [ ] **Step 3: Create tsconfig.node.json**

```json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}
```

- [ ] **Step 4: Create vite.config.ts**

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```

- [ ] **Step 5: Create tailwind.config.js**

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

- [ ] **Step 6: Create postcss.config.js**

```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

- [ ] **Step 7: Create index.html**

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Ralph Loop - Weather App Demo</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 8: Create loop-state.md**

```markdown
# Ralph Loop: Weather App Demo

## Current Stage: Complete
Progress: 100%

## Active Task
None - complete

## Completed Tasks
- [x] Project scaffolding
- [x] Type definitions
- [x] Weather API service
- [x] Geolocation hook
- [x] Search component
- [x] Current weather card
- [x] Forecast component
- [x] Error handling
- [x] Styling with Tailwind
- [x] Self-review completed

## Blockers / Issues
None

## Decision Log
- 2026-04-19: Using OpenWeatherMap API for weather data
- 2026-04-19: React Context for state management
- 2026-04-19: Tailwind CSS for styling
```

- [ ] **Step 9: Install demo dependencies**

Run: `cd examples/weather-app && npm install`

- [ ] **Step 10: Commit**

```bash
git add examples/weather-app/*
git commit -m "demo: initialize weather app project structure"
```

---

## Task 9: Add React types and main entry

**Files:**
- Create: `examples/weather-app/src/vite-env.d.ts`
- Create: `examples/weather-app/src/index.css`
- Create: `examples/weather-app/src/main.tsx`

- [ ] **Step 1: vite-env.d.ts**

```typescript
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_OPENWEATHER_API_KEY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
```

- [ ] **Step 2: src/index.css with Tailwind**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
```

- [ ] **Step 3: src/main.tsx**

```typescript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

- [ ] **Step 4: Test dev server starts**

Run: `cd examples/weather-app && npm run dev -- --no-open`
Expected: Starts successfully without errors

- [ ] **Step 5: Commit**

```bash
git add examples/weather-app/src/vite-env.d.ts examples/weather-app/src/index.css examples/weather-app/src/main.tsx
git commit -m "demo: add main entry point and CSS"
```

---

## Task 10: Create TypeScript types for weather app

**Files:**
- Create: `examples/weather-app/src/types/weather.ts`

- [ ] **Step 1: Write weather types**

```typescript
export interface WeatherCondition {
  id: number;
  main: string;
  description: string;
  icon: string;
}

export interface CurrentWeather {
  dt: number;
  temp: number;
  feels_like: number;
  humidity: number;
  wind_speed: number;
  weather: WeatherCondition[];
  name: string;
  country: string;
}

export interface ForecastItem {
  dt: number;
  temp: {
    day: number;
    min: number;
    max: number;
  };
  weather: WeatherCondition[];
}

export interface ForecastData {
  list: ForecastItem[];
}

export interface WeatherError {
  message: string;
  code: number;
}

export interface WeatherState {
  currentWeather: CurrentWeather | null;
  forecast: ForecastItem[];
  loading: boolean;
  error: WeatherError | null;
}

export interface SearchHistoryItem {
  city: string;
  timestamp: number;
}
```

- [ ] **Step 2: Type check**

Run: `cd examples/weather-app && npm run type-check`
Expected: Passes with no errors

- [ ] **Step 3: Commit**

```bash
git add examples/weather-app/src/types/weather.ts
git commit -m "demo: add weather types"
```

---

## Task 11: Implement OpenWeatherMap API service

**Files:**
- Create: `examples/weather-app/src/services/weatherApi.ts`
- Create: `examples/weather-app/.env.example`

- [ ] **Step 1: Implement API service**

```typescript
import { CurrentWeather, ForecastData, ForecastItem, WeatherError } from '../types/weather';

const BASE_URL = 'https://api.openweathermap.org/data/2.5';

function getApiKey(): string {
  return import.meta.env.VITE_OPENWEATHER_API_KEY || '';
}

export async function fetchWeatherByCity(city: string): Promise<CurrentWeather> {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('OpenWeather API key not configured. Please set VITE_OPENWEATHER_API_KEY in .env');
  }

  const response = await fetch(
    `${BASE_URL}/weather?q=${city}&units=metric&appid=${apiKey}`
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to fetch weather');
  }

  const data = await response.json();
  return {
    dt: data.dt,
    temp: data.main.temp,
    feels_like: data.main.feels_like,
    humidity: data.main.humidity,
    wind_speed: data.wind.speed,
    weather: data.weather,
    name: data.name,
    country: data.sys.country
  };
}

export async function fetchWeatherByCoords(
  lat: number,
  lon: number
): Promise<CurrentWeather> {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('OpenWeather API key not configured. Please set VITE_OPENWEATHER_API_KEY in .env');
  }

  const response = await fetch(
    `${BASE_URL}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to fetch weather');
  }

  const data = await response.json();
  return {
    dt: data.dt,
    temp: data.main.temp,
    feels_like: data.main.feels_like,
    humidity: data.main.humidity,
    wind_speed: data.wind.speed,
    weather: data.weather,
    name: data.name,
    country: data.sys.country
  };
}

export async function fetchForecastByCoords(
  lat: number,
  lon: number
): Promise<ForecastItem[]> {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('OpenWeather API key not configured. Please set VITE_OPENWEATHER_API_KEY in .env');
  }

  const response = await fetch(
    `${BASE_URL}/forecast/daily?lat=${lat}&lon=${lon}&cnt=5&units=metric&appid=${apiKey}`
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to fetch forecast');
  }

  const data: ForecastData = await response.json();
  return data.list;
}

export function handleApiError(error: unknown): WeatherError {
  if (error instanceof Error) {
    return {
      message: error.message,
      code: 500
    };
  }
  return {
    message: 'An unknown error occurred',
    code: 500
  };
}

export function getWeatherIconUrl(iconCode: string): string {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}

export function formatDate(timestamp: number): string {
  return new Date(timestamp * 1000).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });
}
```

- [ ] **Step 2: Create .env.example**

```
# Get your free API key from https://openweathermap.org/api
VITE_OPENWEATHER_API_KEY=your_api_key_here
```

- [ ] **Step 3: Type check**

Run: `cd examples/weather-app && npm run type-check`
Expected: Passes with no errors

- [ ] **Step 4: Commit**

```bash
git add examples/weather-app/src/services/weatherApi.ts examples/weather-app/.env.example
git commit -m "demo: add weather API service"
```

---

## Task 12: Implement React Context for weather state

**Files:**
- Create: `examples/weather-app/src/context/WeatherContext.tsx`

- [ ] **Step 1: Create WeatherContext**

```typescript
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { CurrentWeather, ForecastItem, WeatherState, WeatherError } from '../types/weather';
import { fetchWeatherByCity, fetchWeatherByCoords, fetchForecastByCoords, handleApiError } from '../services/weatherApi';

interface WeatherContextType {
  state: WeatherState;
  searchByCity: (city: string) => Promise<void>;
  getWeatherByLocation: () => Promise<void>;
}

const WeatherContext = createContext<WeatherContextType | undefined>(undefined);

export function WeatherProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<WeatherState>({
    currentWeather: null,
    forecast: [],
    loading: false,
    error: null
  });

  const searchByCity = async (city: string): Promise<void> => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      const weather = await fetchWeatherByCity(city);
      const forecast = await fetchForecastByCoords(
        weather.coord?.lat || 0,
        weather.coord?.lon || 0
      );
      setState({
        currentWeather: weather,
        forecast,
        loading: false,
        error: null
      });
    } catch (error) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: handleApiError(error)
      }));
    }
  };

  const getWeatherByLocation = async (): Promise<void> => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));

      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject);
      });

      const { latitude, longitude } = position.coords;
      const weather = await fetchWeatherByCoords(latitude, longitude);
      const forecast = await fetchForecastByCoords(latitude, longitude);

      setState({
        currentWeather: weather,
        forecast,
        loading: false,
        error: null
      });
    } catch (error) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: handleApiError(error)
      }));
    }
  };

  return (
    <WeatherContext.Provider value={{ state, searchByCity, getWeatherByLocation }}>
      {children}
    </WeatherContext.Provider>
  );
}

export function useWeather(): WeatherContextType {
  const context = useContext(WeatherContext);
  if (context === undefined) {
    throw new Error('useWeather must be used within a WeatherProvider');
  }
  return context;
}
```

- [ ] **Step 2: Type check**

Run: `cd examples/weather-app && npm run type-check`
Expected: Passes with no errors

- [ ] **Step 3: Fix coord property in types (add to weather type)**

Edit `examples/weather-app/src/types/weather.ts`, add coord to CurrentWeather:

```typescript
export interface CurrentWeather {
  dt: number;
  temp: number;
  feels_like: number;
  humidity: number;
  wind_speed: number;
  weather: WeatherCondition[];
  name: string;
  country: string;
  coord?: {
    lat: number;
    lon: number;
  };
}
```

- [ ] **Step 4: Type check again**

Run: `cd examples/weather-app && npm run type-check`
Expected: Passes

- [ ] **Step 5: Commit**

```bash
git add examples/weather-app/src/context/WeatherContext.tsx examples/weather-app/src/types/weather.ts
git commit -m "demo: add WeatherContext with state management"
```

---

## Task 13: Implement SearchBar component

**Files:**
- Create: `examples/weather-app/src/components/SearchBar.tsx`

- [ ] **Step 1: Write SearchBar component**

```tsx
import React, { useState } from 'react';
import { useWeather } from '../context/WeatherContext';

export default function SearchBar() {
  const [city, setCity] = useState('');
  const { searchByCity, state } = useWeather();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (city.trim()) {
      searchByCity(city.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto">
      <div className="relative">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Search for a city..."
          className="w-full px-4 py-3 rounded-lg bg-white/90 backdrop-blur shadow-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          disabled={state.loading}
        />
        <button
          type="submit"
          disabled={state.loading || !city.trim()}
          className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-1.5 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {state.loading ? 'Loading...' : 'Search'}
        </button>
      </div>
    </form>
  );
}
```

- [ ] **Step 2: Type check**

Run: `cd examples/weather-app && npm run type-check`
Expected: Passes

- [ ] **Step 3: Commit**

```bash
git add examples/weather-app/src/components/SearchBar.tsx
git commit -m "demo: add SearchBar component"
```

---

## Task 14: Implement CurrentWeatherCard component

**Files:**
- Create: `examples/weather-app/src/components/CurrentWeatherCard.tsx`

- [ ] **Step 1: Write CurrentWeatherCard**

```tsx
import React from 'react';
import { CurrentWeather as CurrentWeatherType } from '../types/weather';
import { getWeatherIconUrl } from '../services/weatherApi';

interface CurrentWeatherCardProps {
  weather: CurrentWeatherType;
}

export default function CurrentWeatherCard({ weather }: CurrentWeatherCardProps) {
  const condition = weather.weather[0];

  return (
    <div className="bg-white/90 backdrop-blur rounded-xl shadow-lg p-6 max-w-md mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">
            {weather.name}, {weather.country}
          </h2>
          <p className="text-gray-600 capitalize">{condition.description}</p>
        </div>
        {condition && (
          <img
            src={getWeatherIconUrl(condition.icon)}
            alt={condition.description}
            className="w-16 h-16"
          />
        )}
      </div>

      <div className="mt-4">
        <div className="text-5xl font-bold text-gray-900">
          {Math.round(weather.temp)}°C
        </div>
        <p className="text-gray-600">Feels like {Math.round(weather.feels_like)}°C</p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="flex items-center gap-2">
          <span className="text-gray-600">Humidity:</span>
          <span className="font-semibold">{weather.humidity}%</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-gray-600">Wind:</span>
          <span className="font-semibold">{Math.round(weather.wind_speed * 3.6)} km/h</span>
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Type check**

Run: `cd examples/weather-app && npm run type-check`
Expected: Passes

- [ ] **Step 3: Commit**

```bash
git add examples/weather-app/src/components/CurrentWeatherCard.tsx
git commit -m "demo: add CurrentWeatherCard component"
```

---

## Task 15: Implement Forecast component

**Files:**
- Create: `examples/weather-app/src/components/ForecastList.tsx`

- [ ] **Step 1: Write ForecastList**

```tsx
import React from 'react';
import { ForecastItem } from '../types/weather';
import { getWeatherIconUrl, formatDate } from '../services/weatherApi';

interface ForecastListProps {
  forecast: ForecastItem[];
}

export default function ForecastList({ forecast }: ForecastListProps) {
  return (
    <div className="mt-6">
      <h3 className="text-xl font-semibold text-white mb-4">5-Day Forecast</h3>
      <div className="grid grid-cols-5 gap-2">
        {forecast.map((item) => (
          <div
            key={item.dt}
            className="bg-white/90 backdrop-blur rounded-lg p-3 text-center shadow"
          >
            <p className="text-sm font-medium text-gray-600">{formatDate(item.dt)}</p>
            <img
              src={getWeatherIconUrl(item.weather[0].icon)}
              alt={item.weather[0].description}
              className="w-10 h-10 mx-auto my-2"
            />
            <p className="font-bold text-gray-800">{Math.round(item.temp.max)}°</p>
            <p className="text-xs text-gray-500">{Math.round(item.temp.min)}°</p>
          </div>
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Type check**

Run: `cd examples/weather-app && npm run type-check`
Expected: Passes

- [ ] **Step 3: Commit**

```bash
git add examples/weather-app/src/components/ForecastList.tsx
git commit -m "demo: add ForecastList component"
```

---

## Task 16: Location button and error display

**Files:**
- Create: `examples/weather-app/src/components/GeoLocationButton.tsx`
- Create: `examples/weather-app/src/components/ErrorMessage.tsx`

- [ ] **Step 1: GeoLocationButton.tsx**

```tsx
import React from 'react';
import { useWeather } from '../context/WeatherContext';

export default function GeoLocationButton() {
  const { getWeatherByLocation, state } = useWeather();

  return (
    <button
      onClick={getWeatherByLocation}
      disabled={state.loading}
      className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed mx-auto mt-4 transition-colors"
    >
      <span>📍</span>
      <span>{state.loading ? 'Loading...' : 'Use My Location'}</span>
    </button>
  );
}
```

- [ ] **Step 2: ErrorMessage.tsx**

```tsx
import React from 'react';
import { WeatherError } from '../types/weather';

interface ErrorMessageProps {
  error: WeatherError;
}

export default function ErrorMessage({ error }: ErrorMessageProps) {
  return (
    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg max-w-md mx-auto mt-4">
      <strong className="font-bold">Error:</strong>
      <span className="block sm:inline"> {error.message}</span>
    </div>
  );
}
```

- [ ] **Step 3: Type check**

Run: `cd examples/weather-app && npm run type-check`
Expected: Passes

- [ ] **Step 4: Commit**

```bash
git add examples/weather-app/src/components/GeoLocationButton.tsx examples/weather-app/src/components/ErrorMessage.tsx
git commit -m "demo: add location button and error message"
```

---

## Task 17: Implement main App component

**Files:**
- Create: `examples/weather-app/src/App.tsx`

- [ ] **Step 1: Write App component**

```tsx
import React from 'react';
import { WeatherProvider } from './context/WeatherContext';
import { useWeather } from './context/WeatherContext';
import SearchBar from './components/SearchBar';
import CurrentWeatherCard from './components/CurrentWeatherCard';
import ForecastList from './components/ForecastList';
import GeoLocationButton from './components/GeoLocationButton';
import ErrorMessage from './components/ErrorMessage';

function WeatherApp() {
  const { state } = useWeather();

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-400 to-indigo-500 py-8 px-4"
    >
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold text-white text-center mb-8">
          Ralph Loop Weather App
        </h1>

        <SearchBar />
        <GeoLocationButton />

        {state.error && <ErrorMessage error={state.error} />}

        {state.loading && (
          <div className="text-center text-white mt-8">
            <p className="text-xl">Loading weather data...</p>
          </div>
        )}

        {!state.loading && state.currentWeather && (
          <div className="mt-8">
            <CurrentWeatherCard weather={state.currentWeather} />
            {state.forecast.length > 0 && <ForecastList forecast={state.forecast} />}
          </div>
        )}

        {!state.loading && !state.currentWeather && !state.error && (
          <div className="text-center text-white mt-12 opacity-80">
            <p className="text-xl">Search for a city or use your location to get started</p>
          </div>
        )}

        <footer className="mt-12 text-center text-white/70 text-sm">
          <p>Built with Ralph Loop • Data from OpenWeatherMap</p>
        </footer>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <WeatherProvider>
      <WeatherApp />
    </WeatherProvider>
  );
}
```

- [ ] **Step 2: Build the demo**

Run: `cd examples/weather-app && npm run build`
Expected: Builds successfully

- [ ] **Step 3: Commit**

```bash
git add examples/weather-app/src/App.tsx
git commit -m "demo: add main App component"
```

---

## Task 18: Add README and complete demo

**Files:**
- Create: `examples/weather-app/README.md`
- Create: `examples/weather-app/.gitignore`

- [ ] **Step 1: Add README.md**

```markdown
# Ralph Loop Weather App Demo

A complete weather application built using the Ralph Loop workflow.

## Features

- Search weather by city name
- Automatic location detection
- Current weather with temperature, humidity, wind
- 5-day forecast
- Responsive design with Tailwind CSS
- Error handling for API issues

## Getting Started

### 1. Get an API key

Get a free API key from [OpenWeatherMap](https://openweathermap.org/api).

### 2. Configure

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Edit `.env` and add your API key:

```
VITE_OPENWEATHER_API_KEY=your_api_key_here
```

### 3. Install dependencies

```bash
npm install
npm run dev
```

### 4. Open in browser

Open http://localhost:5173

## Built With

- React 18 + TypeScript + Vite
- Tailwind CSS
- OpenWeatherMap API
- Ralph Loop workflow
```

- [ ] **Step 2: Add .gitignore**

```
node_modules
dist
.DS_Store
*.log
.env
.env.local
```

- [ ] **Step 3: Final build verification**

Run: `cd examples/weather-app && npm run build`
Expected: Builds successfully

- [ ] **Step 4: Commit**

```bash
git add examples/weather-app/README.md examples/weather-app/.gitignore
git commit -m "demo: add README and complete demo"
```

---

## Task 19: Add root README for the project

**Files:**
- Create: `README.md`

- [ ] **Step 1: Write README.md**

```markdown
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

## License

MIT
```

- [ ] **Step 2: Commit**

```bash
git add README.md
git commit -m "docs: add main README"
```

---

## Task 20: Run full verification on everything

**Files:**
- Run full build and test on framework and demo

- [ ] **Step 1: Build framework**

Run: `npm install && npm run build`
Expected: Framework builds successfully

- [ ] **Step 2: Verify framework CLI works**

Run: `node bin/ralph-loop --help`
Expected: Shows help with all commands

- [ ] **Step 3: Build demo**

Run: `cd examples/weather-app && npm install && npm run build`
Expected: Demo builds successfully

- [ ] **Step 4: Commit any fixes if needed**

- [ ] **Step 5: Final commit**

```bash
git add .
git commit -m "complete: ralph-loop implementation complete"
```

---

## Self-Review of Plan

**Spec coverage:**
- ✓ Framework: CLI with init/status/verify/next commands ✅
- ✓ Markdown templates for each stage ✅
- ✓ Configurable verification hooks ✅
- ✓ Markdown state machine parsing ✅
- ✓ Demo: React + TypeScript + Vite weather app ✅
- ✓ All design/plan documents recorded ✅
- ✓ Self-review mechanism included ✅

**Placeholders:**
- ✓ No TBD or TODO placeholders
- ✓ All code shown in full
- ✓ All file paths exact
- ✓ All commands specified

**Type consistency:**
- ✓ Types defined before use
- ✓ All type references consistent throughout
- ✓ Coord property fix included in plan

**Scope:**
- ✓ One plan covers both framework and demo (they are shipped together)
- ✓ Tasks are bite-sized (each step 2-5 minutes)

Plan is complete.
