export class Storage<T> {
    private items: T[] = [];

    public addItem(item: T): void {
        this.items.push(item);
    }

    public getItem(index: number): T {
        const item = this.items[index];
        if (item === undefined) {
            throw new Error(`Item at index ${index} not found.`);
        }
        return item;
    }

    public getAllItems(): T[] {
        return this.items;
    }

    public removeItem(index: number): void {
        this.items.splice(index, 1);
    }
}