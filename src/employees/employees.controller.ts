import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { EmployeesService } from './employees.service';

@ApiTags('Employees')
@Controller('employees')
export class EmployeesController {
  constructor(private readonly employeesService: EmployeesService) {}

  // GET /employees
  @Get()
  @ApiOperation({ summary: 'List all employees' })
  getEmployees() {
    return this.employeesService.getEmployees();
  }

  // GET /employees/highest/salary — must be defined BEFORE :id
  @Get('highest/salary')
  @ApiOperation({ summary: 'Get highest paid employee' })
  getHighestPaidEmployee() {
    return this.employeesService.getHighestPaidEmployee();
  }

  // GET /employees/:id
  @Get(':id')
  @ApiOperation({ summary: 'Get employee by id' })
  getEmployeeById(@Param('id') id: string) {
    return this.employeesService.getEmployeeById(Number(id));
  }
}
