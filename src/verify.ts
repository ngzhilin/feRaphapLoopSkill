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
