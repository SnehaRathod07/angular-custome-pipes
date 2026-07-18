import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'subString',
  standalone: true
})
export class SubStringPipe implements PipeTransform {

  transform(value: string): string {
    if (!value) return '';
    return value.substring(9);
  }
}