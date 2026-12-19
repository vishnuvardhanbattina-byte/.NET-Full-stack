import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'runtimeFormat',
})
export class RuntimeFormatPipe implements PipeTransform {
  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }
}
