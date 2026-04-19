import { VerificationResult } from './types';
/**
 * Run a verification command and return result
 */
export declare function runVerification(command: string, cwd?: string): VerificationResult;
/**
 * Run all configured verification hooks
 */
export declare function runAllVerifications(commands: string[], cwd?: string): VerificationResult[];
/**
 * Check if all verifications passed
 */
export declare function allPassed(results: VerificationResult[]): boolean;
