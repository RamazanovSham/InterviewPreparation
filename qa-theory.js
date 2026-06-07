window.THEORY_BANK = [
  {
    id: "csharp",
    type: "section",
    topic: "C#",
    title: "C#",
    summary: "Язык, CLR, типы, ООП, асинхронность и практические детали платформы.",
    children: [
      {
        id: "csharp-types",
        type: "section",
        topic: "C#",
        title: "Типы и память",
        summary: "Value/reference types, строки, структуры, boxing и размещение данных.",
        children: [
          {
            id: "value-reference-types",
            type: "article",
            topic: "C#",
            title: "Value type и reference type",
            summary: "Как C# хранит значения и ссылки, почему копирование ведет себя по-разному и где это важно на практике.",
            tags: ["CLR", "типы", "память"],
            blocks: [
              {
                type: "p",
                text: "Value type хранит само значение. При присваивании, передаче в метод или возврате из метода обычно копируется само значение."
              },
              {
                type: "p",
                text: "Reference type хранит ссылку на объект, а объект находится в управляемой куче. При присваивании копируется ссылка, поэтому две переменные могут смотреть на один объект."
              },
              {
                type: "image",
                src: "images/value-reference-types.svg",
                alt: "Схема различия value type и reference type",
                caption: "Value type копирует данные, reference type копирует ссылку."
              },
              {
                type: "code",
                code: "var a = new Point { X = 1 };\nvar b = a;\nb.X = 5;\nConsole.WriteLine(a.X); // 1\n\nvar p1 = new Person { Name = \"Ann\" };\nvar p2 = p1;\np2.Name = \"Bob\";\nConsole.WriteLine(p1.Name); // Bob"
              },
              {
                type: "p",
                text: "На собеседовании важно не сводить ответ к словам стек и куча. Value type может лежать внутри объекта или массива, а не только на стеке."
              }
            ]
          }
        ]
      },
      {
        id: "csharp-oop",
        type: "section",
        topic: "C#",
        title: "ООП и проектирование",
        summary: "Интерфейсы, абстрактные классы, наследование, инкапсуляция и полиморфизм.",
        children: [
          {
            id: "interface-vs-abstract-class",
            type: "article",
            topic: "C#",
            title: "Интерфейс и абстрактный класс",
            summary: "Когда нужен контракт роли, а когда общая базовая модель с состоянием и реализацией.",
            tags: ["interface", "abstract", "ООП"],
            blocks: [
              {
                type: "p",
                text: "Интерфейс описывает контракт: что объект умеет делать. Класс может реализовать несколько интерфейсов, поэтому интерфейсы хорошо подходят для ролей и способностей."
              },
              {
                type: "p",
                text: "Абстрактный класс задает общую базу: состояние, конструкторы, protected-логику и частичную реализацию. Наследоваться можно только от одного класса."
              },
              {
                type: "image",
                src: "images/interface-abstract-class.svg",
                alt: "Схема выбора между интерфейсом и абстрактным классом",
                caption: "Интерфейс задает роль, абстрактный класс задает общую базу."
              },
              {
                type: "code",
                code: "public interface IClock\n{\n    DateTime UtcNow { get; }\n}\n\npublic abstract class Entity\n{\n    public Guid Id { get; protected set; } = Guid.NewGuid();\n}"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "databases",
    type: "section",
    topic: "Базы данных",
    title: "Базы данных",
    summary: "SQL, индексы, транзакции, нормализация и проектирование хранения данных.",
    children: [
      {
        id: "db-transactions",
        type: "section",
        topic: "Базы данных",
        title: "Транзакции",
        summary: "ACID, уровни изоляции и конкурентное изменение данных.",
        children: []
      }
    ]
  }
];
