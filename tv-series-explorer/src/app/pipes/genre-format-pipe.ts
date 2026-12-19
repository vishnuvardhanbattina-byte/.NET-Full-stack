import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'genreFormat',
})
export class GenreFormatPipe implements PipeTransform {
  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }
}
