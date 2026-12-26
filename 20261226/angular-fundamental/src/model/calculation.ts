export interface Calculation {
  readonly id: number;
  num1: number;
  operator: Operator;
  num2: number;
  result: number;
}

export type Operator = '+' | '-' | '*' | '/';
