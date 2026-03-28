let obj = {
    func1: function (num1, num2) {
        console.log(arguments)
        return num1 + num2;
    },
    func2: function (num1, num2) {
        console.log(arguments)
        return num1 - num2
    },
    func3: function (num1, num2) {
        console.log(arguments)
        return num1 * num2
    },
    func4: function (num1, num2) {
        console.log(arguments)
        return num1 / num2
    }

}
console.log(obj.func1(Math.round(Math.random()*100), Math.round(Math.random()*100)))
console.log(obj.func2(Math.round(Math.random()*100), Math.round(Math.random()*100)))
console.log(obj.func3(Math.round(Math.random()*100), Math.round(Math.random()*100)))
console.log(obj.func4(Math.round(Math.random()*100), Math.round(Math.random()*100)))