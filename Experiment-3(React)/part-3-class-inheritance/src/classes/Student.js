// src/classes/Student.js
import Person from "./Person";

class Student extends Person {
  constructor(name, age, course) {
    super(name, age);
    this.course = course;
  }

  getInfo() {
    return `Student - Name: ${this.name}, Age: ${this.age}, Course: ${this.course}`;
  }
}

export default Student;
