import { UsersService } from "../services/users.service";
export declare class UsersController {
    private readonly userService;
    constructor(userService: UsersService);
    create(body: {
        name: string;
        email: string;
    }): Promise<{
        name: string;
        id: number;
        email: string;
        createAt: Date;
        updateAt: Date;
    }>;
    findAll(): Promise<{
        name: string;
        id: number;
        email: string;
        createAt: Date;
        updateAt: Date;
    }[]>;
    finOne(id: number): Promise<{
        name: string;
        id: number;
        email: string;
        createAt: Date;
        updateAt: Date;
    } | null>;
    update(id: number, body: {
        name: string;
        email: string;
    }): Promise<{
        name: string;
        id: number;
        email: string;
        createAt: Date;
        updateAt: Date;
    }>;
    remove(id: number): Promise<{
        name: string;
        id: number;
        email: string;
        createAt: Date;
        updateAt: Date;
    }>;
}
