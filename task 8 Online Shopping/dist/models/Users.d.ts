export declare abstract class User {
    protected userId: number;
    name: string;
    private email;
    constructor(userId: number, name: string, email: string);
    login(): void;
    abstract displayRole(): void;
}
//# sourceMappingURL=Users.d.ts.map