function validate(target: any, propertyKey: string) {
    let value: any;
    Object.defineProperty(target, propertyKey, {
        configurable: true,
        enumerable: true,

        get: function () {
            return value;
        },
        set: function (newValue: any) {
            if (propertyKey === "username") {
                if (newValue.trim() === "") {
                    throw new Error("Username cannot be empty");
                }
            }
            else if (propertyKey === "password") {
                if (newValue.trim() === "") {
                    throw new Error("Password cannot be empty");
                }
            }
            value = newValue;
        }
    })
}
export class User{
    @validate
    username: string="user@hn"
    @validate
    password: string="user@123"
    login(){
        console.log("User Logged In Successfully");
    }
}