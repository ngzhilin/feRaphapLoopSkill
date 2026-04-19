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
    // Stop at next heading
    const lines = blockersSection.split('\n');
    const blockerLines: string[] = [];
    for (const line of lines) {
      if (line.startsWith('## ')) break;
      if (line.startsWith('- ') && !line.includes('None currently')) {
        blockerLines.push(line.replace(/^-\s*/, '').trim());
      }
    }
    state.blockers = blockerLines.filter(Boolean);
  }

  // Parse decisions
  const decisionsSection = content.split('## Decision Log')[1];
  if (decisionsSection) {
    // Stop at next heading
    const lines = decisionsSection.split('\n');
    const decisionLines: string[] = [];
    for (const line of lines) {
      if (line.startsWith('## ')) break;
      if (line.startsWith('- ')) {
        const decision = line.replace(/^-\s*/, '').trim();
        if (decision) {
          const match = decision.match(/^(\d{4}-\d{2}-\d{2}):\s*(.+)$/);
          if (match) {
            state.decisions.push({ date: match[1], description: match[2] });
          } else {
            state.decisions.push({ date: '', description: decision });
          }
        }
      }
    }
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
