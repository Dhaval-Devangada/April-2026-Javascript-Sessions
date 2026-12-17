class Employee1 {

    #salary; //25000

    constructor(salary) {
        this.#salary = salary;
    }

    setSalary(salary) {
        this.#salary = salary;
    }

    getSalary() {
        return this.#salary;
    }
}

let obj = new Employee1(25000);
let salary1 = obj.getSalary();
console.log(salary1);

obj.setSalary(30000);
let salary2 = obj.getSalary();
console.log(salary2);

