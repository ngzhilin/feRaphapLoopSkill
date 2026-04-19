export interface InitOptions {
    projectName: string;
    outputDir: string;
}
export declare function initializeProject(options: InitOptions): Promise<void>;
