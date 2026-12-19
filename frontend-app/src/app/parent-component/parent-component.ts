import { Component } from '@angular/core';
import { ChildComponent } from '../child-component/child-component';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [ChildComponent, FormsModule],
  selector: 'app-parent-component',
  styleUrl: './parent-component.css',
  templateUrl: './parent-component.html',
})
export class ParentComponent {
  studentDetails = {
    name: "sai",
    phoneNo: 987456130,
    email:"ravi@gmail.com"
  };
skills=["HTML","CSS","JS","Angular"]

message:string="";
receiveData(data:string){
  this.message=data;

}
}
