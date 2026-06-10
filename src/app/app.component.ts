import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'loanform-task3';
  @ViewChild('loanform')  loanform!:NgForm
    onsubmit(){
    if(this.loanform.invalid){
     this.loanform.control.markAllAsTouched()
    }
    else{
      this.loanform.reset()
    }
  }

  onlyNumbers(event: KeyboardEvent) {
  const key = event.key;

  if (!/^[0-9]$/.test(key)) {
    event.preventDefault();
  }
}

onMobileInput(event: any) {
  event.target.value = event.target.value.replace(/[^0-9]/g, '');
}
numberOnly(event: KeyboardEvent): boolean {
  const charCode = event.which || event.keyCode;

  if (charCode < 48 || charCode > 57) {
    event.preventDefault();
    return false;
  }
  return true;
}
aadhaarNo: string = '';

formatAadhaar(event: any) {
  let value = event.target.value.replace(/\D/g, '');

  value = value.replace(/(\d{4})(?=\d)/g, '$1 ');

  this.aadhaarNo = value.substring(0, 14);
}
}
