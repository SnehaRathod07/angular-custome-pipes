import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'mobileNoFormatter',
  standalone: true
})
export class MobileNoFormatterPipe implements PipeTransform {

  private countryCodeMap: { [key: string]: string } = {
    IND: '+91',
    AUS: '+61',
    PAK: '+92',
    USA: '+1',
    UK: '+44',
    UAE: '+971',
    CAN: '+1',
    GER: '+49',
    FRA: '+33',
    JPN: '+81'
  };

  transform(value: string, countryCode: string): string {
    if (!value) return '';

    const dialCode = this.countryCodeMap[countryCode];

    return dialCode ? `${dialCode}-${value}` : value;
  }
}
