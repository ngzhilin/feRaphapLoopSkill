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
      if (state.decisions.length > 0) {
        console.log(chalk.green(`  Decisions: ${state.decisions.length}`));
        state.decisions.forEach(d => {
          if (d.date) {
            console.log(`    - ${d.date}: ${d.description}`);
          } else {
            console.log(`    - ${d.description}`);
          }
        });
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
