"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.STAGES = void 0;
exports.STAGES = [
    {
        id: 0,
        name: 'Explore & Refine',
        description: 'Understand requirements, explore existing code',
        exitCriteria: [
            'Scope bounded',
            'Key decisions recorded',
            'Requirements clarified'
        ]
    },
    {
        id: 1,
        name: 'Design Specification',
        description: 'Create complete design document',
        exitCriteria: [
            'Design document complete',
            'No TBD or placeholders',
            'Design approved'
        ]
    },
    {
        id: 2,
        name: 'Implementation Plan',
        description: 'Break down tasks and plan implementation order',
        exitCriteria: [
            'All tasks defined',
            'Dependencies clear',
            'Plan approved'
        ]
    },
    {
        id: 3,
        name: 'Iterative Implementation',
        description: 'Code one task at a time with verification',
        exitCriteria: [
            'All tasks complete',
            'All verification hooks passing',
            'Feature works end-to-end'
        ]
    },
    {
        id: 4,
        name: 'Self-Review',
        description: 'Automatic quality and security check',
        exitCriteria: [
            'All checks complete',
            'Issues fixed or recorded',
            'Documentation updated'
        ]
    },
    {
        id: 5,
        name: 'Complete',
        description: 'Project ready for merge/release',
        exitCriteria: [
            'All acceptance criteria met',
            'Final state documented',
            'Ready for review'
        ]
    }
];
