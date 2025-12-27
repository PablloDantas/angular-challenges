import { Signal } from '@angular/core';

export interface EntityStore<T> {
  items: Signal<T[]>; // O signal com a lista de itens
  addAll(items: T[]): void; // Método para adicionar vários itens
  addOne(item: T): void; // Método para adicionar um item
  deleteOne(id: number): void; // Método para deletar por ID
}
