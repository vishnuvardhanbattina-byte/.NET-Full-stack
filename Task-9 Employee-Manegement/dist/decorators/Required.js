"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Required = Required;
exports.validate = validate;
const requiredKeys = [];
function Required(_target, key) {
    requiredKeys.push(key);
}
function validate(obj) {
    for (const key of requiredKeys) {
        if (!obj[key]) {
            console.log(`Validation Error: '${key}' is required.`);
            return false;
        }
    }
    console.log("Validation Success!");
    return true;
}
