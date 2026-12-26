import { Component, input } from '@angular/core';
import { Calculation } from '../../model/calculation';

// Component ย่อย: แสดงประวัติผลลัพธ์
@Component({
  selector: 'app-calculation-history',
  templateUrl: './calculation-history.html',
})
export class CalculationHistory {
  items = input.required<Calculation[]>();
}
