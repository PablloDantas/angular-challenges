import { NgOptimizedImage } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
} from '@angular/core';
import { CARD_CONFIG, ENTITY_STORE } from '../../tokens/entity-card.tokens';
import { CardComponent } from '../../ui/card/card.component';
import { ListItemComponent } from '../../ui/list-item/list-item.component';

@Component({
  selector: 'app-entity-card',
  standalone: true,
  template: `
    <app-card
      [list]="store.items()"
      [customClass]="config.customClass"
      (addItem)="handleAdd()"
      (deleteItem)="handleDelete($event)">
      <!-- 🖼️ Imagem configurável -->
      <img
        [ngSrc]="config.imageSrc"
        width="200"
        height="200"
        [alt]="config.imageAlt"
        priority />

      <!-- 📝 Template para renderizar cada item -->
      <ng-template #itemTemplate let-item>
        <app-list-item
          [name]="config.nameExtractor(item)"
          [id]="item.id"
          (deleteItem)="handleDelete($event)"></app-list-item>
      </ng-template>
    </app-card>
  `,
  imports: [CardComponent, NgOptimizedImage, ListItemComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EntityCardComponent implements OnInit {
  // 🔑 Injeta a Store via token
  protected readonly store = inject(ENTITY_STORE);

  // 🔑 Injeta a Config via token
  protected readonly config = inject(CARD_CONFIG);

  ngOnInit(): void {
    // 📡 Busca dados usando o observable da config
    this.config.fetchObservable.subscribe((items) => {
      this.store.addAll(items);
    });
  }

  handleAdd(): void {
    // ➕ Adiciona item usando o gerador da config
    this.store.addOne(this.config.randomGenerator());
  }

  handleDelete(id: number): void {
    // 🗑️ Deleta item usando a store
    this.store.deleteOne(id);
  }
}
