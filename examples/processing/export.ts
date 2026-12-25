import { Inject, Injectable } from '@nestjs/common';
import type { Writable } from 'node:stream';
import { pipeline } from 'node:stream/promises';

export interface Row { id: number; name: string }
export interface RowSource {
  // Rows with id > after, ordered by id, at most `size` of them.
  page(after: number, size: number, signal?: AbortSignal): Promise<Row[]>;
}
export const ROW_SOURCE = Symbol('ROW_SOURCE');
export const EXPORT_BATCH_SIZE = 100;

@Injectable()
export class RowExport {
  constructor(@Inject(ROW_SOURCE) private readonly source: RowSource) {}

  // pipeline() asks for the next batch only when the destination can take it, destroys the
  // destination on failure or abort, and rejects. A partial file is the caller's to discard.
  writeTo(destination: Writable, signal?: AbortSignal): Promise<void> {
    return pipeline(this.batches(signal), destination, { signal });
  }

  private async *batches(signal?: AbortSignal): AsyncGenerator<string> {
    let after = 0;
    while (true) {
      const rows = await this.source.page(after, EXPORT_BATCH_SIZE, signal);
      if (rows.length > 0) yield rows.map(row => `${JSON.stringify(row)}\n`).join('');
      if (rows.length < EXPORT_BATCH_SIZE) return;
      after = rows[rows.length - 1].id;
    }
  }
}
