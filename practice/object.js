let stdDetails = {
    name: "vishnu",
    fees: 55555,
    isActive: true,
    skills: ["database integration", "UI/UX desiging"],
    address: {
        city: "Kaikaluru",
        "pin code": 52133,
        state: "AP"
    },
    phoneNo: null,
    actions: function() {
        console.log("Playing Games");
    }
};

console.log(stdDetails.name);
console.log(stdDetails.skills[1]);
console.log(stdDetails.address.city);
stdDetails.actions();

