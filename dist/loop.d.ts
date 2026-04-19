import { LoopState, Stage } from './types';
/**
 * Parse loop-state.md file into LoopState object
 */
export declare function parseLoopState(filePath: string): LoopState;
/**
 * Get current stage object from state
 */
export declare function getCurrentStage(state: LoopState): Stage | undefined;
/**
 * Update progress percentage in loop state file
 */
export declare function updateProgress(filePath: string, percent: number): void;
/**
 * Advance to next stage
 */
export declare function advanceToNextStage(filePath: string): Stage;
