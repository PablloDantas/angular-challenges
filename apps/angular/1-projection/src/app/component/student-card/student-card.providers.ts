import { inject, Provider } from '@angular/core';
import {
  FakeHttpService,
  randStudent,
} from '../../data-access/fake-http.service';
import { StudentStore } from '../../data-access/student.store';
import { Student } from '../../model/student.model';
import { CARD_CONFIG, ENTITY_STORE } from '../../tokens/entity-card.tokens';

export function provideStudentCard(): Provider[] {
  return [
    // 🏪 Fornece a StudentStore quando alguém injetar ENTITY_STORE
    {
      provide: ENTITY_STORE,
      useExisting: StudentStore,
    },
    // ⚙️ Fornece a configuração do card de estudantes
    {
      provide: CARD_CONFIG,
      useFactory: () => {
        const http = inject(FakeHttpService);
        return {
          imageSrc: 'assets/img/student.webp',
          imageAlt: 'estudante',
          customClass: 'bg-light-green',
          nameExtractor: (student: Student) => student.firstName,
          fetchObservable: http.fetchStudents$,
          randomGenerator: randStudent,
        };
      },
    },
  ];
}
