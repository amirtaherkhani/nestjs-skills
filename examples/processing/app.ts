import 'reflect-metadata';
import {
  BadRequestException, Controller, DynamicModule, Get, Module, ParseIntPipe, Query, ServiceUnavailableException,
} from '@nestjs/common';
import { STOCK_SOURCE, StockLookup, type StockSource } from './bounded';
import { ROW_SOURCE, RowExport, type RowSource } from './export';
import { POOL_OPTIONS, PoolUnavailableError, PrimePool, type PoolOptions } from './worker-pool';

const MAX_LIMIT = 50_000_000;

@Controller('primes')
class PrimesController {
  constructor(private readonly pool: PrimePool) {}

  @Get()
  async count(@Query('limit', ParseIntPipe) limit: number): Promise<{ count: number }> {
    if (limit < 1 || limit > MAX_LIMIT) throw new BadRequestException(`limit must be 1 to ${MAX_LIMIT}`);
    try {
      return { count: await this.pool.count(limit) };
    } catch (error) {
      if (error instanceof PoolUnavailableError) throw new ServiceUnavailableException('Try again later');
      throw error;
    }
  }
}

@Module({})
export class ProcessingModule {
  static register(options: { pool: PoolOptions; stock: StockSource; rows: RowSource }): DynamicModule {
    return {
      module: ProcessingModule,
      controllers: [PrimesController],
      providers: [
        StockLookup, RowExport, PrimePool,
        { provide: POOL_OPTIONS, useValue: options.pool },
        { provide: STOCK_SOURCE, useValue: options.stock },
        { provide: ROW_SOURCE, useValue: options.rows },
      ],
    };
  }
}
