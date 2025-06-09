export enum ProjectStatus {
    active,
    finished
}

export interface Project {
    id: string;
    name: string;
    status: ProjectStatus;
}