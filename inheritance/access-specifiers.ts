class College {
    private name?: string;
    private location?: string;
    private static c2?: College;
    private static count: number = 0;
    private constructor(name: string, location: string) {
        this.name = name;
        this.location = location;
    }
    public static getCreateObject(name: string, loc: string): College | undefined {
        if (this.count < 1) {
            this.c2 = new College(name, loc);
            this.count++;
            return this.c2;
        } else {
            console.log("Failed to create object limit reached");
            return undefined;
        }
    }
    public display(): void {
        console.log(`College Name: ${this.name}, Location: ${this.location}`);
    }
}
let c1 = College.getCreateObject("RVIT", "Guntur");
c1?.display();
let c2 = College.getCreateObject("Vignan", "Guntur");
console.log(c2);
