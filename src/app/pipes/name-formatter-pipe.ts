import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'nameFormatter',
  standalone: true
})
export class NameFormatterPipe implements PipeTransform {

  transform(value: string, gender: string = 'Male'): string {
    if (!value) return '';

    const names = value.trim().split(' ');

    const firstName = names[0] || '';
    const middleName = names[1] || '';
    const lastName = names[2] || '';

    return `${gender === 'Male' ? 'Mr.' : 'Miss.'} 
            ${firstName.charAt(0)}. 
            ${middleName.charAt(0)}. 
            ${lastName}`;
  }
}