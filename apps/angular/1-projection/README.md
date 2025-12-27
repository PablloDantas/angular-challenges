# Projection

> author: thomas-laforge

### Run Application

```bash
npx nx serve angular-projection
```

### Documentation and Instruction

Challenge documentation is [here](https://angular-challenges.vercel.app/challenges/angular/1-projection/).

---

## Melhorias Implementadas

### 1. Componente Generico `EntityCardComponent`

**O que foi feito:** Criado um componente unico que renderiza cards para qualquer entidade (Student, Teacher, City).

**Por que:** Elimina duplicacao de codigo. Antes, cada card tinha sua propria logica de fetch, adicao e remocao. Agora essa logica existe em um unico lugar.

### 2. Injection Tokens para Desacoplamento

**O que foi feito:** Criados dois tokens de injecao:

- `ENTITY_STORE` - injeta a store correta (StudentStore, TeacherStore, CityStore)
- `CARD_CONFIG` - injeta configuracoes do card (imagem, classe CSS, funcoes)

**Por que:** Permite que o `EntityCardComponent` funcione com qualquer entidade sem conhecer tipos especificos. Os componentes pai (StudentCardComponent, etc.) apenas fornecem os providers.

### 3. Interfaces para Contratos Claros

**O que foi feito:**

- `EntityStore<T>` - define o contrato das stores (items, addAll, addOne, deleteOne)
- `CardConfig<T>` - define configuracoes do card (imageSrc, customClass, nameExtractor, etc.)

**Por que:** Garante consistencia entre diferentes stores e facilita adicao de novas entidades.

### 4. Funções Provider por Entidade

**O que foi feito:** Cada card tem uma funcao `provide*Card()` (ex: `provideStudentCard()`) que configura os tokens.

**Por que:** Encapsula toda a configuracao especifica da entidade em um unico lugar. Adicionar uma nova entidade e apenas criar um novo provider.

### 5. Content Projection com Templates

**O que foi feito:** O `CardComponent` recebe um `ng-template` para renderizar itens customizados.

**Por que:** Flexibilidade total na renderizacao. O `EntityCardComponent` controla como cada item e exibido via `nameExtractor`.

### 6. Simplificacao dos Componentes de Card

**O que foi feito:** `StudentCardComponent`, `TeacherCardComponent` e `CityCardComponent` agora tem apenas 1 linha de template.

**Por que:** Toda a complexidade foi movida para o `EntityCardComponent` e os providers. Os componentes especificos apenas montam as pecas.

---

### Estrutura Final

```
component/
  entity-card/          # Componente generico reutilizavel
  student-card/
    student-card.component.ts   # Simples, usa EntityCard
    student-card.providers.ts   # Configuracao especifica
  teacher-card/
    teacher-card.component.ts
    teacher-card.providers.ts
  city-card/
    city-card.component.ts
    city-card.providers.ts
interfaces/
  entity-store.interface.ts     # Contrato das stores
  card-config.interface.ts      # Contrato de configuracao
tokens/
  entity-card.tokens.ts         # ENTITY_STORE e CARD_CONFIG
```

### Como Adicionar uma Nova Entidade

1. Criar o model da entidade
2. Criar a store implementando `EntityStore<T>`
3. Criar o provider com `ENTITY_STORE` e `CARD_CONFIG`
4. Criar o componente que usa `EntityCardComponent` com os providers
