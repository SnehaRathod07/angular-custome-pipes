import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'subStringWithParameter',
  standalone: true
})
export class SubStringWithParameterPipe implements PipeTransform {

  transform(value: string, start: number, end?: number): string {
    if (!value) return '';
    return end !== undefined
      ? value.substring(start, end)
      : value.substring(start);
  }
}
