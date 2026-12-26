import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Calculation, Operator } from '../../model/calculation';
import { CalculationHistory } from '../calculation-history/calculation-history';

// Component หลัก: รับค่า คำนวณ และเก็บประวัติ
@Component({
  imports: [FormsModule, CalculationHistory],
  selector: 'app-calculator',
  styleUrl: './calculator.scss',
  templateUrl: './calculator.html',
})
export class Calculator {
  num1 = signal('');
  operator = signal('');
  num2 = signal('');
  error = signal('');
  history = signal<Calculation[]>([]);

  calculate() {
    const text1 = this.num1().trim();
    const text2 = this.num2().trim();
    const a = Number(text1);
    const b = Number(text2);
    const op = this.operator().trim();

    // ตรวจสอบข้อมูลก่อนคำนวณ (Number('') ได้ 0 จึงต้องเช็คค่าว่างด้วย)
    if (!text1 || !text2 || !Number.isFinite(a) || !Number.isFinite(b)) {
      this.error.set('กรุณากรอกตัวแปรทั้งสองเป็นตัวเลข');
      return;
    }
    if (!this.isOperator(op)) {
      this.error.set('Operator ต้องเป็น +, -, * หรือ / เท่านั้น');
      return;
    }
    if (op === '/' && b === 0) {
      this.error.set('ไม่สามารถหารด้วย 0 ได้');
      return;
    }

    const item: Calculation = {
      id: this.history().length + 1,
      num1: a,
      operator: op,
      num2: b,
      result: this.compute(a, op, b),
    };

    // สร้าง array ใหม่ (ไม่ใช้ push) เพื่อให้ signal แจ้งการเปลี่ยนแปลง
    this.history.update((list) => [...list, item]);
    this.error.set('');
  }

  private isOperator(value: string): value is Operator {
    return ['+', '-', '*', '/'].includes(value);
  }

  private compute(a: number, op: Operator, b: number): number {
    let result: number;
    switch (op) {
      case '+': result = a + b; break;
      case '-': result = a - b; break;
      case '*': result = a * b; break;
      case '/': result = a / b; break;
    }
    // ตัดเศษทศนิยมเกิน เช่น 0.1 + 0.2 ให้ได้ 0.3
    return Number(result.toPrecision(15));
  }
}
