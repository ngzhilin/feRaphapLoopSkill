#!/usr/bin/env node
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.runSkill = runSkill;
const loop_1 = require("../loop");
const verify_1 = require("../verify");
const init_1 = require("../init");
const chalk_1 = __importDefault(require("chalk"));
/**
 * Claude Code Skill entry point for Ralph Loop
 *
 * Usage from Claude Code:
 *   /ralph-loop start <project-name>
 *   /ralph-loop status
 *   /ralph-loop verify
 *   /ralph-loop next
 */
async function runSkill(args) {
    const command = args[0] || 'status';
    switch (command) {
        case 'start':
        case 'init': {
            const projectName = args[1];
            if (!projectName) {
                console.log(chalk_1.default.red('✖ Please provide a project name: /ralph-loop start <project-name>'));
                return 1;
            }
            try {
                await (0, init_1.initializeProject)({
                    projectName,
                    outputDir: '.'
                });
                console.log(chalk_1.default.green('✓ Ralph Loop project initialized'));
                console.log(chalk_1.default.blue(`  File created: ${projectName}/loop-state.md`));
                console.log(chalk_1.default.blue(`  Current stage: Explore & Refine`));
                return 0;
            }
            catch (error) {
                console.error(chalk_1.default.red('✖ Error initializing project:'), error);
                return 1;
            }
        }
        case 'status': {
            const filePath = args[1] || 'loop-state.md';
            try {
                const state = (0, loop_1.parseLoopState)(filePath);
                console.log(chalk_1.default.bold.blue('\nRalph Loop Status:\n'));
                console.log(`  ${chalk_1.default.bold('Current Stage:')} ${chalk_1.default.cyan(state.currentStage)}`);
                console.log(`  ${chalk_1.default.bold('Progress:')} ${state.progressPercent}%`);
                if (state.activeTask) {
                    console.log(`  ${chalk_1.default.bold('Active Task:')} ${chalk_1.default.yellow(state.activeTask)}`);
                }
                console.log(`  ${chalk_1.default.bold('Completed Tasks:')} ${state.completedTasks.length}`);
                if (state.blockers.length > 0) {
                    console.log(chalk_1.default.red(`  ${chalk_1.default.bold('Blockers:')} ${state.blockers.length}`));
                    state.blockers.forEach(b => console.log(`    - ${b}`));
                }
                if (state.decisions.length > 0) {
                    console.log(chalk_1.default.green(`  ${chalk_1.default.bold('Decisions:')} ${state.decisions.length}`));
                    state.decisions.forEach(d => {
                        if (d.date) {
                            console.log(`    - ${d.date}: ${d.description}`);
                        }
                        else {
                            console.log(`    - ${d.description}`);
                        }
                    });
                }
                console.log();
                return 0;
            }
            catch (error) {
                console.error(chalk_1.default.red('✖ Error reading state:'), error);
                return 1;
            }
        }
        case 'verify': {
            const configPath = args[1] || 'ralph-loop.json';
            try {
                const defaultCommands = ['npm run lint', 'npm run type-check', 'npm run test', 'npm run build'];
                const results = (0, verify_1.runAllVerifications)(defaultCommands, process.cwd());
                results.forEach(r => {
                    if (r.success) {
                        console.log(chalk_1.default.green(`✓ ${r.command}`));
                    }
                    else {
                        console.log(chalk_1.default.red(`✖ ${r.command}`));
                        console.log(chalk_1.default.gray(r.output));
                    }
                });
                if ((0, verify_1.allPassed)(results)) {
                    console.log(chalk_1.default.green.bold('\n✓ All verifications passed\n'));
                    return 0;
                }
                else {
                    console.log(chalk_1.default.red.bold('\n✖ Some verifications failed\n'));
                    return 1;
                }
            }
            catch (error) {
                console.error(chalk_1.default.red('✖ Error running verification:'), error);
                return 1;
            }
        }
        case 'next': {
            const filePath = args[1] || 'loop-state.md';
            try {
                const nextStage = (0, loop_1.advanceToNextStage)(filePath);
                console.log(chalk_1.default.green(`✓ Advanced to next stage: ${chalk_1.default.cyan(nextStage.name)}`));
                console.log(chalk_1.default.blue(`  Exit criteria: ${nextStage.exitCriteria.join(', ')}`));
                return 0;
            }
            catch (error) {
                console.error(chalk_1.default.red('✖ Error advancing stage:'), error);
                return 1;
            }
        }
        case 'continue':
        case 'auto': {
            const filePath = args[1] || 'loop-state.md';
            const configPath = args[2] || 'ralph-loop.json';
            try {
                const state = (0, loop_1.parseLoopState)(filePath);
                console.log(chalk_1.default.bold.blue(`\nRalph Loop Automatic Continue\n`));
                console.log(`  Current Stage: ${chalk_1.default.cyan(state.currentStage)}`);
                // Always run verification first
                console.log(chalk_1.default.blue(`\n  Running verification...\n`));
                const defaultCommands = ['npm run lint', 'npm run type-check', 'npm run test', 'npm run build'];
                const results = (0, verify_1.runAllVerifications)(defaultCommands, process.cwd());
                results.forEach(r => {
                    if (r.success) {
                        console.log(chalk_1.default.green(`✓ ${r.command}`));
                    }
                    else {
                        console.log(chalk_1.default.red(`✖ ${r.command}`));
                        console.log(chalk_1.default.gray(r.output));
                    }
                });
                if (!(0, verify_1.allPassed)(results)) {
                    console.log(chalk_1.default.red.bold(`\n✖ Some verifications failed - please fix issues before continuing.\n`));
                    return 1;
                }
                console.log(chalk_1.default.green.bold(`\n✓ All verifications passed`));
                // Advance to next stage
                const nextStage = (0, loop_1.advanceToNextStage)(filePath);
                console.log(chalk_1.default.green(`✓ Advanced to next stage: ${chalk_1.default.cyan(nextStage.name)}`));
                console.log(chalk_1.default.blue(`\nNext stage tasks:\n  ${nextStage.description}\n`));
                console.log(chalk_1.default.blue(`  Exit criteria: ${nextStage.exitCriteria.join(', ')}\n`));
                return 0;
            }
            catch (error) {
                console.error(chalk_1.default.red('✖ Error in automatic continue:'), error);
                return 1;
            }
        }
        default: {
            console.log(chalk_1.default.yellow('? Unknown command. Available commands: start, status, verify, next, continue'));
            console.log(chalk_1.default.blue(`
Examples:
  /ralph-loop start my-new-feature    # Start new Ralph Loop project
  /ralph-loop status                  # Show current status
  /ralph-loop verify                  # Run verification
  /ralph-loop next                    # Advance to next stage
  /ralph-loop continue                # Auto: verify → next stage (full automatic)
`));
            return 1;
        }
    }
}
// CLI entry point when called from Claude Code
if (require.main === module) {
    const args = process.argv.slice(2);
    runSkill(args).then(exitCode => {
        process.exit(exitCode);
    });
}
