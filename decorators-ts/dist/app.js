class Demo {
    @Max(10)
    exec(a) {
        console.log(a);
    }
}
function methodDec(target, context) {
    console.log("Init method");
    return function (...args) {
        console.log("Method called");
        return target.call(this, ...args);
    };
}
function Max(num) {
    return function (target, context) {
        return function (...args) {
            if (args[0] > num) {
                throw new Error(`значение больше ${num}`);
            }
            console.log("Method called");
            return target.call(this, ...args);
        };
    };
}
const demo = new Demo();
demo.exec(1);
export {};
//# sourceMappingURL=app.js.map