#!/usr/bin/env node
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const chalk_1 = __importDefault(require("chalk"));
const init_1 = require("./init");
const loop_1 = require("./loop");
const verify_1 = require("./verify");
const fs_extra_1 = __importDefault(require("fs-extra"));
const path_1 = __importDefault(require("path"));
const program = new commander_1.Command();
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
        await (0, init_1.initializeProject)({
            projectName,
            outputDir: options.output
        });
        console.log(chalk_1.default.green('✓ Project initialized successfully'));
    }
    catch (error) {
        console.error(chalk_1.default.red('✖ Error initializing project:'), error);
        process.exit(1);
    }
});
program
    .command('status')
    .description('Show current loop status')
    .option('-f, --file <path>', 'Path to loop-state.md', 'loop-state.md')
    .action((options) => {
    try {
        const state = (0, loop_1.parseLoopState)(options.file);
        console.log(chalk_1.default.bold.blue('\nRalph Loop Status:\n'));
        console.log(`  Current Stage: ${chalk_1.default.cyan(state.currentStage)}`);
        console.log(`  Progress: ${state.progressPercent}%`);
        if (state.activeTask) {
            console.log(`  Active Task: ${chalk_1.default.yellow(state.activeTask)}`);
        }
        console.log(`  Completed Tasks: ${state.completedTasks.length}`);
        if (state.blockers.length > 0) {
            console.log(chalk_1.default.red(`  Blockers: ${state.blockers.length}`));
            state.blockers.forEach(b => console.log(`    - ${b}`));
        }
        if (state.decisions.length > 0) {
            console.log(chalk_1.default.green(`  Decisions: ${state.decisions.length}`));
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
    }
    catch (error) {
        console.error(chalk_1.default.red('✖ Error reading state:'), error);
        process.exit(1);
    }
});
program
    .command('verify')
    .description('Run verification hooks')
    .option('-c, --config <path>', 'Path to config file', 'ralph-loop.json')
    .action((options) => {
    try {
        const configPath = path_1.default.resolve(options.config);
        if (!fs_extra_1.default.existsSync(configPath)) {
            console.log(chalk_1.default.yellow('No config file found, using default verifications'));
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
            }
            else {
                console.log(chalk_1.default.red.bold('\n✖ Some verifications failed\n'));
                process.exit(1);
            }
            return;
        }
        const config = fs_extra_1.default.readJsonSync(configPath);
        const commands = config.verificationHooks.map(hook => {
            switch (hook) {
                case 'lint': return 'npm run lint';
                case 'type-check': return 'npm run type-check';
                case 'test': return 'npm run test';
                case 'build': return 'npm run build';
                default: return hook;
            }
        });
        const results = (0, verify_1.runAllVerifications)(commands, process.cwd());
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
        }
        else {
            console.log(chalk_1.default.red.bold('\n✖ Some verifications failed\n'));
            process.exit(1);
        }
    }
    catch (error) {
        console.error(chalk_1.default.red('✖ Error running verification:'), error);
        process.exit(1);
    }
});
program
    .command('next')
    .description('Advance to next stage')
    .option('-f, --file <path>', 'Path to loop-state.md', 'loop-state.md')
    .action((options) => {
    try {
        const nextStage = (0, loop_1.advanceToNextStage)(options.file);
        console.log(chalk_1.default.green(`✓ Advanced to next stage: ${chalk_1.default.cyan(nextStage.name)}`));
    }
    catch (error) {
        console.error(chalk_1.default.red('✖ Error advancing stage:'), error);
        process.exit(1);
    }
});
program.parse();
