"use strict";
class StartApplication {
    paymentProcess() {
        console.log("Processing payment...");
    }
    postStatus() {
        console.log("Posting status...");
    }
    Calling() {
        console.log("Making a voice call...");
    }
    receiving() {
        console.log("Receiving a voice call...");
    }
    liveLocationShare() {
        console.log("Sharing live location...");
    }
    currentLocationShare() {
        console.log("Sharing current location...");
    }
    run() {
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
