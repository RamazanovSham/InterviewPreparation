# База вопросов

Открывать сайт:

- простой вариант: `index.html`;
- надежный вариант через локальный сервер: `start-site.bat`.

## Как добавить вопрос

Все вопросы лежат в `qa-data.js` в массиве `window.QUESTION_BANK`.

Добавляйте новый объект перед закрывающей строкой:

```js
{
  topic: "C#",
  level: "Middle",
  tags: ["async", "performance"],
  q: "Текст вопроса?",
  image: "images/example.png",
  a: [
    "Первый абзац подробного ответа.",
    "Второй абзац с пояснением.",
    "Практический пример или типичная ошибка."
  ],
  code: `public async Task RunAsync(CancellationToken ct)
{
    await service.DoWorkAsync(ct);
}`
}
```

Поля `code`, `image` и `images` необязательные. Если `code` есть, сайт покажет блок кода с подсветкой синтаксиса и кнопкой копирования.

Для одной картинки используйте:

```js
image: "images/schema.png"
```

Для нескольких картинок или подписи используйте:

```js
images: [
  { src: "images/schema.png", alt: "Схема потока данных", caption: "Поток данных" }
]
```

Картинку можно добавить и в ответ:

```js
answerImages: [
  { src: "images/answer-schema.png", alt: "Схема ответа", caption: "Ключевая идея ответа" }
]
```

Тег `Популярное` отображается первым, а вопросы с ним поднимаются выше остальных в списке.

## Как добавить теорию

Материалы теории лежат в `qa-theory.js` в массиве `window.THEORY_BANK`.

```js
{
  id: "csharp-types",
  type: "section",
  topic: "C#",
  title: "Типы и память",
  summary: "Раздел с подтемами.",
  children: [
    {
      id: "value-reference-types",
      type: "article",
      topic: "C#",
      title: "Value type и reference type",
      summary: "Короткое описание материала.",
      tags: ["CLR", "память"],
      blocks: [
        { type: "p", text: "Абзац текста." },
        { type: "image", src: "images/schema.png", alt: "Схема", caption: "Подпись" },
        { type: "code", code: "Console.WriteLine(\"Hello\");" }
      ]
    }
  ]
}
```

Чтобы сослаться на теорию из вопроса, добавьте в вопрос:

```js
theoryIds: ["value-reference-types"]
```

## Доступные темы

- `C#`
- `Базы данных`
- `Архитектура`
- `Паттерны проектирования`

## Доступные уровни

- `Junior`
- `Middle`
- `Senior`
