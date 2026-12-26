import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Student } from '../model/student';
import { Course } from '../model/course';
import { StudentCard } from './student-card/student-card';
import { FormsModule } from '@angular/forms';
import { Calculator } from './calculator/calculator';

@Component({
  imports: [RouterOutlet
        , FormsModule
        , StudentCard
        , Calculator],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App implements OnInit, OnDestroy {
  protected readonly title = signal('angular-fundamental');

  name: string = "";
  age: number = 0;
  isActive: boolean = false
  grade: number = 0;
  students: Student[] = [];

  ngOnInit(): void {
    alert("Start App");
  }

  ngOnDestroy(): void {
    alert("End App");
  }

  save() {
    const newStudent: Student = {
      id: this.students.length + 1,
      name: this.name,
      age: this.age,
      isActive: this.isActive,
      grade: this.grade + ""
    };
    this.students.push(newStudent);

    // Reset form fields
    this.name = "";
    this.age = 0;
    this.isActive = false;
    this.grade = 0;
  }

  deleteStudent(student: Student|null) {
    if(student) {
      const index = this.students.indexOf(student);
      if (index > -1) {
        this.students.splice(index, 1);
      }
    }
  }

  alert(){
    alert("Hello");
  }
  // result = "Hello";
  // name: string = "Surajai";
  // age: number = 25;
  // isActive: boolean = true;
  // hobbies: string[] = ['Reading', 'Traveling', 'Cooking'];
  // activeStudent: Student;
  // activeCourses: Course[] = [
  //   { id: 1, title: 'Mathematics', credit: 3 },
  //   { id: 2, title: 'Physics', credit: 4 },
  //   { id: 3, title: 'Chemistry', credit: 3 }
  // ];

  // greet(): string {
  //   return `Hello, my name is ${this.name}, I am ${this.age} years old, and I am ${this.isActive ? 'active' : 'inactive'}. My hobbies include ${this.hobbies.join(', ')}.`;
  // }

  // getTotalCredits(): number {
  //   let totalCredits = 0;
  //   for(let i = 0; i < this.activeCourses.length; i++) {
  //     totalCredits += this.activeCourses[i].credit;
  //   }
  //   return totalCredits;
  // }

  // constructor() {
  //   this.activeStudent = {
  //     id: 1,
  //     name: 'John Doe',
  //     age: 20,
  //     isActive: true
  //   }

  //   let testUnionType: string | number = "Hello";
  //   testUnionType = 123;

  // }

  //Exercise
  //1. สร้าง Interface ชื่อว่า Course ที่มี properties ดังนี้
  // - id: number (readonly)
  // - title: string
  // - credit: number
  //2. สร้างตัวแปรใน Component ชื่อว่า activeCourses ที่เป็น array ของ Course
  //  และกำหนดค่าเริ่มต้นให้สัก 2++ รายการ
  //3. สร้าง Function ใน Component ชื่อ getTotalCredits() 
  // ที่ return ผลรวมของ credit ของ activeCourse ทั้งหมด
  //4. แสดงผลลัพธ์ของ getTotalCredits() ใน template

}
