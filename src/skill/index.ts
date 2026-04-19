#!/usr/bin/env node
import { parseLoopState, advanceToNextStage } from '../loop';
import { runAllVerifications, allPassed } from '../verify';
import { initializeProject } from '../init';
import chalk from 'chalk';

interface SkillCommand {
  name: string;
  args: string[];
}

/**
 * Claude Code Skill entry point for Ralph Loop
 *
 * Usage from Claude Code:
 *   /ralph-loop start <project-name>
 *   /ralph-loop status
 *   /ralph-loop verify
 *   /ralph-loop next
 */
export async function runSkill(args: string[]): Promise<number> {
  const command = args[0] || 'status';

  switch (command) {
    case 'start':
    case 'init': {
      const projectName = args[1];
      if (!projectName) {
        console.log(chalk.red('✖ Please provide a project name: /ralph-loop start <project-name>'));
        return 1;
      }
      try {
        await initializeProject({
          projectName,
          outputDir: '.'
        });
        console.log(chalk.green('✓ Ralph Loop project initialized'));
        console.log(chalk.blue(`  File created: ${projectName}/loop-state.md`));
        console.log(chalk.blue(`  Current stage: Explore & Refine`));
        return 0;
      } catch (error) {
        console.error(chalk.red('✖ Error initializing project:'), error);
        return 1;
      }
    }

    case 'status': {
      const filePath = args[1] || 'loop-state.md';
      try {
        const state = parseLoopState(filePath);
        console.log(chalk.bold.blue('\nRalph Loop Status:\n'));
        console.log(`  ${chalk.bold('Current Stage:')} ${chalk.cyan(state.currentStage)}`);
        console.log(`  ${chalk.bold('Progress:')} ${state.progressPercent}%`);
        if (state.activeTask) {
          console.log(`  ${chalk.bold('Active Task:')} ${chalk.yellow(state.activeTask)}`);
        }
        console.log(`  ${chalk.bold('Completed Tasks:')} ${state.completedTasks.length}`);
        if (state.blockers.length > 0) {
          console.log(chalk.red(`  ${chalk.bold('Blockers:')} ${state.blockers.length}`));
          state.blockers.forEach(b => console.log(`    - ${b}`));
        }
        if (state.decisions.length > 0) {
          console.log(chalk.green(`  ${chalk.bold('Decisions:')} ${state.decisions.length}`));
          state.decisions.forEach(d => {
            if (d.date) {
              console.log(`    - ${d.date}: ${d.description}`);
            } else {
              console.log(`    - ${d.description}`);
            }
          });
        }
        console.log();
        return 0;
      } catch (error) {
        console.error(chalk.red('✖ Error reading state:'), error);
        return 1;
      }
    }

    case 'verify': {
      const configPath = args[1] || 'ralph-loop.json';
      try {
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
          return 0;
        } else {
          console.log(chalk.red.bold('\n✖ Some verifications failed\n'));
          return 1;
        }
      } catch (error) {
        console.error(chalk.red('✖ Error running verification:'), error);
        return 1;
      }
    }

    case 'next': {
      const filePath = args[1] || 'loop-state.md';
      try {
        const nextStage = advanceToNextStage(filePath);
        console.log(chalk.green(`✓ Advanced to next stage: ${chalk.cyan(nextStage.name)}`));
        console.log(chalk.blue(`  Exit criteria: ${nextStage.exitCriteria.join(', ')}`));
        return 0;
      } catch (error) {
        console.error(chalk.red('✖ Error advancing stage:'), error);
        return 1;
      }
    }

    case 'continue':
    case 'auto': {
      const filePath = args[1] || 'loop-state.md';
      const configPath = args[2] || 'ralph-loop.json';
      try {
        const state = parseLoopState(filePath);
        console.log(chalk.bold.blue(`\nRalph Loop Automatic Continue\n`));
        console.log(`  Current Stage: ${chalk.cyan(state.currentStage)}`);

        // Always run verification first
        console.log(chalk.blue(`\n  Running verification...\n`));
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

        if (!allPassed(results)) {
          console.log(chalk.red.bold(`\n✖ Some verifications failed - please fix issues before continuing.\n`));
          return 1;
        }

        console.log(chalk.green.bold(`\n✓ All verifications passed`));

        // Advance to next stage
        const nextStage = advanceToNextStage(filePath);
        console.log(chalk.green(`✓ Advanced to next stage: ${chalk.cyan(nextStage.name)}`));
        console.log(chalk.blue(`\nNext stage tasks:\n  ${nextStage.description}\n`));
        console.log(chalk.blue(`  Exit criteria: ${nextStage.exitCriteria.join(', ')}\n`));
        return 0;
      } catch (error) {
        console.error(chalk.red('✖ Error in automatic continue:'), error);
        return 1;
      }
    }

    default: {
      console.log(chalk.yellow('? Unknown command. Available commands: start, status, verify, next, continue'));
      console.log(chalk.blue(`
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
