"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.initializeProject = initializeProject;
const fs_extra_1 = __importDefault(require("fs-extra"));
const path_1 = __importDefault(require("path"));
async function initializeProject(options) {
    const { projectName, outputDir } = options;
    const projectPath = path_1.default.resolve(outputDir, projectName);
    // Create directory structure
    await fs_extra_1.default.ensureDir(projectPath);
    await fs_extra_1.default.ensureDir(path_1.default.join(projectPath, 'docs', 'specs'));
    await fs_extra_1.default.ensureDir(path_1.default.join(projectPath, 'docs', 'plans'));
    await fs_extra_1.default.ensureDir(path_1.default.join(projectPath, 'src'));
    // Copy templates
    const templateDir = path_1.default.join(__dirname, '..', 'src', 'templates');
    const defaultConfig = {
        projectName,
        currentStage: 0,
        maxRetries: 3,
        verificationHooks: ['lint', 'type-check', 'test', 'build'],
        stateFilePath: 'loop-state.md'
    };
    // Create loop-state.md from template
    const loopStateTemplate = await fs_extra_1.default.readFile(path_1.default.join(templateDir, 'loop-state.md'), 'utf8');
    const loopStateContent = loopStateTemplate.replace(/\{\{projectName\}\}/g, projectName);
    await fs_extra_1.default.writeFile(path_1.default.join(projectPath, 'loop-state.md'), loopStateContent);
    // Create .gitignore
    const gitignore = `node_modules/\n*.log\n.DS_Store\ndist/\nbuild/\n.env\n.env.local\n`;
    await fs_extra_1.default.writeFile(path_1.default.join(projectPath, '.gitignore'), gitignore);
    // Create README.md
    const readme = `# ${projectName}

Built with Ralph Loop - the Markdown state machine workflow for AI-driven development.

## Getting Started

See \`loop-state.md\` for current workflow status.
`;
    await fs_extra_1.default.writeFile(path_1.default.join(projectPath, 'README.md'), readme);
    console.log(`Initialized Ralph Loop project "${projectName}" at ${projectPath}`);
}
