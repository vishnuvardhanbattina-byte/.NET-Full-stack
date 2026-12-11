export abstract class User {
    protected userId: number; // Accessible in User and child classes
    public name: string;      // Accessible everywhere
    private email: string;    // Accessible only inside User

    constructor(userId: number, name: string, email: string) {
        this.userId = userId;
        this.name = name;
        this.email = email;
    }

    public login(): void {
        console.log(`${this.name} (${this.email}) logged in.`);
    }

    public abstract displayRole(): void;
}