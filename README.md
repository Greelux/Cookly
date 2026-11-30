# Cookly 

Кулінарний помічник для тих, хто хоче знайти нову страву, зберегти рецепт та зібрати продукти для приготування. Фінальний проєкт React Native + Expo.

## Функціональність

- Головна: випадкова страва, категорії, добірка рецептів із куркою.
- Пошук за назвою, інгредієнтом або категорією через сервер TheMealDB.
- Деталі за `id`: фото, кухня, категорія, інгредієнти, покрокові інструкції, посилання на відео.
- Обране: повні рецепти зберігаються локально, текст доступний офлайн; зображення використовують дисковий кеш.
- Покупки: імпорт інгредієнтів одного чи всіх обраних рецептів, ручне додавання, валідація, відмітки, видалення, індикатор прогресу. Однакові назви + міри не дублюються; різні міри не підсумовуються автоматично.
- Світла/темна тема з локальним збереженням, одноразовий онбординг, скелетони, кешування фото.
- Адаптивна сітка 2/3/4 колонки, 4 види анімацій через React Native Animated: поява, натискання, скелетон, видалення.

## API

[TheMealDB — документація](https://www.themealdb.com/api.php). Використано `random.php`, `categories.php`, `search.php?s=`, `filter.php?i=`, `filter.php?c=`, `lookup.php?i=`.

## Запуск

```bash
npm install
npx expo install --check
npx expo start
```
```bash
npx create-expo-app@latest CooklyScaffold --template default@sdk-54 --no-install
```

## Структура

```
app/                 Expo Router: stack, onboarding, tabs, item/[id]
components/ui.tsx    спільні компоненти й анімації
context/AppContext.tsx  глобальний стан + AsyncStorage
hooks/useRemote.ts   loading/error/retry/refresh + скасування запитів
services/api.ts      функції доступу до TheMealDB
utils/domain.ts      типи та чиста бізнес-логіка
tests/               unit-тести
```

## Перевірка

```bash
npm test
npm run typecheck
npx expo-doctor
```

