interface PaymentModel {
  paymentProcess(): void;
}
interface StatusModel {
  postStatus(): void;
}
interface VoiceCallModel {
  Calling(): void;
  receiving(): void;
}
interface LocationShareModel {
  liveLocationShare(): void;
  currentLocationShare(): void;
}
class StartApplication implements PaymentModel, StatusModel, VoiceCallModel, LocationShareModel {
  paymentProcess(): void {
    console.log("Processing payment...");
  }
  postStatus(): void {
    console.log("Posting status...");
  }
  Calling(): void {
    console.log("Making a voice call...");
  }
  receiving(): void {
    console.log("Receiving a voice call...");
  }
  liveLocationShare(): void {
    console.log("Sharing live location...");
  }
  currentLocationShare(): void {
    console.log("Sharing current location...");
  }
  run(): void {
    console.log("Application started!");
  }
}
const app = new StartApplication();
app.run();
app.paymentProcess();
app.postStatus();
app.Calling();
app.receiving();
app.liveLocationShare();
app.currentLocationShare();