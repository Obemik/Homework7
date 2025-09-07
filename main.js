//1
//1.1)
car = {
    brand: "Toyota",
    model: "rav4",
    year: 2020,
    colors: ["Gray", "Black", "White"],
    getCarInfo() {
        return `Mark: ${this.brand}, Model: ${this.model}, Year: ${this.year}`; //2.1)
    }
};
//1.2)
console.log(`Car Info: ${car.brand} ${car.model}, Primary Color: ${car.colors[0]}`); 
//2.2)
console.log(car.getCarInfo());

//3
//3.1)
student = {
    name: "John",
    age: 18,
    grade: "A"
};
//3.2)
propertyName = "grade";
//3.3)
console.log(student[propertyName]);

//4
//4.1)
product = {
    name : "Ноутбук",
    price : 1200,
    category : "Electronics",
    stock : 30
};
//4.2)
function getProperties(obj) {
    return Object.keys(obj);
}
//4.3)
console.log("Product Properties: ", getProperties(product).join(", "));