import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

import { SubStringPipe } from '../pipes/sub-string-pipe';
import { SubStringWithParameterPipe } from '../pipes/sub-string-with-parameter-pipe';
import { NameFormatterPipe } from '../pipes/name-formatter-pipe';
import { MobileNoFormatterPipe } from '../pipes/mobile-no-formatter-pipe';

@Component({
  selector: 'app-custom-pipe',
  standalone: true,
  imports: [
    NgFor,
    SubStringPipe,
    SubStringWithParameterPipe,
    NameFormatterPipe,
    MobileNoFormatterPipe
  ],
  templateUrl: './custom-pipe.html',
  styleUrl: './custom-pipe.css',
})
export class CustomPipe {

  academyName = "BrightPath Career Institute";

  persons = [
    { 
      fullName:'Sameer Vinod Chavan', 
      countryCode:'IND', 
      mobileNo:'9876543217', 
      gender:'Male' 
    },
    { 
      fullName:'Sonam Vishal Rane', 
      countryCode:'AUS', 
      mobileNo:'8765432167', 
      gender:'Female' 
    },
    { 
      fullName:'Suhani Vikram Jha', 
      countryCode:'PAK', 
      mobileNo:'7896543215', 
      gender:'Female' 
    },
    { 
      fullName:'Suhas Amit Patil', 
      countryCode:'USA', 
      mobileNo:'9988776655', 
      gender:'Male' 
    },
    { 
      fullName:'Surbhi Raj Kulkarni', 
      countryCode:'UK', 
      mobileNo:'8877665544', 
      gender:'Female' 
    },
    { 
      fullName:'Soham Suresh Pawar', 
      countryCode:'UAE', 
      mobileNo:'7766554433', 
      gender:'Male' 
    },
    { 
      fullName:'Sira Anil Deshmukh', 
      countryCode:'GER', 
      mobileNo:'6655443322', 
      gender:'Female' 
    },
    { 
      fullName:'Sourabh Kiran Shinde', 
      countryCode:'FRA', 
      mobileNo:'5544332211', 
      gender:'Male' 
    },
    { 
      fullName:'Snehal Ajay More', 
      countryCode:'JPN', 
      mobileNo:'4433221100', 
      gender:'Female' 
    },
    { 
      fullName:'Seema Nitin Patil', 
      countryCode:'CAN', 
      mobileNo:'9123456789', 
      gender:'Male' 
    },
    { 
      fullName:'Swara Mahesh Jadhav', 
      countryCode:'IND', 
      mobileNo:'8234567891', 
      gender:'Female' 
    },
    { 
      fullName:'Satyjeet Deep Singh', 
      countryCode:'AUS', 
      mobileNo:'7345678912', 
      gender:'Male' 
    },
    { 
      fullName:'Sanvi Sunil Yadav', 
      countryCode:'USA', 
      mobileNo:'6456789123', 
      gender:'Female' 
    },
    { 
      fullName:'Sanit Raj Sharma', 
      countryCode:'UK', 
      mobileNo:'5567891234', 
      gender:'Male' 
    },
    { 
      fullName:'Soumya Rohit Joshi', 
      countryCode:'PAK', 
      mobileNo:'4678912345', 
      gender:'Female' 
    },
    { 
      fullName:'Sagar Omkar Kale', 
      countryCode:'UAE', 
      mobileNo:'3789123456', 
      gender:'Male' 
    },
    { fullName:'Sanika Vivek Nair', 
      countryCode:'GER', 
      mobileNo:'2891234567', 
      gender:'Female' 
    },
    { fullName:'Suyash Pradeep Gupta', 
      countryCode:'CAN', 
      mobileNo:'1902345678', 
      gender:'Male' 
    },
    { fullName:'Supriya Watson Lee', 
      countryCode:'UK', 
      mobileNo:'8887776665', 
      gender:'Female' 
    },
    { fullName:'Suchit Michael Scott', 
      countryCode:'USA',
       mobileNo:'9998887776',
       gender:'Male' 
      }
  ];
}