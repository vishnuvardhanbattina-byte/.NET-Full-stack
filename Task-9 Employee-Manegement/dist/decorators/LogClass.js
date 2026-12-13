"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogClass = LogClass;
function LogClass(target) {
    console.log(`Class Decorated: ${target.name}`);
}
