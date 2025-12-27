import { Injectable, signal } from '@angular/core';
import { EntityStore } from '../interfaces/entity-store.interface';
import { Student } from '../model/student.model';

@Injectable({
  providedIn: 'root',
})
export class StudentStore implements EntityStore<Student> {
  public items = signal<Student[]>([]);

  addAll(students: Student[]) {
    this.items.set(students);
  }

  addOne(student: Student) {
    this.items.set([...this.items(), student]);
  }

  deleteOne(id: number) {
    this.items.set(this.items().filter((s) => s.id !== id));
  }
}
