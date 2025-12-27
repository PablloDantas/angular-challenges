import { Injectable, signal } from '@angular/core';
import { EntityStore } from '../interfaces/entity-store.interface';
import { Teacher } from '../model/teacher.model';

@Injectable({
  providedIn: 'root',
})
export class TeacherStore implements EntityStore<Teacher> {
  public items = signal<Teacher[]>([]);

  addAll(teachers: Teacher[]) {
    this.items.set(teachers);
  }

  addOne(teacher: Teacher) {
    this.items.set([...this.items(), teacher]);
  }

  deleteOne(id: number) {
    this.items.set(this.items().filter((t) => t.id !== id));
  }
}
