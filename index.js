// 1-misol

// class Person {
// 	constructor(name, age) {
// 		this.name = name
// 		this.age = age
// 	}
// 	greet() {
// 		return `Mening ismim ${this.name} va yoshim ${this.age} da.`
// 	}
// }
// const person1 = new Person('Shikhnazar', 21)
// console.log(person1.greet())

// 2-misol

// class BankAccount {
// 	constructor(balance) {
// 		this.balance = balance
// 	}
// 	deposit(amount) {
// 		this.balance += amount
// 		console.log(`${amount} qo'shildi. Balans: ${this.balance}`)
// 	}
// 	withdraw(amount) {
// 		if (this.balance >= amount) {
// 			this.balance -= amount
// 			console.log(`${amount} yechildi. Balans: ${this.balance}`)
// 		} else {
// 			console.log("Mablag' yetarli emas!")
// 		}
// 	}
// }
// const myAcc = new BankAccount(1000)
// myAcc.deposit(500)
// myAcc.withdraw(200)

// 3-misol

// class Rectangle {
// 	constructor(width, height) {
// 		this.width = width
// 		this.height = height
// 	}
// 	area() {
// 		return this.width * this.height
// 	}
// 	perimeter() {
// 		return 2 * (this.width + this.height)
// 	}
// }
// const rect = new Rectangle(10, 5)
// console.log(`Maydon:${rect.area()}, Perimetr:${rect.perimeter()}`)

// 4-misol

// class Student {
// 	constructor(name, id, grades = []) {
// 		this.name = name
// 		this.id = id
// 		this.grades = grades
// 	}
// 	calculateAverage() {
// 		if (this.grades.length === 0) return 0
// 		let sum = this.grades.reduce((a, b) => a + b, 0)
// 		return sum / this.grades.length
// 	}
// }
// const student1 = new Student('Vali', 101, [85, 90, 70, 100])
// console.log(`O'rtacha ball = ${student1.calculateAverage()}`)

// 5.-misol

// class Clock {
// 	displayTime() {
// 		let now = new Date()
// 		console.log(`Joriy vaqt: ${now.toLocaleTimeString()}`)
// 	}
// 	start() {
// 		setInterval(() => this.displayTime(), 1000)
// 	}
// }

// const myClock = new Clock()
// myClock.start()

// 6-misol

// class Employee {
// 	constructor(name, position, salary) {
// 		this.name = name
// 		this.position = position
// 		this.salary = salary
// 	}
// 	giveRaise(percentage) {
// 		this.salary += (this.salary * percentage) / 100
// 	}
// }
// const emp = new Employee('Shikhnazar', 'Dasturchi', 1000)
// emp.giveRaise(20)
// console.log(`Yangi maosh = ${emp.salary}`)

// 7-misol

// class Order {
// 	constructor() {
// 		this.items = []
// 	}
// 	addItem(name, quantity, price) {
// 		this.items.push({ name, quantity, price })
// 	}
// 	removeItem(name) {
// 		this.items = this.items.filter(i => i.name !== name)
// 	}
// 	calculateTotal() {
// 		return this.items.reduce((total, i) => total + i.price * i.quantity, 0)
// 	}
// }
// const myOrder = new Order()
// myOrder.addItem('Telefon', 1, 300)
// myOrder.addItem("G'ilof", 2, 10)
// console.log(`Jami summa = ${myOrder.calculateTotal()}`)

// 8-misol

// class Calculator {
// 	add(a, b) {
// 		return a + b
// 	}
// 	subtract(a, b) {
// 		return a - b
// 	}
// 	multiply(a, b) {
// 		return a * b
// 	}
// 	divide(a, b) {
// 		return a / b
// 	}
// }
// const calc = new Calculator()
// console.log(calc.multiply(5, 6))

// 9-misol

// class Stack {
// 	constructor() {
// 		this.items = []
// 	}
// 	push(element) {
// 		this.items.push(element)
// 	}
// 	pop() {
// 		return this.items.pop()
// 	}
// 	isEmpty() {
// 		return this.items.length === 0
// 	}
// }
// const stack = new Stack()
// stack.push('A')
// stack.push('B')
// console.log(stack.pop())

// 10-misol

class Vehicle {
	constructor(speed) {
		this.speed = speed
	}
}
class Car extends Vehicle {
	constructor(speed, fuel) {
		super(speed)
		this.fuel = fuel
	}
}
const myCar = new Car(220, 'Benzin')
console.log(`Tezlik:${myCar.speed}, Yoqilg'i:${myCar.fuel}`)
