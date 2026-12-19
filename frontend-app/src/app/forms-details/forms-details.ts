import { Component, EventEmitter, Output } from '@angular/core';
import { FormsChild, FormSubmittedData } from '../forms-child/forms-child';

@Component({
  selector: 'app-form-details',
  imports: [FormsChild],
  templateUrl: './forms-details.html',
  styleUrl: './forms-details.css',
})
export class FormDetails {
  submittedData: FormSubmittedData | null = null;

  @Output() detailsChange = new EventEmitter<FormSubmittedData>();

  handleChildSubmit(data: FormSubmittedData): void {
    this.submittedData = data;
    this.detailsChange.emit(data);
  }
}
