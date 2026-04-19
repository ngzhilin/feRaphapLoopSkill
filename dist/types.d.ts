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
export declare const STAGES: Stage[];
