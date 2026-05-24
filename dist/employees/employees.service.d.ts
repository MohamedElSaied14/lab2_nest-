export declare class EmployeesService {
    employees: {
        id: number;
        name: string;
        age: string;
        salary: number;
    }[];
    getEmployees(): {
        id: number;
        name: string;
        age: string;
        salary: number;
    }[];
    getEmployeeById(id: number): {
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
