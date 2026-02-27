// 1
let book = {
    title: "Война и мир",
    author: "Лев Толстой",
    year: 1869
};

console.log(book.title);  // Война и мир
console.log(book.author); // Лев Толстой
console.log(book.year);   // 1869

// 2 
book.pages = 1225;
console.log(book.pages); // 1225

// 3 
delete book.year;
console.log(book); // {title: "Война и мир", author: "Лев Толстой", pages: 1225}

//4 
let student = {
    "full name": "Иван Петров"
};

console.log(student["full name"]); // Иван Петров
// 5 
let person = {name: "Ivan", age: 30};
person.age += 1;
// или person.age = person.age + 1;
console.log(person); // {name: "Ivan", age: 31}

// 6 
let car = {
    brand: "Toyota",
    model: "Camry",
    engine: {
        power: 150,
        type: "diesel"
    }
};

console.log(car.engine.type); // diesel

// 7 
console.log(car?.owner?.name); // undefined (ошибки не будет)

// 8 
let user = {id: 1, login: "root", isAdmin: true};

for (let key in user) {
    console.log(`Ключ: ${key}, Значение: ${user[key]}`);
}
// Вывод:
// Ключ: id, Значение: 1
// Ключ: login, Значение: root
// Ключ: isAdmin, Значение: true

// 9 
let orders = {
    id1: { product: "Phone", price: 500 },
    id2: { product: "Laptop", price: 1500 }
};

console.log(orders.id2.price); // 1500
// или
console.log(orders["id2"]["price"]); // 1500

// 10 
function getValueByKey(user, key) {
    return user[key];
}

// Пример использования:
let testUser = {name: "Anna", age: 25, city: "Moscow"};
console.log(getValueByKey(testUser, "name")); // Anna
console.log(getValueByKey(testUser, "age"));  // 25
