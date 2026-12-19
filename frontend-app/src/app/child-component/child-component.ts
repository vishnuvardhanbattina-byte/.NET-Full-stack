import { JsonPipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  imports: [JsonPipe],
  selector: 'app-child-component',
  styleUrl: './child-component.css',
  templateUrl: './child-component.html',
})
export class ChildComponent {
  @Input('student') parentComponentData: any = {};
  @Input('allSkills') skillsData: any = {};

  @Output() booking = new EventEmitter<string> ()

 bootTicket() {
   this.booking.emit("Ticket Booked Successfully");
 }
}
