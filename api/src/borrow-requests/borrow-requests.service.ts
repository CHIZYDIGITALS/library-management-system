import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto.js';
import { calculateFine } from './fine-calculator.js';

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  async findAllBorrowRequests() {
    return this.prisma.borrowRequest.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        book: true,
      },
      orderBy: {
        requestDate: 'desc',
      },
    });
  }

  async createBorrowRequests(userId: string, bookIds: string[]) {
    const books = await this.prisma.book.findMany({
      where: {
        id: {
          in: bookIds,
        },
      },
    });

    if (books.length !== bookIds.length) {
      throw new NotFoundException('One or more books were not found');
    }

    return this.prisma.$transaction(
      books.map((book) =>
        this.prisma.borrowRequest.create({
          data: {
            userId,
            bookId: book.id,
            bookTitle: book.title,
            bookAuthor: book.author,
          },
        }),
      ),
    );
  }

  async updateBorrowRequest(id: string, dto: UpdateBorrowRequestDto) {
    const borrowRequest = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });

    if (!borrowRequest) {
      throw new NotFoundException('Borrow request not found');
    }

    const effectiveDueDate = dto.dueDate
      ? new Date(dto.dueDate)
      : borrowRequest.dueDate;

    if (dto.status === 'RETURNED' && !effectiveDueDate) {
      throw new BadRequestException(
        'A due date must be set before returning a book',
      );
    }

    const returnDate = new Date();

    return this.prisma.borrowRequest.update({
      where: { id },
      data: {
        status: dto.status,
        ...(dto.dueDate && {
          dueDate: new Date(dto.dueDate),
        }),
        ...(dto.status === 'RETURNED' && {
          returnDate,
          fineAmount: calculateFine(effectiveDueDate!, returnDate),
        }),
      },
    });
  }
}
