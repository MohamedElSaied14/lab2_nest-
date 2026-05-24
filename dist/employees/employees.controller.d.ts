import { EmployeesService } from './employees.service';
export declare class EmployeesController {
    private readonly employeesService;
    constructor(employeesService: EmployeesService);
    getEmployees(): {
        id: number;
        name: string;
        age: string;
        salary: number;
    }[];
    getEmployeeById(id: string): {
        id: number;
        name: string;
        age: string;
        salary: number;
    } | undefined;
    getHighestPaidEmployee(): {
        id: number;
        name: string;
        age: string;
        salary: number;
    };
}
