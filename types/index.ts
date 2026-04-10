// User type
export interface User {
    id: number;
    name: string;
    email: string;
    company: {
        name: string;
    };
}

// Post type
export interface Post {
    id: number;
    userId: number;
    title: string;
    body: string;
}

// New Post Form type
export interface NewPost {
    title: string;
    body: string;
}