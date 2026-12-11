"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Storage = void 0;
class Storage {
    constructor() {
        this.items = [];
    }
    addItem(item) {
        this.items.push(item);
    }
    getItem(index) {
        const item = this.items[index];
        if (item === undefined) {
            throw new Error(`Item at index ${index} not found.`);
        }
        return item;
    }
    getAllItems() {
        return this.items;
    }
    removeItem(index) {
        this.items.splice(index, 1);
    }
}
exports.Storage = Storage;
//# sourceMappingURL=Storage.js.map