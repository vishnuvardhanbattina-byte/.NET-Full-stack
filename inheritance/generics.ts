//Generics in functions
function addition<M, N, O>(a: M, b: N, c: O): M | any {
    return [a, b, c];
}
console.log(addition<number, string, string>(50, "akshaymonika", "sai@gmail.com"));
console.log(addition<boolean, null, undefined>(false, null, undefined));

//Generics in Arrays
function Arrays<T>(arr: T[]): T[] {
    return arr;
}
console.log(Arrays<number>([10, 20, 30, 40, 50]));
console.log(Arrays<any>([10, true, { name: "akshaymonikaa" }, "typescript"]));

//generic in class
class List<T> {
    data: T;
    list: any[];
    constructor(data: T) {
        this.list = [];
        this.data = data;
    }

    public pushElement(data: T) {
        this.list.push(data);
    }
    getElements(): any[] | undefined {
        return this.list;
    }
}
