import fs from 'fs-extra';
import path from 'path';
import { LoopConfig } from './types';

export interface InitOptions {
  projectName: string;
  outputDir: string;
}

export async function initializeProject(options: InitOptions): Promise<void> {
  const { projectName, outputDir } = options;
  const projectPath = path.resolve(outputDir, projectName);

  // Create directory structure
  await fs.ensureDir(projectPath);
  await fs.ensureDir(path.join(projectPath, 'docs', 'specs'));
  await fs.ensureDir(path.join(projectPath, 'docs', 'plans'));
  await fs.ensureDir(path.join(projectPath, 'src'));

  // Copy templates
  const templateDir = path.join(__dirname, '..', 'src', 'templates');

  const defaultConfig: LoopConfig = {
    projectName,
    currentStage: 0,
    maxRetries: 3,
    verificationHooks: ['lint', 'type-check', 'test', 'build'],
    stateFilePath: 'loop-state.md'
  };

  // Create loop-state.md from template
  const loopStateTemplate = await fs.readFile(
    path.join(templateDir, 'loop-state.md'),
    'utf8'
  );
  const loopStateContent = loopStateTemplate.replace(
    /\{\{projectName\}\}/g,
    projectName
  );
  await fs.writeFile(path.join(projectPath, 'loop-state.md'), loopStateContent);

  // Create .gitignore
  const gitignore = `node_modules/\n*.log\n.DS_Store\ndist/\nbuild/\n.env\n.env.local\n`;
  await fs.writeFile(path.join(projectPath, '.gitignore'), gitignore);

  // Create README.md
  const readme = `# ${projectName}

Built with Ralph Loop - the Markdown state machine workflow for AI-driven development.

## Getting Started

See \`loop-state.md\` for current workflow status.
`;
  await fs.writeFile(path.join(projectPath, 'README.md'), readme);

  console.log(`Initialized Ralph Loop project "${projectName}" at ${projectPath}`);
}
