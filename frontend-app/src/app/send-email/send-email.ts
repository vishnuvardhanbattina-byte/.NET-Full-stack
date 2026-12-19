import { Component } from '@angular/core';

@Component({
  selector: 'app-send-email',
  imports: [],
  templateUrl: './send-email.html',
  styleUrl: './send-email.css',
})
export class SendEmail {

  message = `hey Hi Dear
    TCS HR This Side .. Congratulation your shortlisted round
    please follow for next round

    Regard
    ------
    HR
    hr@tcs.com`;

  sendMessage() {
    return this.message;
  }
}



