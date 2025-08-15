export type Priority = "LOW" | "MEDIUM" | "URGENT";

export interface Category {
    id: number;
    name: string;
    color: string;
}

export interface Task {
    id: number;
    title: string;
    description?: string;
    completed: boolean;
    priority: Priority;
    dueDate?: string;
    createdAt: string;
    updatedAt: string;
    categoryId: number;
    category: Category;
}

export interface TaskFormData {
    title: string;
    description?: string;
    priority: Priority;
    dueDate?: string;
    categoryId: number;
}

export interface FilterOptions {
    category?: number;
    priority?: Priority;
    completed?: boolean;
    search?: string;
}

export interface TaskStats {
    total: number;
    completed: number;
    pending: number;
    urgent: number;
}