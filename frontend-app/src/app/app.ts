import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ParentComponent } from './parent-component/parent-component';
import { FormDetails } from './forms-details/forms-details';
import { FormSubmittedData } from './forms-child/forms-child';
import { EmailDetails } from './email-details/email-details';
import { StudentRegisterForm } from './student-register-form/student-register-form';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule, ParentComponent,EmailDetails, FormDetails,StudentRegisterForm],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  isDisplayValue = true;
  inputValue = '';
  latestDetails: FormSubmittedData | null = null;

  clickHandler(e: MouseEvent): void {
    this.isDisplayValue = !this.isDisplayValue;
    console.log(e);
  }

  onDetailsReceived(data: FormSubmittedData): void {
    this.latestDetails = data;
  }
}
