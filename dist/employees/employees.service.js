"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmployeesService = void 0;
const common_1 = require("@nestjs/common");
let EmployeesService = class EmployeesService {
    employees = [
        {
            id: 1,
            name: 'Ahmed',
            age: '25',
            salary: 10000,
        },
        {
            id: 2,
            name: 'Mohamed',
            age: '30',
            salary: 15000,
        },
        {
            id: 3,
            name: 'Ali',
            age: '28',
            salary: 20000,
        },
        {
            id: 4,
            name: 'Sara',
            age: '26',
            salary: 12000,
        },
    ];
    getEmployees() {
        return this.employees;
    }
    getEmployeeById(id) {
        return this.employees.find(emp => emp.id === id);
    }
    getHighestPaidEmployee() {
        return this.employees.reduce((highest, current) => {
            return current.salary > highest.salary ? current : highest;
        });
    }
};
exports.EmployeesService = EmployeesService;
exports.EmployeesService = EmployeesService = __decorate([
    (0, common_1.Injectable)()
], EmployeesService);
//# sourceMappingURL=employees.service.js.map