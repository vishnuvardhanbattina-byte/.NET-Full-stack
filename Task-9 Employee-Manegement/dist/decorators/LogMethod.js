"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogMethod = LogMethod;
function LogMethod(_target, key, desc) {
    const fn = desc.value;
    desc.value = function (...args) {
        console.log(`Executing Method: ${key}`);
        return fn.apply(this, args);
    };
}
