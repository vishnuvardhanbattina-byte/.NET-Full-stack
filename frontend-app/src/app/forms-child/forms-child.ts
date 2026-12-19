import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface FormSubmittedData {
  firstName: string;
  email: string;
}

@Component({
  selector: 'app-forms-child',
  imports: [FormsModule],
  templateUrl: './forms-child.html',
  styleUrl: './forms-child.css',
})
export class FormsChild {
  firstName = '';
  email = '';

  @Output() formSubmit = new EventEmitter<FormSubmittedData>();

  onSubmit() {
    this.formSubmit.emit({
      firstName: this.firstName,
      email: this.email,
    });
  }

  onReset() {
    this.firstName = '';
    this.email = '';
  }
}
