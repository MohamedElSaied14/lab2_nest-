import { Injectable } from '@nestjs/common';

@Injectable()
export class EmployeesService {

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

  // List employees
  getEmployees() {
    return this.employees;
  }

  // Get employee by id
  getEmployeeById(id: number) {
    return this.employees.find(emp => emp.id === id);
  }

  // Get highest paid employee
  getHighestPaidEmployee() {
    return this.employees.reduce((highest, current) => {
      return current.salary > highest.salary ? current : highest;
    });
  }
}