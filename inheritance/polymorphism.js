"use strict";
class Amazon {
    order() {
        console.log("User Order something");
    }
}
class Cloths extends Amazon {
    order() {
        console.log("User Ordering Cloths");
    }
}
class GroceryItems extends Amazon {
    order() {
        console.log("User buy GroceryItems");
    }
}
class FootWear extends Amazon {
    order() {
        console.log("User buy footWare");
    }
}
class User {
    static buy(a1) {
        a1.order();
    }
}
User.buy(new Cloths());
User.buy(new FootWear());
User.buy(new GroceryItems());
