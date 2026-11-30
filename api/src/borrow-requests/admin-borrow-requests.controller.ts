import { Controller, Get, Patch, UseGuards, Param, Body } from '@nestjs/common';

import { Role } from '@prisma/client';
import { BorrowRequestsService } from './borrow-requests.service.js';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { Roles } from '../auth/roles.decorator.js';

@Controller('admin/borrow-requests')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.LIBRARIAN)
export class AdminBorrowRequestsController {
  constructor(private readonly borrowRequestsService: BorrowRequestsService) {}

  @Get()
  findAll() {
    return this.borrowRequestsService.findAllBorrowRequests();
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateBorrowRequestDto) {
    return this.borrowRequestsService.updateBorrowRequest(id, dto);
  }
}
