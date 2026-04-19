"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runVerification = runVerification;
exports.runAllVerifications = runAllVerifications;
exports.allPassed = allPassed;
const child_process_1 = require("child_process");
/**
 * Run a verification command and return result
 */
function runVerification(command, cwd) {
    try {
        const output = (0, child_process_1.execSync)(command, {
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
    }
    catch (error) {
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
function runAllVerifications(commands, cwd) {
    return commands.map(cmd => runVerification(cmd, cwd));
}
/**
 * Check if all verifications passed
 */
function allPassed(results) {
    return results.every(r => r.success);
}
