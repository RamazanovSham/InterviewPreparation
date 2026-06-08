window.QUESTION_BANK = [
  {
    "topic": "C#",
    "level": "Junior",
    "tags": [
      "Популярное",
      "CLR",
      "типы",
      "память"
    ],
    "q": "Чем value type отличается от reference type в C#?",
    "a": [
      "Value type хранит само значение и обычно размещается inline: в стеке, внутри объекта или внутри массива. Reference type хранит ссылку на объект, а сам объект живет в управляемой куче.",
      "Для value type присваивание копирует значение. Для reference type присваивание копирует ссылку, поэтому две переменные могут указывать на один объект.",
      "Примеры value type: int, bool, DateTime, struct, enum. Примеры reference type: class, string, array, delegate."
    ],
    "images": [
      {
        "src": "images/value-reference-types.svg",
        "alt": "Схема различия value type и reference type",
        "caption": "Value type копирует само значение, reference type копирует ссылку на объект в куче."
      }
    ],
    "theoryIds": [
      "value-reference-types"
    ],
    "code": "var a = new Point { X = 1 };\nvar b = a;       // копия структуры\nb.X = 5;\nConsole.WriteLine(a.X); // 1\n\nvar p1 = new Person { Name = \"Ann\" };\nvar p2 = p1;     // копия ссылки\np2.Name = \"Bob\";\nConsole.WriteLine(p1.Name); // Bob"
  },
  {
    "topic": "C#",
    "level": "Junior",
    "tags": [
      "string",
      "immutability"
    ],
    "q": "Почему string в C# immutable и что это дает?",
    "a": [
      "Строка после создания не меняется. Любая операция вроде Replace, Trim или конкатенации создает новую строку.",
      "Это упрощает безопасность, интернирование строк, кеширование хеш-кодов и потокобезопасное чтение.",
      "Минус: частые изменения строк создают много объектов. Для сборки текста в цикле лучше использовать StringBuilder."
    ],
    "code": "var text = \"hello\";\nvar upper = text.ToUpperInvariant();\n\nConsole.WriteLine(text);  // hello\nConsole.WriteLine(upper); // HELLO"
  },
  {
    "topic": "C#",
    "level": "Junior",
    "tags": [
      "class",
      "struct"
    ],
    "q": "Когда использовать struct, а когда class?",
    "a": [
      "struct подходит для маленьких неизменяемых значений без идентичности: координата, Money, период времени.",
      "class подходит для сущностей с идентичностью, сложным жизненным циклом, наследованием или изменяемым состоянием.",
      "Большие mutable struct опасны: они копируются при передаче и могут давать неожиданные баги."
    ],
    "code": "public readonly struct Money\n{\n    public decimal Amount { get; }\n    public string Currency { get; }\n\n    public Money(decimal amount, string currency)\n    {\n        Amount = amount;\n        Currency = currency;\n    }\n}"
  },
  {
    "topic": "C#",
    "level": "Junior",
    "tags": [
      "Популярное",
      "interface",
      "abstract"
    ],
    "q": "Чем interface отличается от abstract class?",
    "a": [
      "Интерфейс описывает контракт. Класс может реализовать несколько интерфейсов.",
      "Абстрактный класс может содержать состояние, конструкторы, protected-логику и общий код. Наследоваться можно только от одного класса.",
      "Интерфейс выбирают для роли или способности объекта. Абстрактный класс выбирают для общей базовой модели и повторного использования реализации."
    ],
    "answerImages": [
      {
        "src": "images/interface-abstract-class.svg",
        "alt": "Схема выбора между интерфейсом и абстрактным классом",
        "caption": "Интерфейс задает контракт роли, абстрактный класс дает общую базовую реализацию."
      }
    ],
    "theoryIds": [
      "interface-vs-abstract-class"
    ],
    "code": "public interface IClock\n{\n    DateTime UtcNow { get; }\n}\n\npublic abstract class Entity\n{\n    public Guid Id { get; protected set; } = Guid.NewGuid();\n}"
  },
  {
    "topic": "C#",
    "level": "Junior",
    "tags": [
      "exception",
      "try-catch"
    ],
    "q": "Как правильно обрабатывать исключения?",
    "a": [
      "Ловите исключение там, где можете добавить смысл: повторить операцию, вернуть корректный ответ, залогировать контекст или преобразовать ошибку в доменную.",
      "Не глотайте исключения пустым catch. Не ловите Exception без необходимости. Не используйте исключения для обычной ветки бизнес-логики.",
      "При повторном выбросе используйте throw, а не throw ex, чтобы сохранить stack trace."
    ],
    "code": "try\n{\n    await service.ProcessAsync(orderId);\n}\ncatch (OrderNotFoundException ex)\n{\n    logger.LogWarning(ex, \"Order {OrderId} was not found\", orderId);\n    return Results.NotFound();\n}"
  },
  {
    "topic": "C#",
    "level": "Junior",
    "tags": [
      "LINQ",
      "deferred execution"
    ],
    "q": "Что такое deferred execution в LINQ?",
    "a": [
      "Многие LINQ-операторы не выполняются сразу. Они строят запрос, который реально исполняется при перечислении: foreach, ToList, Count, First.",
      "Плюс: можно лениво обрабатывать данные. Минус: повторное перечисление может повторно выполнить дорогую операцию или запрос в базу.",
      "Если результат нужен несколько раз, материализуйте его через ToList или ToArray."
    ],
    "code": "var query = users.Where(u => u.IsActive); // еще не выполнено\n\nforeach (var user in query) // выполнение здесь\n{\n    Console.WriteLine(user.Name);\n}"
  },
  {
    "topic": "C#",
    "level": "Junior",
    "tags": [
      "IEnumerable",
      "IQueryable"
    ],
    "q": "Чем IEnumerable отличается от IQueryable?",
    "a": [
      "IEnumerable работает с объектами в памяти и выполняет фильтрацию средствами .NET.",
      "IQueryable хранит expression tree, который провайдер может преобразовать, например, в SQL.",
      "Для EF Core важно применять Where, Select, Skip, Take до материализации, пока запрос остается IQueryable."
    ],
    "code": "IQueryable<User> query = db.Users\n    .Where(u => u.IsActive)\n    .OrderBy(u => u.Name);\n\nvar page = await query.Skip(20).Take(10).ToListAsync();"
  },
  {
    "topic": "C#",
    "level": "Junior",
    "tags": [
      "Популярное",
      "async",
      "await"
    ],
    "q": "Что делают async и await?",
    "a": [
      "async позволяет методу использовать await и возвращать Task, Task<T> или ValueTask.",
      "await не создает поток. Он освобождает текущий поток на время ожидания асинхронной операции и продолжает выполнение после завершения Task.",
      "Главная польза: масштабируемый ввод-вывод без блокировки потоков."
    ],
    "code": "public async Task<UserDto> GetUserAsync(int id)\n{\n    var user = await repository.GetByIdAsync(id);\n    return mapper.Map<UserDto>(user);\n}"
  },
  {
    "topic": "C#",
    "level": "Junior",
    "tags": [
      "Task",
      "Thread"
    ],
    "q": "Чем Task отличается от Thread?",
    "a": [
      "Thread представляет реальный поток ОС.",
      "Task представляет обещание результата работы. Эта работа может выполняться на ThreadPool, завершаться через I/O callback или быть уже завершенной.",
      "Для прикладного кода обычно используют Task и async/await, а прямое управление Thread нужно редко."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "tags": [
      "GC",
      "IDisposable"
    ],
    "q": "Для чего нужен using и IDisposable?",
    "a": [
      "IDisposable освобождает ресурсы, которыми GC не управляет напрямую: файлы, сокеты, соединения, handles.",
      "using гарантирует вызов Dispose даже при исключении.",
      "GC освобождает память, но не обязан быстро закрывать внешние ресурсы."
    ],
    "code": "using var connection = new SqlConnection(connectionString);\nawait connection.OpenAsync();\n\nusing var command = connection.CreateCommand();\ncommand.CommandText = \"select count(*) from Users\";"
  },
  {
    "topic": "C#",
    "level": "Junior",
    "tags": [
      "generics"
    ],
    "q": "Зачем нужны generics?",
    "a": [
      "Generics позволяют писать типобезопасный код без boxing и без приведения object обратно к нужному типу.",
      "Они используются в коллекциях, репозиториях, Result<T>, обработчиках команд и многих API.",
      "Ограничения where позволяют потребовать интерфейс, базовый класс, struct, class или конструктор."
    ],
    "code": "public sealed class Result<T>\n{\n    public bool IsSuccess { get; init; }\n    public T? Value { get; init; }\n    public string? Error { get; init; }\n}"
  },
  {
    "topic": "C#",
    "level": "Junior",
    "tags": [
      "record",
      "class"
    ],
    "q": "Что такое record и когда его использовать?",
    "a": [
      "record удобен для immutable data-моделей, DTO, value object и событий.",
      "Он генерирует value-based equality, Deconstruct, ToString и with-expression.",
      "Для сущностей с изменяемым состоянием и идентичностью чаще подходит class."
    ],
    "code": "public sealed record UserCreated(Guid UserId, string Email);\n\nvar changed = user with { Email = \"new@mail.com\" };"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "boxing",
      "performance"
    ],
    "q": "Что такое boxing и unboxing?",
    "a": [
      "Boxing упаковывает value type в object или интерфейс, создавая объект в куче.",
      "Unboxing извлекает значение обратно. Это требует проверки типа и может выбросить InvalidCastException.",
      "Частый boxing в горячем коде ухудшает производительность и увеличивает нагрузку на GC."
    ],
    "code": "int value = 42;\nobject boxed = value;  // boxing\nint copy = (int)boxed; // unboxing"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "equals",
      "hashcode"
    ],
    "q": "Как правильно переопределять Equals и GetHashCode?",
    "a": [
      "Если два объекта равны по Equals, они обязаны иметь одинаковый hash code.",
      "Поля, участвующие в равенстве, не должны изменяться, пока объект лежит в HashSet или используется ключом Dictionary.",
      "Для простых immutable-моделей record часто снимает эту работу."
    ],
    "code": "public sealed class UserKey\n{\n    public int TenantId { get; init; }\n    public string Email { get; init; } = \"\";\n\n    public override bool Equals(object? obj) =>\n        obj is UserKey other &&\n        TenantId == other.TenantId &&\n        StringComparer.OrdinalIgnoreCase.Equals(Email, other.Email);\n\n    public override int GetHashCode() =>\n        HashCode.Combine(TenantId, StringComparer.OrdinalIgnoreCase.GetHashCode(Email));\n}"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "lock",
      "thread-safety"
    ],
    "q": "Когда нужен lock и какие у него риски?",
    "a": [
      "lock защищает критическую секцию от одновременного доступа несколькими потоками.",
      "Риски: deadlock, долгие блокировки, lock на публичном объекте, смешивание синхронного lock с async-кодом.",
      "Для async используйте SemaphoreSlim.WaitAsync, Channel, immutable state или специализированные concurrent-коллекции."
    ],
    "code": "private readonly object _gate = new();\nprivate int _count;\n\npublic void Increment()\n{\n    lock (_gate)\n    {\n        _count++;\n    }\n}"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "CancellationToken",
      "async"
    ],
    "q": "Зачем передавать CancellationToken?",
    "a": [
      "CancellationToken позволяет отменить долгую операцию: HTTP-запрос, запрос к БД, обработку очереди.",
      "Токен нужно прокидывать вниз по стеку, а не создавать новый в каждом методе.",
      "Отмена не убивает поток. Код должен кооперативно проверять токен или передавать его API, которые умеют отменяться."
    ],
    "code": "public async Task<IReadOnlyList<Order>> GetOrdersAsync(\n    int customerId,\n    CancellationToken cancellationToken)\n{\n    return await db.Orders\n        .Where(o => o.CustomerId == customerId)\n        .ToListAsync(cancellationToken);\n}"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "ConfigureAwait"
    ],
    "q": "Что делает ConfigureAwait(false)?",
    "a": [
      "ConfigureAwait(false) говорит await не пытаться вернуться в исходный SynchronizationContext.",
      "В UI-приложениях возврат в UI-контекст может быть нужен. В библиотечном коде обычно не нужен.",
      "В ASP.NET Core SynchronizationContext обычно отсутствует, поэтому эффект меньше, чем в старом ASP.NET или WPF."
    ],
    "code": "var json = await httpClient\n    .GetStringAsync(url, cancellationToken)\n    .ConfigureAwait(false);"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "Span",
      "Memory"
    ],
    "q": "Что такое Span<T> и зачем он нужен?",
    "a": [
      "Span<T> представляет непрерывный участок памяти без выделения нового массива.",
      "Он может указывать на массив, stackalloc-память или часть строки через ReadOnlySpan<char>.",
      "Span<T> является ref struct, поэтому не может храниться в полях обычных классов и пересекать await/yield."
    ],
    "code": "ReadOnlySpan<char> value = \"2026-04-29\";\nvar year = int.Parse(value[..4]);\nvar month = int.Parse(value.Slice(5, 2));"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "pattern matching"
    ],
    "q": "Какие задачи решает pattern matching?",
    "a": [
      "Pattern matching делает ветвление по типу, форме и свойствам объекта компактнее и безопаснее.",
      "Полезен для обработки union-подобных моделей, команд, результатов и nullable-состояний.",
      "Хороший switch expression часто проще набора if/else и явных cast."
    ],
    "code": "decimal GetDiscount(Customer customer) => customer switch\n{\n    { IsVip: true } => 0.15m,\n    { OrdersCount: > 10 } => 0.10m,\n    { RegisteredAt: var d } when d < DateTime.UtcNow.AddYears(-1) => 0.05m,\n    _ => 0m\n};"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "DI",
      "lifetime"
    ],
    "q": "Чем отличаются Transient, Scoped и Singleton в DI?",
    "a": [
      "Transient создается каждый раз при запросе.",
      "Scoped создается один раз на scope, в ASP.NET Core обычно на HTTP-запрос.",
      "Singleton создается один раз на все приложение. Нельзя напрямую хранить scoped-зависимость внутри singleton."
    ],
    "code": "services.AddTransient<IEmailValidator, EmailValidator>();\nservices.AddScoped<IOrderService, OrderService>();\nservices.AddSingleton<IClock, SystemClock>();"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "collections",
      "Dictionary"
    ],
    "q": "Как работает Dictionary<TKey,TValue> в общих чертах?",
    "a": [
      "Dictionary использует hash code ключа, чтобы быстро найти bucket, а затем сравнивает ключи через Equals.",
      "Средняя сложность поиска, вставки и удаления близка к O(1), если хеши хорошо распределены.",
      "Ключ должен быть стабильным: нельзя менять поля, влияющие на hash code, пока ключ находится в словаре."
    ]
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "yield",
      "iterator"
    ],
    "q": "Как работает yield return?",
    "a": [
      "yield return превращает метод в итератор. Компилятор генерирует state machine, которая лениво возвращает элементы.",
      "Код между yield выполняется при перечислении, а не при вызове метода.",
      "Подходит для потоковой обработки, но важно не держать открытые ресурсы дольше ожидаемого."
    ],
    "code": "public static IEnumerable<int> EvenNumbers(int max)\n{\n    for (var i = 0; i <= max; i += 2)\n    {\n        yield return i;\n    }\n}"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "nullable",
      "NRT"
    ],
    "q": "Что дают nullable reference types?",
    "a": [
      "Nullable reference types помогают компилятору предупреждать о возможном null там, где тип объявлен как не-nullable.",
      "string означает ожидаемо не null, string? означает null допустим.",
      "Это статический анализ, а не runtime-гарантия. На границах системы все равно нужна валидация."
    ],
    "code": "public string NormalizeEmail(string? email)\n{\n    if (string.IsNullOrWhiteSpace(email))\n        throw new ArgumentException(\"Email is required\");\n\n    return email.Trim().ToLowerInvariant();\n}"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "events",
      "delegate"
    ],
    "q": "Чем delegate отличается от event?",
    "a": [
      "Delegate - тип, представляющий ссылку на метод или список методов.",
      "event ограничивает доступ снаружи: подписчики могут добавлять и удалять обработчики, но не могут вызвать событие напрямую или перезаписать список.",
      "event используют для модели publish/subscribe внутри процесса."
    ],
    "code": "public event EventHandler<OrderCreatedEventArgs>? OrderCreated;\n\nprivate void RaiseOrderCreated(Order order)\n{\n    OrderCreated?.Invoke(this, new OrderCreatedEventArgs(order.Id));\n}"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "logging",
      "structured logging"
    ],
    "q": "Почему structured logging лучше строковой конкатенации?",
    "a": [
      "Structured logging сохраняет параметры как отдельные поля события, по которым можно фильтровать и строить метрики.",
      "Шаблон сообщения остается стабильным, а значения передаются отдельно.",
      "Это особенно полезно в распределенных системах и при анализе инцидентов."
    ],
    "code": "logger.LogInformation(\n    \"Order {OrderId} paid by customer {CustomerId}\",\n    order.Id,\n    order.CustomerId);"
  },
  {
    "topic": "C#",
    "level": "Senior",
    "tags": [
      "GC",
      "performance"
    ],
    "q": "Как уменьшить давление на GC в высоконагруженном .NET-сервисе?",
    "a": [
      "Сначала измерьте: dotnet-counters, PerfView, allocation profiling. Оптимизация без профиля часто ошибочна.",
      "Типичные меры: убрать лишние ToList, избегать boxing, переиспользовать буферы через ArrayPool, использовать Span/Memory, кэшировать неизменяемые данные.",
      "Не стоит усложнять код ради микровыгоды вне горячего пути."
    ],
    "code": "var buffer = ArrayPool<byte>.Shared.Rent(8192);\ntry\n{\n    var read = await stream.ReadAsync(buffer.AsMemory(0, buffer.Length), ct);\n    Process(buffer.AsSpan(0, read));\n}\nfinally\n{\n    ArrayPool<byte>.Shared.Return(buffer);\n}"
  },
  {
    "topic": "C#",
    "level": "Senior",
    "tags": [
      "async",
      "deadlock"
    ],
    "q": "Почему .Result или .Wait() могут привести к deadlock?",
    "a": [
      "В средах с SynchronizationContext async-продолжение может пытаться вернуться в исходный поток.",
      "Если этот поток заблокирован на .Result, продолжение не может выполниться, и получается deadlock.",
      "Правило: async all the way. Не блокируйте асинхронный код синхронным ожиданием."
    ],
    "code": "// плохо\nvar user = userService.GetAsync(id).Result;\n\n// хорошо\nvar user = await userService.GetAsync(id);"
  },
  {
    "topic": "C#",
    "level": "Senior",
    "tags": [
      "ThreadPool",
      "starvation"
    ],
    "q": "Что такое ThreadPool starvation?",
    "a": [
      "ThreadPool starvation возникает, когда рабочие потоки заняты блокирующими операциями, а новых потоков не хватает для выполнения продолжений и запросов.",
      "Симптомы: рост latency, запросы висят, CPU может быть не загружен полностью.",
      "Лечение: убрать sync-over-async, не блокировать I/O, ограничить параллелизм CPU-задач, следить за метриками ThreadPool."
    ]
  },
  {
    "topic": "C#",
    "level": "Senior",
    "tags": [
      "ValueTask",
      "performance"
    ],
    "q": "Когда использовать ValueTask вместо Task?",
    "a": [
      "ValueTask полезен, когда результат часто доступен синхронно и нужно снизить количество allocation.",
      "Он сложнее в использовании: ValueTask нельзя свободно await-ить несколько раз, кешировать или комбинировать как обычный Task без понимания последствий.",
      "Для большинства прикладного кода Task проще и достаточно эффективен."
    ],
    "code": "public ValueTask<User?> TryGetCachedAsync(int id)\n{\n    if (_cache.TryGetValue(id, out var user))\n        return ValueTask.FromResult<User?>(user);\n\n    return new ValueTask<User?>(LoadAsync(id));\n}"
  },
  {
    "topic": "C#",
    "level": "Senior",
    "tags": [
      "source generators",
      "reflection"
    ],
    "q": "Зачем нужны source generators?",
    "a": [
      "Source generator генерирует C#-код на этапе компиляции.",
      "Он может заменить часть reflection-heavy логики, ускорить старт приложения и дать ошибки раньше.",
      "Типичные области: сериализация, маппинг, DI-регистрация, strongly typed конфигурация."
    ]
  },
  {
    "topic": "C#",
    "level": "Senior",
    "tags": [
      "API",
      "resilience"
    ],
    "q": "Как проектировать надежный HTTP-клиент в .NET?",
    "a": [
      "Используйте IHttpClientFactory, таймауты, retry только для идемпотентных операций, circuit breaker и observability.",
      "Не создавайте новый HttpClient на каждый запрос. Это может привести к socket exhaustion.",
      "Разделяйте транспортные ошибки, ошибки протокола и доменные ответы внешнего сервиса."
    ],
    "code": "services.AddHttpClient<PaymentsClient>(client =>\n{\n    client.BaseAddress = new Uri(\"https://payments.example\");\n    client.Timeout = TimeSpan.FromSeconds(5);\n});"
  },
  {
    "topic": "C#",
    "level": "Senior",
    "tags": [
      "serialization",
      "System.Text.Json"
    ],
    "q": "Какие проблемы бывают при JSON-сериализации?",
    "a": [
      "Несовпадение naming policy, DateTime kind, nullable-поля, циклические ссылки, enum как строки или числа.",
      "Контракт API должен быть явным: DTO отдельно от доменных сущностей, версионирование, тесты на формат.",
      "Для горячих сценариев стоит измерять allocation и использовать source generation."
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Junior",
    "tags": [
      "Популярное",
      "SQL",
      "JOIN"
    ],
    "q": "Чем INNER JOIN отличается от LEFT JOIN?",
    "a": [
      "INNER JOIN возвращает только строки, для которых есть совпадение в обеих таблицах.",
      "LEFT JOIN возвращает все строки из левой таблицы и найденные строки справа. Если совпадения нет, правые поля будут NULL.",
      "LEFT JOIN полезен, когда нужно найти записи без связанной сущности."
    ],
    "code": "select c.Id, c.Name, o.Id as OrderId\nfrom Customers c\nleft join Orders o on o.CustomerId = c.Id;"
  },
  {
    "topic": "Базы данных",
    "level": "Junior",
    "tags": [
      "SQL",
      "WHERE",
      "HAVING"
    ],
    "q": "Чем WHERE отличается от HAVING?",
    "a": [
      "WHERE фильтрует строки до группировки.",
      "HAVING фильтрует группы после GROUP BY и агрегатов.",
      "Если условие не зависит от агрегата, чаще его стоит оставить в WHERE."
    ],
    "code": "select CustomerId, count(*) as OrdersCount\nfrom Orders\nwhere Status = 'Paid'\ngroup by CustomerId\nhaving count(*) > 3;"
  },
  {
    "topic": "Базы данных",
    "level": "Junior",
    "tags": [
      "index"
    ],
    "q": "Что такое индекс в базе данных?",
    "a": [
      "Индекс - структура данных, ускоряющая поиск, сортировку и соединение по выбранным колонкам.",
      "За ускорение чтения платят местом на диске и замедлением вставок, обновлений и удалений.",
      "Индекс должен соответствовать реальным запросам, а не создаваться на каждую колонку."
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Junior",
    "tags": [
      "primary key",
      "foreign key"
    ],
    "q": "Что такое primary key и foreign key?",
    "a": [
      "Primary key уникально идентифицирует строку таблицы.",
      "Foreign key хранит ссылку на строку другой или той же таблицы и поддерживает ссылочную целостность.",
      "FK помогает базе не допустить заказ с несуществующим CustomerId."
    ],
    "code": "create table Orders (\n    Id bigint primary key,\n    CustomerId bigint not null references Customers(Id),\n    CreatedAt timestamp not null\n);"
  },
  {
    "topic": "Базы данных",
    "level": "Junior",
    "tags": [
      "normalization"
    ],
    "q": "Что такое нормализация?",
    "a": [
      "Нормализация уменьшает дублирование данных и аномалии обновления через разделение данных на связанные таблицы.",
      "Например, данные клиента не стоит копировать в каждую строку заказа.",
      "Иногда ради производительности делают осознанную денормализацию, но это должно быть управляемым решением."
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Junior",
    "tags": [
      "Популярное",
      "transaction",
      "ACID"
    ],
    "q": "Что такое транзакция и ACID?",
    "a": [
      "Транзакция объединяет несколько операций в одну логическую единицу.",
      "Atomicity: все или ничего. Consistency: данные переходят из одного корректного состояния в другое. Isolation: параллельные транзакции не ломают друг друга. Durability: зафиксированные изменения сохраняются.",
      "Транзакции особенно важны при переводах денег, изменении остатков и создании связанных записей."
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Junior",
    "tags": [
      "NULL"
    ],
    "q": "Почему NULL в SQL требует осторожности?",
    "a": [
      "NULL означает неизвестное или отсутствующее значение, а не пустую строку и не ноль.",
      "Сравнение = NULL не работает как ожидается. Нужно использовать IS NULL или IS NOT NULL.",
      "Агрегаты и условия с NULL могут вести себя неожиданно, поэтому nullable-колонки должны быть осознанными."
    ],
    "code": "select *\nfrom Users\nwhere DeletedAt is null;"
  },
  {
    "topic": "Базы данных",
    "level": "Junior",
    "tags": [
      "aggregate",
      "GROUP BY"
    ],
    "q": "Как работают GROUP BY и агрегатные функции?",
    "a": [
      "GROUP BY объединяет строки в группы по выбранным колонкам.",
      "Агрегаты count, sum, avg, min, max считают значение по каждой группе.",
      "В SELECT можно выводить либо колонки из GROUP BY, либо агрегаты."
    ],
    "code": "select ProductId, sum(Quantity) as TotalSold\nfrom OrderItems\ngroup by ProductId\norder by TotalSold desc;"
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "tags": [
      "composite index"
    ],
    "q": "Как выбрать порядок колонок в составном индексе?",
    "a": [
      "Порядок зависит от WHERE, JOIN, ORDER BY и селективности условий.",
      "Для B-tree индекса важен левый префикс: индекс по (TenantId, CreatedAt) хорошо помогает по TenantId и TenantId+CreatedAt, но не так полезен только по CreatedAt.",
      "Часто сначала идут колонки равенства, затем диапазон, затем сортировка, но итог нужно проверять execution plan."
    ],
    "code": "create index ix_orders_tenant_created\non Orders (TenantId, CreatedAt desc);"
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "tags": [
      "execution plan"
    ],
    "q": "Что смотреть в execution plan?",
    "a": [
      "Смотрите типы доступа: index seek/scan, sequential scan, key lookup, join algorithm.",
      "Сравнивайте estimated и actual rows. Большое расхождение часто указывает на устаревшую статистику или плохую кардинальность.",
      "Проверяйте самые дорогие операторы, сортировки, spills, missing indexes и лишние обращения к таблицам."
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "tags": [
      "N+1",
      "ORM"
    ],
    "q": "Что такое проблема N+1 запросов?",
    "a": [
      "N+1 возникает, когда сначала загружается список N сущностей, а затем для каждой отдельно выполняется запрос за связанными данными.",
      "Результат: 1 запрос на список плюс N запросов на детали.",
      "Решения: Include, projection через Select, batch loading, явная загрузка нужных связей."
    ],
    "code": "var orders = await db.Orders\n    .Where(o => o.CustomerId == customerId)\n    .Select(o => new OrderDto\n    {\n        Id = o.Id,\n        ItemsCount = o.Items.Count\n    })\n    .ToListAsync();"
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "tags": [
      "isolation"
    ],
    "q": "Какие бывают уровни изоляции транзакций?",
    "a": [
      "Read Uncommitted допускает грязные чтения. Read Committed защищает от них. Repeatable Read защищает от изменения уже прочитанных строк. Serializable дает наиболее строгую изоляцию.",
      "Snapshot/MVCC-подходи позволяют читать согласованную версию данных без блокировки писателей.",
      "Чем выше изоляция, тем обычно выше риск блокировок и ниже параллелизм."
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "tags": [
      "deadlock"
    ],
    "q": "Почему возникают deadlock в БД и как их снижать?",
    "a": [
      "Deadlock возникает, когда транзакции держат ресурсы и ждут друг друга по кругу.",
      "Снижайте риск: берите ресурсы в одинаковом порядке, держите транзакции короткими, индексируйте условия обновления, не делайте внешние вызовы внутри транзакции.",
      "Приложение должно уметь повторять транзакцию при deadlock, если операция идемпотентна или защищена ключами."
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "tags": [
      "optimistic concurrency"
    ],
    "q": "Что такое optimistic concurrency control?",
    "a": [
      "Оптимистичная конкуренция предполагает, что конфликты редки. При сохранении проверяется версия строки.",
      "Если версия изменилась, значит другой процесс уже обновил запись, и текущую операцию нужно отклонить или смержить.",
      "В SQL Server часто используют rowversion, в других БД - version/integer или updated_at с осторожностью."
    ],
    "code": "update Products\nset Price = @price, Version = Version + 1\nwhere Id = @id and Version = @expectedVersion;"
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "tags": [
      "pagination"
    ],
    "q": "Почему OFFSET-пагинация может быть медленной?",
    "a": [
      "При большом OFFSET база вынуждена пройти и отбросить много строк.",
      "Кроме того, при изменениях данных между запросами возможны пропуски и дубли.",
      "Для бесконечной прокрутки и больших наборов часто лучше keyset pagination по стабильному сортировочному ключу."
    ],
    "code": "select *\nfrom Orders\nwhere (CreatedAt, Id) < (@lastCreatedAt, @lastId)\norder by CreatedAt desc, Id desc\nlimit 50;"
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "tags": [
      "migration"
    ],
    "q": "Как безопасно выкатывать миграции БД?",
    "a": [
      "Миграция должна быть совместима с текущей и новой версией приложения, если деплой не атомарный.",
      "Опасные изменения разбивают на шаги: добавить nullable-колонку, заполнить данные, переключить приложение, сделать not null, удалить старое.",
      "Всегда проверяйте время выполнения, lock impact и план rollback."
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "tags": [
      "SQL injection"
    ],
    "q": "Как защищаться от SQL injection?",
    "a": [
      "Используйте параметризованные запросы или ORM, который параметризует значения.",
      "Не склеивайте SQL со значениями пользователя. Для динамических имен колонок и сортировок используйте whitelist.",
      "Права пользователя БД должны быть минимальными."
    ],
    "code": "command.CommandText = \"select * from Users where Email = @email\";\ncommand.Parameters.AddWithValue(\"@email\", email);"
  },
  {
    "topic": "Базы данных",
    "level": "Senior",
    "tags": [
      "partitioning"
    ],
    "q": "Когда нужна партиционирование таблиц?",
    "a": [
      "Партиционирование полезно для очень больших таблиц, где данные естественно делятся по времени, tenant или другому ключу.",
      "Оно помогает удалять/архивировать диапазоны, ускорять запросы за счет partition pruning и управлять обслуживанием.",
      "Партиционирование не заменяет индексы и может усложнить уникальные ограничения, планы запросов и эксплуатацию."
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Senior",
    "tags": [
      "replication",
      "consistency"
    ],
    "q": "Какие проблемы появляются при чтении из read replica?",
    "a": [
      "Реплика может отставать от primary, поэтому пользователь после записи может не увидеть свои данные.",
      "Нужны правила read-your-writes: читать критичные данные с primary, использовать sticky session или проверять replica lag.",
      "Отчеты и аналитика обычно терпят eventual consistency, а платежи и права доступа - нет."
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Senior",
    "tags": [
      "sharding"
    ],
    "q": "Что такое шардинг и как выбрать shard key?",
    "a": [
      "Шардинг распределяет данные по нескольким узлам, чтобы снять ограничения одного сервера.",
      "Shard key должен равномерно распределять нагрузку и позволять выполнять частые запросы без fan-out по всем шардам.",
      "Плохой ключ приводит к hot shard, сложным транзакциям и дорогим join между шардами."
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Senior",
    "tags": [
      "CQRS",
      "read model"
    ],
    "q": "Зачем отдельная read model в базе данных?",
    "a": [
      "Read model оптимизирована под чтение и может быть денормализована под конкретные экраны или отчеты.",
      "Она снижает сложность запросов к write model и позволяет независимо масштабировать чтение.",
      "Цена: задержка обновления, дополнительная синхронизация и необходимость пересборки модели."
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Senior",
    "tags": [
      "locking",
      "MVCC"
    ],
    "q": "Чем блокировочная модель отличается от MVCC?",
    "a": [
      "В блокировочной модели чтения и записи могут блокировать друг друга в зависимости от изоляции.",
      "MVCC хранит версии строк, позволяя читателям видеть согласованный снимок без блокировки писателей.",
      "MVCC требует очистки старых версий и аккуратной настройки, иначе растут storage и latency."
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Senior",
    "tags": [
      "outbox",
      "transaction"
    ],
    "q": "Как надежно публиковать событие после изменения БД?",
    "a": [
      "Используют outbox pattern: в одной транзакции сохраняют бизнес-данные и запись события в таблицу Outbox.",
      "Отдельный процесс читает outbox и публикует события в брокер, помечая их как отправленные.",
      "Потребители должны быть идемпотентными, потому что доставка обычно at-least-once."
    ],
    "code": "begin transaction;\n\ninsert into Orders(Id, Status) values (@id, 'Created');\ninsert into Outbox(Id, Type, Payload, CreatedAt)\nvalues (@eventId, 'OrderCreated', @payload, now());\n\ncommit;"
  },
  {
    "topic": "Базы данных",
    "level": "Senior",
    "tags": [
      "analytics",
      "OLTP",
      "OLAP"
    ],
    "q": "Чем OLTP отличается от OLAP?",
    "a": [
      "OLTP оптимизирован для коротких транзакций: создать заказ, обновить статус, списать баланс.",
      "OLAP оптимизирован для аналитики по большим объемам: агрегации, сканы, колоночное хранение.",
      "Не стоит тяжелыми отчетами нагружать основную OLTP-базу без реплик, витрин или отдельного аналитического хранилища."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Junior",
    "tags": [
      "SOLID"
    ],
    "q": "Что такое SOLID в практическом смысле?",
    "a": [
      "SOLID - набор принципов, помогающих делать код изменяемым без каскада поломок.",
      "Важно не заучить расшифровку, а понимать смысл: маленькие ответственности, зависимости от абстракций, заменяемость реализаций, узкие интерфейсы.",
      "Переусложнение ради SOLID так же вредно, как и игнорирование принципов."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Junior",
    "tags": [
      "layered architecture"
    ],
    "q": "Что такое слоистая архитектура?",
    "a": [
      "Код делится на слои: presentation/API, application/use cases, domain/business rules, infrastructure/database/external services.",
      "Слой выше вызывает слой ниже через явные контракты.",
      "Цель - отделить бизнес-логику от деталей веба, базы и внешних интеграций."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Junior",
    "tags": [
      "DTO",
      "domain"
    ],
    "q": "Почему DTO не стоит смешивать с доменными сущностями?",
    "a": [
      "DTO описывает контракт передачи данных: API request/response, сообщение очереди, интеграционный формат.",
      "Доменная сущность описывает бизнес-инварианты и поведение.",
      "Смешивание приводит к утечке внутренних полей наружу, хрупким API и сложной валидации."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Junior",
    "tags": [
      "validation"
    ],
    "q": "Где должна жить валидация?",
    "a": [
      "Простая валидация формы запроса живет на границе: required, length, format.",
      "Бизнес-инварианты должны жить в домене или application layer: нельзя оплатить отмененный заказ.",
      "Инварианты нельзя оставлять только в UI, потому что API могут вызвать другие клиенты."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Junior",
    "tags": [
      "dependency inversion"
    ],
    "q": "Что значит зависеть от абстракций?",
    "a": [
      "Высокоуровневая бизнес-логика не должна напрямую зависеть от деталей вроде SMTP, SQL или конкретного HTTP-клиента.",
      "Она зависит от интерфейса, а инфраструктура предоставляет реализацию.",
      "Это упрощает тестирование и замену внешних механизмов."
    ],
    "code": "public interface IEmailSender\n{\n    Task SendAsync(string to, string subject, string body, CancellationToken ct);\n}"
  },
  {
    "topic": "Архитектура",
    "level": "Junior",
    "tags": [
      "REST"
    ],
    "q": "Что отличает хороший REST API?",
    "a": [
      "Ресурсная модель, корректные HTTP-методы, статус-коды, идемпотентность там, где она ожидается.",
      "GET не должен менять состояние. PUT обычно идемпотентен. POST часто создает ресурс или запускает команду.",
      "Ошибки должны быть предсказуемыми и машинно читаемыми."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Middle",
    "tags": [
      "Clean Architecture"
    ],
    "q": "В чем идея Clean Architecture?",
    "a": [
      "Зависимости направлены внутрь: domain не знает про API, базу и фреймворки.",
      "Use cases описывают сценарии приложения. Infrastructure реализует интерфейсы доступа к внешнему миру.",
      "Польза появляется, когда доменная логика ценна и система будет меняться. Для CRUD-мелочей строгая Clean Architecture может быть лишней."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Middle",
    "tags": [
      "DDD"
    ],
    "q": "Что такое aggregate в DDD?",
    "a": [
      "Aggregate - группа объектов, которая изменяется как единое целое и защищает свои инварианты.",
      "Внешний код обращается к aggregate root, а не меняет вложенные сущности напрямую.",
      "Транзакционная граница часто совпадает с одним aggregate."
    ],
    "code": "public sealed class Order\n{\n    private readonly List<OrderItem> _items = new();\n    public IReadOnlyCollection<OrderItem> Items => _items;\n    public OrderStatus Status { get; private set; }\n\n    public void AddItem(Product product, int quantity)\n    {\n        if (Status != OrderStatus.Draft)\n            throw new InvalidOperationException(\"Order is not editable\");\n\n        _items.Add(new OrderItem(product.Id, quantity, product.Price));\n    }\n}"
  },
  {
    "topic": "Архитектура",
    "level": "Middle",
    "tags": [
      "CQRS"
    ],
    "q": "Что такое CQRS и когда он оправдан?",
    "a": [
      "CQRS разделяет модели и пути выполнения команд на запись и запросов на чтение.",
      "Оправдан, когда чтение и запись сильно отличаются по требованиям, нагрузке или модели данных.",
      "Не обязательно означает event sourcing или микросервисы. Можно начать с разделения handlers внутри монолита."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Middle",
    "tags": [
      "event sourcing"
    ],
    "q": "Что такое Event Sourcing?",
    "a": [
      "Состояние хранится как последовательность событий, а текущее состояние восстанавливается применением этих событий.",
      "Плюсы: полный audit trail, возможность пересобрать read models, естественная история изменений.",
      "Минусы: сложность версионирования событий, миграций, идемпотентности и eventual consistency."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Middle",
    "tags": [
      "message broker"
    ],
    "q": "Зачем нужен брокер сообщений?",
    "a": [
      "Брокер развязывает производителей и потребителей по времени и нагрузке.",
      "Он помогает строить асинхронные процессы, retries, fan-out и буферизацию пиков.",
      "Но он добавляет eventual consistency, дубли доставки, порядок сообщений и операционную сложность."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Middle",
    "tags": [
      "idempotency"
    ],
    "q": "Что такое идемпотентность и почему она важна?",
    "a": [
      "Идемпотентная операция при повторном выполнении дает тот же итоговый эффект.",
      "Это важно при retries, сетевых сбоях и at-least-once доставке сообщений.",
      "Практический прием: idempotency key, уникальный constraint, таблица обработанных сообщений."
    ],
    "code": "create unique index ux_payments_idempotency_key\non Payments (IdempotencyKey);"
  },
  {
    "topic": "Архитектура",
    "level": "Middle",
    "tags": [
      "cache"
    ],
    "q": "Какие риски есть у кеширования?",
    "a": [
      "Главные риски: устаревшие данные, stampede, слишком большая память, сложная инвалидация.",
      "Кеш должен иметь TTL, понятный ключ, метрики hit ratio и стратегию обновления.",
      "Не кешируйте то, что нельзя безопасно устаревать, без явного требования бизнеса."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Middle",
    "tags": [
      "observability"
    ],
    "q": "Что входит в observability сервиса?",
    "a": [
      "Логи отвечают, что произошло. Метрики показывают численное состояние системы. Трейсы показывают путь запроса через компоненты.",
      "Минимум для production: request rate, error rate, latency percentiles, saturation, бизнес-метрики.",
      "CorrelationId/TraceId должен проходить через логи, HTTP и сообщения."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Middle",
    "tags": [
      "testing"
    ],
    "q": "Как выбирать между unit, integration и end-to-end тестами?",
    "a": [
      "Unit-тесты быстрые и проверяют локальную логику без внешних зависимостей.",
      "Integration-тесты проверяют связку с БД, брокером, файловой системой или внешним API через тестовый double.",
      "E2E-тесты проверяют полный сценарий, но они дорогие и хрупкие, поэтому их должно быть меньше."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Senior",
    "tags": [
      "microservices"
    ],
    "q": "Когда микросервисы вредят больше, чем помогают?",
    "a": [
      "Если доменные границы неясны, команда маленькая, CI/CD слабый, нет observability и опыта эксплуатации, микросервисы обычно увеличат боль.",
      "Они добавляют сеть, распределенные транзакции, версионирование контрактов, мониторинг и сложные деплои.",
      "Часто разумнее начать с модульного монолита и выделять сервисы по зрелым границам."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Senior",
    "tags": [
      "modular monolith"
    ],
    "q": "Что такое модульный монолит?",
    "a": [
      "Это одно приложение и один деплой, но код разделен на модули с явными границами и запретом прямого доступа к внутренностям соседей.",
      "Он проще в эксплуатации, чем микросервисы, но дисциплина границ все равно обязательна.",
      "Хороший модульный монолит можно позже расколоть на сервисы с меньшим риском."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Senior",
    "tags": [
      "distributed transaction",
      "saga"
    ],
    "q": "Как жить без распределенных транзакций между сервисами?",
    "a": [
      "Обычно используют saga: цепочку локальных транзакций с компенсирующими действиями при ошибке.",
      "Состояние процесса должно быть явным, а команды и события - идемпотентными.",
      "Сложность переносится из БД в прикладную логику, поэтому saga нужна только там, где границы сервисов действительно оправданы."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Senior",
    "tags": [
      "CAP",
      "consistency"
    ],
    "q": "Как практически понимать CAP theorem?",
    "a": [
      "При сетевом разделении распределенная система выбирает между доступностью и строгой согласованностью.",
      "В реальности вопрос звучит так: какие операции могут быть eventually consistent, а какие должны отказать, если нельзя гарантировать корректность.",
      "Деньги, права доступа и лимиты часто требуют консистентности. Лайки, просмотры и рекомендации часто терпят задержку."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Senior",
    "tags": [
      "API versioning"
    ],
    "q": "Как версионировать API без постоянной боли?",
    "a": [
      "Не ломайте контракт без необходимости. Добавление optional-поля обычно совместимо, переименование и удаление - нет.",
      "Поддерживайте несколько версий ограниченное время, документируйте deprecation и собирайте usage-метрики клиентов.",
      "Для внутренних событий особенно важны backward/forward compatibility и schema registry или контрактные тесты."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Senior",
    "tags": [
      "security"
    ],
    "q": "Какие архитектурные меры повышают безопасность API?",
    "a": [
      "Аутентификация, авторизация на уровне use case, минимальные права сервисных аккаунтов, валидация входа, audit log для важных действий.",
      "Секреты не хранятся в репозитории. Они должны идти через secret storage и ротацию.",
      "Ошибки не должны раскрывать внутренние детали, а rate limiting и throttling защищают от злоупотребления."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Senior",
    "tags": [
      "resilience"
    ],
    "q": "Что такое resilience patterns?",
    "a": [
      "Это шаблоны устойчивости: timeout, retry, circuit breaker, bulkhead, fallback, rate limit.",
      "Retry без timeout и лимита может усилить аварию. Circuit breaker временно прекращает вызовы к проблемному сервису.",
      "Для каждого внешнего вызова нужно понимать допустимое время ожидания, стратегию повтора и поведение при отказе."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Senior",
    "tags": [
      "scalability"
    ],
    "q": "Как подходить к масштабированию системы?",
    "a": [
      "Сначала измерить bottleneck: CPU, БД, сеть, lock contention, внешняя зависимость, очередь.",
      "Дешевые шаги: индексы, кеш, убрать N+1, асинхронная обработка, горизонтальное масштабирование stateless-части.",
      "Дорогие шаги вроде шардинга и микросервисов стоит делать после подтверждения, что простые меры исчерпаны."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Senior",
    "tags": [
      "domain boundaries"
    ],
    "q": "Как находить границы сервисов или модулей?",
    "a": [
      "Смотрите на бизнес-возможности, язык предметной области, владельцев данных и частоту совместных изменений.",
      "Плохая граница заставляет сервисы постоянно синхронно вызывать друг друга и делить одну модель данных.",
      "Хорошая граница имеет высокую связность внутри и слабую связанность снаружи."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "tags": [
      "property",
      "field",
      "encapsulation"
    ],
    "q": "Чем поле отличается от свойства и почему обычно используют свойства?",
    "a": [
      "Поле - это непосредственное место хранения данных внутри типа. Свойство - это публичный или внутренний контракт доступа к данным, который выглядит как поле, но может содержать get/set-логику.",
      "Свойства дают контроль: можно запретить изменение извне, добавить валидацию, ленивую инициализацию или вычисление значения. При этом внешний код продолжает читать объект простым синтаксисом user.Name.",
      "Типичная практика: поля делают private, а наружу открывают свойства. Так класс сам контролирует свои инварианты и не позволяет любому коду менять внутреннее состояние как угодно.",
      "Пример: у пользователя можно открыть Email только для чтения снаружи, а изменение проводить через метод ChangeEmail, где проверяется формат и бизнес-правила."
    ],
    "code": "public sealed class User\n{\n    private string _email;\n\n    public string Email => _email;\n\n    public User(string email)\n    {\n        ChangeEmail(email);\n    }\n\n    public void ChangeEmail(string email)\n    {\n        if (string.IsNullOrWhiteSpace(email) || !email.Contains('@'))\n            throw new ArgumentException(\"Invalid email\");\n\n        _email = email.Trim().ToLowerInvariant();\n    }\n}"
  },
  {
    "topic": "C#",
    "level": "Junior",
    "tags": [
      "access modifiers",
      "encapsulation"
    ],
    "q": "Для чего нужны public, private, protected и internal?",
    "a": [
      "Модификаторы доступа ограничивают область видимости типов и членов класса. Это не просто синтаксис, а инструмент проектирования границ.",
      "public доступен всем. private доступен только внутри текущего типа. protected доступен текущему типу и наследникам. internal доступен внутри текущей сборки.",
      "Чем меньше публичная поверхность класса, тем проще его менять. Если сделать все public, любой внешний код сможет начать зависеть от деталей реализации.",
      "Практический совет: начинайте с самого закрытого уровня доступа и открывайте только то, что действительно является контрактом."
    ],
    "code": "public sealed class OrderService\n{\n    private readonly IOrderRepository _orders;\n\n    internal OrderService(IOrderRepository orders)\n    {\n        _orders = orders;\n    }\n\n    public Task<Order> GetAsync(Guid id, CancellationToken ct)\n    {\n        return _orders.GetAsync(id, ct);\n    }\n}"
  },
  {
    "topic": "C#",
    "level": "Junior",
    "tags": [
      "params",
      "optional parameters",
      "overload"
    ],
    "q": "Что лучше: перегрузки методов, optional parameters или params?",
    "a": [
      "Перегрузки хороши, когда есть несколько осмысленных вариантов вызова с разными типами или разным поведением.",
      "Optional parameters удобны для простых настроек со стабильными default-значениями. Но в публичных библиотеках их нужно использовать осторожно: значение по умолчанию может быть зашито в вызывающую сборку при компиляции.",
      "params удобен, когда метод принимает переменное количество однотипных аргументов, например список тегов или ошибок.",
      "Если набор параметров растет, лучше создать options-объект. Так код становится читаемее, и добавление новой опции не ломает сигнатуры."
    ],
    "code": "public sealed record SearchOptions(\n    string Query,\n    int Page = 1,\n    int PageSize = 20,\n    bool IncludeArchived = false);\n\npublic Task<SearchResult> SearchAsync(SearchOptions options, CancellationToken ct)\n{\n    // Query, Page и другие настройки явно сгруппированы.\n    return repository.SearchAsync(options, ct);\n}"
  },
  {
    "topic": "C#",
    "level": "Junior",
    "tags": [
      "extension methods"
    ],
    "q": "Что такое extension methods и когда их не стоит использовать?",
    "a": [
      "Extension method позволяет добавить метод к существующему типу без изменения этого типа. Синтаксически он вызывается как обычный метод объекта.",
      "Они полезны для небольших, чистых helper-операций: преобразование DTO, проверки строк, настройка сервисов, небольшие LINQ-подобные операции.",
      "Не стоит прятать в extension methods сложную бизнес-логику, работу с БД или внешними сервисами. Такой код сложнее находить, мокать и сопровождать.",
      "Хороший extension method обычно не имеет скрытых side effects и явно работает только с переданными аргументами."
    ],
    "code": "public static class StringExtensions\n{\n    public static bool IsMissing(this string? value)\n    {\n        return string.IsNullOrWhiteSpace(value);\n    }\n}\n\nif (request.Email.IsMissing())\n    return Results.BadRequest(\"Email is required\");"
  },
  {
    "topic": "C#",
    "level": "Junior",
    "tags": [
      "DateTime",
      "DateTimeOffset",
      "time"
    ],
    "q": "Почему с DateTime нужно быть осторожным?",
    "a": [
      "DateTime может хранить Kind: Local, Utc или Unspecified. Ошибка в Kind часто приводит к неправильным конвертациям времени, особенно в API и БД.",
      "Для моментов времени в backend-сервисах обычно безопаснее хранить UTC. Для времени с часовым поясом пользователя часто подходит DateTimeOffset, потому что он хранит смещение.",
      "Нельзя хранить локальное время сервера как бизнес-время пользователя. Сервер может переехать, timezone может измениться, а летнее время создает неоднозначные моменты.",
      "Практика: CreatedAt/UpdatedAt хранить в UTC, а отображение переводить в timezone пользователя на границе UI/API."
    ],
    "code": "public sealed class Order\n{\n    public DateTime CreatedAtUtc { get; private set; } = DateTime.UtcNow;\n}\n\nvar localTime = TimeZoneInfo.ConvertTimeFromUtc(\n    order.CreatedAtUtc,\n    userTimeZone);"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "async streams",
      "IAsyncEnumerable"
    ],
    "q": "Что такое IAsyncEnumerable<T> и когда он полезен?",
    "a": [
      "IAsyncEnumerable<T> позволяет асинхронно перечислять поток данных: элементы приходят постепенно, а не загружаются все сразу в память.",
      "Это полезно для чтения больших результатов из БД, файлов, очередей, API с постраничной выдачей или stream-ответов.",
      "Главное отличие от Task<List<T>>: потребитель может начать обработку до того, как весь набор данных получен. Это снижает потребление памяти и latency первого результата.",
      "Важно передавать CancellationToken через WithCancellation, чтобы долгий поток можно было остановить."
    ],
    "code": "public async IAsyncEnumerable<User> GetActiveUsersAsync(\n    [EnumeratorCancellation] CancellationToken ct = default)\n{\n    await foreach (var user in db.Users\n        .Where(u => u.IsActive)\n        .AsAsyncEnumerable()\n        .WithCancellation(ct))\n    {\n        yield return user;\n    }\n}"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "Channel",
      "producer consumer"
    ],
    "q": "Для чего нужен Channel<T>?",
    "a": [
      "Channel<T> - это асинхронная очередь producer/consumer внутри процесса. Один или несколько производителей пишут элементы, один или несколько потребителей читают.",
      "Он полезен, когда HTTP-запрос быстро принимает работу, а обработка должна идти в фоне с ограниченным параллелизмом.",
      "Bounded channel защищает приложение от бесконечного роста памяти: если очередь заполнена, запись будет ждать или отклоняться согласно настройкам.",
      "Типичная ошибка - использовать Channel как надежную очередь для критичных данных. При падении процесса элементы в памяти потеряются. Для надежности нужен брокер или outbox."
    ],
    "code": "var channel = Channel.CreateBounded<Job>(new BoundedChannelOptions(100)\n{\n    FullMode = BoundedChannelFullMode.Wait\n});\n\nawait channel.Writer.WriteAsync(job, cancellationToken);\n\nawait foreach (var item in channel.Reader.ReadAllAsync(cancellationToken))\n{\n    await processor.ProcessAsync(item, cancellationToken);\n}"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "HttpClient",
      "sockets"
    ],
    "q": "Почему нельзя создавать новый HttpClient на каждый запрос?",
    "a": [
      "HttpClient владеет сетевыми ресурсами через handler. Если создавать и уничтожать его на каждый вызов, можно получить socket exhaustion и проблемы с DNS-обновлением.",
      "В ASP.NET Core стандартный подход - IHttpClientFactory. Он управляет временем жизни handler-ов, позволяет настраивать named/typed clients, политики retry и logging.",
      "Один static HttpClient тоже не всегда идеален: без правильной настройки handler lifetime он может слишком долго держать старые DNS-записи.",
      "Практический вариант: typed client, где базовый адрес, timeout и headers задаются централизованно в DI."
    ],
    "code": "services.AddHttpClient<CatalogClient>(client =>\n{\n    client.BaseAddress = new Uri(\"https://catalog.example\");\n    client.Timeout = TimeSpan.FromSeconds(3);\n});\n\npublic sealed class CatalogClient(HttpClient http)\n{\n    public Task<string> GetProductAsync(Guid id, CancellationToken ct) =>\n        http.GetStringAsync($\"/products/{id}\", ct);\n}"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "EF Core",
      "tracking",
      "AsNoTracking"
    ],
    "q": "Что делает AsNoTracking в EF Core?",
    "a": [
      "По умолчанию EF Core отслеживает загруженные сущности, чтобы потом понять, какие изменения нужно сохранить через SaveChanges.",
      "AsNoTracking отключает tracking для запроса. Это ускоряет read-only сценарии и уменьшает потребление памяти.",
      "Если данные нужны только для отображения или ответа API, часто лучше использовать AsNoTracking и projection в DTO.",
      "Не используйте AsNoTracking, если планируете изменить сущность и сохранить ее обычным способом в том же DbContext."
    ],
    "code": "var users = await db.Users\n    .AsNoTracking()\n    .Where(u => u.IsActive)\n    .Select(u => new UserListItem(u.Id, u.Name, u.Email))\n    .ToListAsync(cancellationToken);"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "EF Core",
      "DbContext"
    ],
    "q": "Какой lifetime должен быть у DbContext?",
    "a": [
      "В ASP.NET Core DbContext обычно регистрируют как Scoped: один экземпляр на HTTP-запрос или на явно созданный scope.",
      "DbContext не потокобезопасен. Нельзя параллельно выполнять несколько операций на одном экземпляре.",
      "Держать DbContext как Singleton нельзя: он будет копить tracked-сущности, ловить race condition и работать с устаревшим состоянием.",
      "Для фоновых задач создавайте scope через IServiceScopeFactory или используйте IDbContextFactory."
    ],
    "code": "services.AddDbContext<AppDbContext>(options =>\n    options.UseNpgsql(connectionString));\n\npublic sealed class OrdersHandler(AppDbContext db)\n{\n    public async Task HandleAsync(Guid id, CancellationToken ct)\n    {\n        var order = await db.Orders.FindAsync([id], ct);\n        await db.SaveChangesAsync(ct);\n    }\n}"
  },
  {
    "topic": "C#",
    "level": "Senior",
    "tags": [
      "Task.WhenAll",
      "parallelism",
      "throttling"
    ],
    "q": "Какая опасность у Task.WhenAll на большом количестве задач?",
    "a": [
      "Task.WhenAll сам по себе не ограничивает параллелизм. Если создать 10 000 HTTP-запросов или операций БД одновременно, можно перегрузить свой сервис, внешний сервис или connection pool.",
      "Для I/O-задач нужен controlled concurrency: SemaphoreSlim, Parallel.ForEachAsync с MaxDegreeOfParallelism, очередь или batch processing.",
      "Еще один нюанс: если несколько задач упали, await Task.WhenAll выбросит исключение, но детали всех ошибок нужно смотреть через Exception.InnerExceptions у исходного Task.",
      "Правило: WhenAll хорош для небольшого известного числа независимых операций. Для массовой обработки задавайте лимит."
    ],
    "code": "var options = new ParallelOptions\n{\n    MaxDegreeOfParallelism = 8,\n    CancellationToken = cancellationToken\n};\n\nawait Parallel.ForEachAsync(ids, options, async (id, ct) =>\n{\n    await client.ProcessAsync(id, ct);\n});"
  },
  {
    "topic": "C#",
    "level": "Senior",
    "tags": [
      "immutability",
      "thread-safety"
    ],
    "q": "Как immutability помогает в многопоточном коде?",
    "a": [
      "Immutable-объект после создания не меняется. Если несколько потоков читают такой объект, им не нужны lock-и для защиты его внутреннего состояния.",
      "Это снижает количество race condition и упрощает reasoning: объект можно безопасно передать в очередь, кеш или событие, не боясь, что кто-то изменит его после публикации.",
      "Цена immutability - создание новых объектов при изменении. Для больших графов данных нужно думать о производительности и использовать persistent collections или точечные mutable-участки.",
      "DTO, configuration snapshot, domain events и value objects обычно хорошо подходят для immutable-модели."
    ],
    "code": "public sealed record PriceChanged(\n    Guid ProductId,\n    decimal OldPrice,\n    decimal NewPrice,\n    DateTime OccurredAtUtc);"
  },
  {
    "topic": "Базы данных",
    "level": "Junior",
    "tags": [
      "constraint",
      "data integrity"
    ],
    "q": "Зачем нужны ограничения CHECK, UNIQUE и NOT NULL?",
    "a": [
      "Ограничения в БД защищают целостность данных независимо от того, какой код пишет в таблицу: backend, миграция, скрипт поддержки или интеграция.",
      "NOT NULL запрещает отсутствие значения. UNIQUE запрещает дубли. CHECK задает простое правило для значения строки.",
      "Нельзя полагаться только на валидацию в приложении. Баг, race condition или ручной SQL могут обойти приложение, а constraint в базе останется последней линией защиты.",
      "Пример: email пользователя может быть обязательным и уникальным, а цена товара не должна быть отрицательной."
    ],
    "code": "create table Products (\n    Id bigint primary key,\n    Name text not null,\n    Price numeric(18, 2) not null,\n    constraint ck_products_price_positive check (Price >= 0)\n);\n\ncreate unique index ux_users_email on Users (Email);"
  },
  {
    "topic": "Базы данных",
    "level": "Junior",
    "tags": [
      "select",
      "projection"
    ],
    "q": "Почему не стоит писать SELECT * в production-запросах?",
    "a": [
      "SELECT * возвращает все колонки, даже если приложению нужны две. Это увеличивает сетевой трафик, расход памяти и нагрузку на БД.",
      "При добавлении новой тяжелой колонки старый запрос внезапно начнет читать и ее тоже. Это может сломать производительность без изменения кода запроса.",
      "Явный список колонок делает контракт запроса понятным и помогает оптимизатору использовать covering index.",
      "Исключение: быстрый ручной debug-запрос. В коде приложения лучше указывать нужную projection."
    ],
    "code": "-- хуже\nselect * from Orders where CustomerId = @customerId;\n\n-- лучше\nselect Id, Status, CreatedAt, TotalAmount\nfrom Orders\nwhere CustomerId = @customerId;"
  },
  {
    "topic": "Базы данных",
    "level": "Junior",
    "tags": [
      "varchar",
      "nvarchar",
      "text"
    ],
    "q": "Как выбирать типы строковых колонок?",
    "a": [
      "Тип строки должен соответствовать данным и СУБД. В SQL Server часто выбирают varchar для не-Unicode и nvarchar для Unicode. В PostgreSQL обычно используют text или varchar с реальным ограничением.",
      "Ограничение длины полезно, когда оно является бизнес-правилом: код страны, номер телефона, email, короткое имя.",
      "Не стоит автоматически ставить максимальную длину везде. Это усложняет индексы и может скрывать отсутствие нормальной модели.",
      "Для больших текстов подумайте отдельно: нужны ли полнотекстовый поиск, хранение в объектном хранилище или отдельная таблица."
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "tags": [
      "covering index",
      "include"
    ],
    "q": "Что такое covering index?",
    "a": [
      "Covering index содержит все данные, нужные запросу, поэтому базе не нужно дополнительно читать строки основной таблицы.",
      "Например, если запрос ищет заказы по CustomerId и возвращает Id, CreatedAt, Status, индекс может включать эти колонки.",
      "В SQL Server для этого часто используют INCLUDE. В PostgreSQL тоже есть INCLUDE для B-tree индексов.",
      "Минус: индекс становится больше и дороже в обслуживании при записи. Поэтому covering index делают под важные частые запросы, а не под все подряд."
    ],
    "code": "create index ix_orders_customer_created\non Orders (CustomerId, CreatedAt desc)\ninclude (Status, TotalAmount);"
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "tags": [
      "filtered index",
      "partial index"
    ],
    "q": "Что такое filtered или partial index?",
    "a": [
      "Это индекс не по всей таблице, а только по строкам, которые удовлетворяют условию. В SQL Server часто говорят filtered index, в PostgreSQL - partial index.",
      "Он полезен, когда запросы часто работают с небольшой активной частью данных: незавершенные заказы, не удаленные записи, неопубликованные события outbox.",
      "Такой индекс меньше обычного, быстрее обновляется и может быть намного эффективнее для конкретного WHERE.",
      "Важно, чтобы условие запроса совпадало с условием индекса достаточно явно, иначе оптимизатор может его не использовать."
    ],
    "code": "create index ix_outbox_unpublished\non Outbox (CreatedAt)\nwhere PublishedAt is null;"
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "tags": [
      "connection pool"
    ],
    "q": "Что такое connection pool и как его можно исчерпать?",
    "a": [
      "Connection pool переиспользует физические соединения с БД, чтобы не открывать новое TCP/DB-соединение на каждый запрос.",
      "Пул можно исчерпать, если соединения не закрываются, транзакции держатся слишком долго, запросы зависают или приложение создает слишком много параллельных операций к БД.",
      "В .NET закрытие SqlConnection/NpgsqlConnection обычно возвращает соединение в пул, а не уничтожает его. Поэтому using/await using все равно обязательны.",
      "Симптомы: таймауты получения соединения, рост latency, много активных или idle in transaction сессий на стороне БД."
    ],
    "code": "await using var connection = new NpgsqlConnection(connectionString);\nawait connection.OpenAsync(cancellationToken);\n\n// После Dispose соединение вернется в pool.\nawait using var command = connection.CreateCommand();"
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "tags": [
      "statistics",
      "query optimizer"
    ],
    "q": "Зачем оптимизатору статистика и что бывает, если она устарела?",
    "a": [
      "Оптимизатор выбирает план запроса, оценивая количество строк, селективность условий и стоимость операций. Для этих оценок ему нужна статистика по данным.",
      "Если статистика устарела, база может выбрать плохой план: scan вместо seek, неправильный порядок join, слишком маленький memory grant или дорогую сортировку.",
      "После массовых загрузок, удалений или сильного перекоса данных стоит проверять актуальность статистики и actual execution plan.",
      "Но обновление статистики тоже имеет цену, поэтому его настраивают с учетом размера таблиц и характера нагрузки."
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Senior",
    "tags": [
      "multi tenant",
      "tenant isolation"
    ],
    "q": "Какие есть стратегии хранения multi-tenant данных?",
    "a": [
      "Основные варианты: общая база и tenant_id в таблицах, отдельные схемы, отдельные базы данных или отдельные кластеры для крупных клиентов.",
      "Общая база дешевле и проще в эксплуатации, но требует строгой фильтрации по tenant_id, индексов с tenant_id и защиты от утечек данных между клиентами.",
      "Отдельная база дает лучшую изоляцию, проще backup/restore одного клиента и индивидуальное масштабирование, но дороже миграции и эксплуатация.",
      "Выбор зависит от требований безопасности, размера клиентов, кастомизации, стоимости поддержки и нужного уровня изоляции."
    ],
    "code": "create index ix_orders_tenant_status_created\non Orders (TenantId, Status, CreatedAt desc);"
  },
  {
    "topic": "Базы данных",
    "level": "Senior",
    "tags": [
      "zero downtime",
      "migration"
    ],
    "q": "Как удалить колонку без downtime?",
    "a": [
      "Нельзя просто удалить колонку, если старая версия приложения еще может ее читать или писать. При rolling deployment это приведет к ошибкам.",
      "Безопасная схема: сначала перестать читать колонку, затем перестать писать, потом убедиться по метрикам/логам, что обращений нет, и только после этого удалить.",
      "Для переименования колонки часто делают expand/contract: добавить новую колонку, писать в обе, backfill, читать новую, перестать писать старую, удалить старую.",
      "Критично проверять lock-и и время выполнения ALTER TABLE на конкретной СУБД и размере таблицы."
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Senior",
    "tags": [
      "backup",
      "restore",
      "RPO",
      "RTO"
    ],
    "q": "Почему backup без проверки restore почти бесполезен?",
    "a": [
      "Backup ценен только если из него реально можно восстановиться в нужное время и с допустимой потерей данных.",
      "RPO отвечает на вопрос, сколько данных можно потерять. RTO отвечает, как долго система может быть недоступна при восстановлении.",
      "Нужно регулярно проводить restore-drill: поднять копию из backup, проверить целостность, время восстановления и инструкции.",
      "Типичная ошибка - хранить backup, но никогда не проверять пароль, права доступа, совместимость версий и фактическую скорость восстановления."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "tags": [
      "output",
      "async",
      "await",
      "order"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? async/await и порядок выполнения.",
    "a": [
      "Вывод будет: A, C, B, D.",
      "Метод RunAsync начинает выполняться синхронно до первого await, поэтому сначала печатается A.",
      "После await Task.Delay управление возвращается в Main, печатается C. Когда задержка завершится, продолжение RunAsync напечатает B, затем await в Main завершится и напечатается D."
    ],
    "code": "static async Task Main()\n{\n    var task = RunAsync();\n    Console.WriteLine(\"C\");\n    await task;\n    Console.WriteLine(\"D\");\n}\n\nstatic async Task RunAsync()\n{\n    Console.WriteLine(\"A\");\n    await Task.Delay(10);\n    Console.WriteLine(\"B\");\n}"
  },
  {
    "topic": "C#",
    "level": "Junior",
    "tags": [
      "output",
      "async",
      "completed task"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? await завершенной задачи.",
    "a": [
      "Вывод будет: 1, 2, 3.",
      "Task.CompletedTask уже завершена, поэтому await не приостанавливает метод фактически и продолжение выполняется сразу.",
      "В отличие от Task.Delay, здесь Main не получает шанс напечатать 3 до строки 2."
    ],
    "code": "static async Task Main()\n{\n    var task = RunAsync();\n    Console.WriteLine(\"3\");\n    await task;\n}\n\nstatic async Task RunAsync()\n{\n    Console.WriteLine(\"1\");\n    await Task.CompletedTask;\n    Console.WriteLine(\"2\");\n}"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "output",
      "async",
      "exception"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Исключение в async Task до первого await.",
    "a": [
      "Вывод будет: Before, After call, Caught: boom.",
      "Исключение внутри async Task не выбрасывается наружу при вызове метода как обычное синхронное исключение. Оно попадает в возвращенный Task.",
      "Исключение будет выброшено повторно в точке await task."
    ],
    "code": "static async Task Main()\n{\n    try\n    {\n        var task = FailAsync();\n        Console.WriteLine(\"After call\");\n        await task;\n    }\n    catch (Exception ex)\n    {\n        Console.WriteLine(\"Caught: \" + ex.Message);\n    }\n}\n\nstatic async Task FailAsync()\n{\n    Console.WriteLine(\"Before\");\n    throw new InvalidOperationException(\"boom\");\n    await Task.Delay(1);\n}"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "output",
      "async void",
      "exception"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? async void и try/catch.",
    "a": [
      "Сначала почти наверняка будет выведено: Main end.",
      "Исключение из async void не попадет в try/catch вокруг вызова FireAndForget. Оно будет выброшено в контекст синхронизации или ThreadPool и может завершить процесс.",
      "async void допустим в основном для обработчиков событий; для обычной логики используйте async Task."
    ],
    "code": "static void Main()\n{\n    try\n    {\n        FireAndForget();\n    }\n    catch (Exception ex)\n    {\n        Console.WriteLine(\"Caught: \" + ex.Message);\n    }\n\n    Console.WriteLine(\"Main end\");\n    Thread.Sleep(100);\n}\n\nstatic async void FireAndForget()\n{\n    await Task.Delay(10);\n    throw new InvalidOperationException(\"boom\");\n}"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "output",
      "Task.WhenAll",
      "exception"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Task.WhenAll и несколько исключений.",
    "a": [
      "Будет выведено одно из сообщений исключений, чаще: Caught: first.",
      "await Task.WhenAll повторно выбрасывает одно исключение, но сам Task хранит AggregateException со всеми ошибками.",
      "Порядок выбранного исключения не стоит использовать как бизнес-логику."
    ],
    "code": "static async Task Main()\n{\n    try\n    {\n        await Task.WhenAll(FailAsync(\"first\"), FailAsync(\"second\"));\n    }\n    catch (Exception ex)\n    {\n        Console.WriteLine(\"Caught: \" + ex.Message);\n    }\n}\n\nstatic async Task FailAsync(string message)\n{\n    await Task.Delay(10);\n    throw new InvalidOperationException(message);\n}"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "output",
      "Task.WhenAny"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Task.WhenAny.",
    "a": [
      "Вывод будет: fast.",
      "Task.WhenAny возвращает задачу, которая завершилась первой, но не разворачивает ее результат автоматически.",
      "Поэтому нужен второй await: await completed."
    ],
    "code": "static async Task Main()\n{\n    var completed = await Task.WhenAny(SlowAsync(), FastAsync());\n    Console.WriteLine(await completed);\n}\n\nstatic async Task<string> SlowAsync()\n{\n    await Task.Delay(50);\n    return \"slow\";\n}\n\nstatic async Task<string> FastAsync()\n{\n    await Task.Delay(10);\n    return \"fast\";\n}"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "output",
      "async",
      "sequential"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Последовательный await вместо параллельного запуска.",
    "a": [
      "Вывод будет: A, B.",
      "В этом коде второй метод запускается только после завершения первого, потому что вызов BAsync находится после await AAsync.",
      "Для параллельного запуска нужно сначала создать обе задачи, затем await Task.WhenAll."
    ],
    "code": "static async Task Main()\n{\n    await AAsync();\n    await BAsync();\n}\n\nstatic async Task AAsync()\n{\n    await Task.Delay(20);\n    Console.WriteLine(\"A\");\n}\n\nstatic async Task BAsync()\n{\n    await Task.Delay(10);\n    Console.WriteLine(\"B\");\n}"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "output",
      "async",
      "parallel"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Параллельный запуск Task.",
    "a": [
      "Вывод будет: B, A.",
      "Обе задачи запускаются до await Task.WhenAll. BAsync задерживается на 10 мс, AAsync на 20 мс.",
      "Порядок вывода определяется временем завершения задач, а не порядком аргументов в WhenAll."
    ],
    "code": "static async Task Main()\n{\n    var a = AAsync();\n    var b = BAsync();\n    await Task.WhenAll(a, b);\n}\n\nstatic async Task AAsync()\n{\n    await Task.Delay(20);\n    Console.WriteLine(\"A\");\n}\n\nstatic async Task BAsync()\n{\n    await Task.Delay(10);\n    Console.WriteLine(\"B\");\n}"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "output",
      "cancellation",
      "async"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? CancellationToken и OperationCanceledException.",
    "a": [
      "Вывод будет: Canceled.",
      "CancelAfter отменит токен раньше, чем завершится Task.Delay на 100 мс.",
      "Task.Delay с токеном завершится отменой и await выбросит OperationCanceledException."
    ],
    "code": "static async Task Main()\n{\n    using var cts = new CancellationTokenSource();\n    cts.CancelAfter(10);\n\n    try\n    {\n        await Task.Delay(100, cts.Token);\n        Console.WriteLine(\"Done\");\n    }\n    catch (OperationCanceledException)\n    {\n        Console.WriteLine(\"Canceled\");\n    }\n}"
  },
  {
    "topic": "C#",
    "level": "Senior",
    "tags": [
      "output",
      "ValueTask"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Повторный await ValueTask.",
    "a": [
      "В этом конкретном коде вывод будет: 42 и 42.",
      "ValueTask, созданный из готового результата, можно await-ить повторно.",
      "Но это не общее правило для всех ValueTask: если ValueTask оборачивает IValueTaskSource, повторное ожидание может быть ошибкой. Поэтому ValueTask обычно await-ят один раз."
    ],
    "code": "static async Task Main()\n{\n    var valueTask = GetAsync();\n    Console.WriteLine(await valueTask);\n    Console.WriteLine(await valueTask);\n}\n\nstatic ValueTask<int> GetAsync()\n{\n    return new ValueTask<int>(42);\n}"
  },
  {
    "topic": "C#",
    "level": "Junior",
    "tags": [
      "output",
      "closure",
      "for"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Замыкание переменной цикла for.",
    "a": [
      "Вывод будет: 3, 3, 3.",
      "Лямбды захватывают одну и ту же переменную i, а не ее значение на каждой итерации.",
      "После завершения цикла i равно 3, поэтому все действия печатают 3."
    ],
    "code": "var actions = new List<Action>();\n\nfor (var i = 0; i < 3; i++)\n{\n    actions.Add(() => Console.WriteLine(i));\n}\n\nforeach (var action in actions)\n{\n    action();\n}"
  },
  {
    "topic": "C#",
    "level": "Junior",
    "tags": [
      "output",
      "closure",
      "foreach"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Замыкание переменной foreach.",
    "a": [
      "Вывод будет: 1, 2, 3.",
      "В современных версиях C# переменная foreach создается отдельно для каждой итерации.",
      "Поэтому каждая лямбда захватывает свое значение item."
    ],
    "code": "var actions = new List<Action>();\n\nforeach (var item in new[] { 1, 2, 3 })\n{\n    actions.Add(() => Console.WriteLine(item));\n}\n\nforeach (var action in actions)\n{\n    action();\n}"
  },
  {
    "topic": "C#",
    "level": "Junior",
    "tags": [
      "output",
      "LINQ",
      "deferred execution"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Deferred execution в LINQ.",
    "a": [
      "Вывод будет: 2, 4, 6.",
      "Where не выполняется в момент создания query. Запрос выполняется при foreach.",
      "До перечисления в список добавили 6, поэтому он тоже попал в результат."
    ],
    "code": "var numbers = new List<int> { 1, 2, 3, 4 };\nvar query = numbers.Where(x => x % 2 == 0);\n\nnumbers.Add(6);\n\nforeach (var number in query)\n{\n    Console.WriteLine(number);\n}"
  },
  {
    "topic": "C#",
    "level": "Junior",
    "tags": [
      "output",
      "LINQ",
      "ToList"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Материализация через ToList.",
    "a": [
      "Вывод будет: 2, 4.",
      "ToList сразу выполняет LINQ-запрос и сохраняет результат в отдельный список.",
      "Добавление 6 в исходный список после ToList уже не влияет на result."
    ],
    "code": "var numbers = new List<int> { 1, 2, 3, 4 };\nvar result = numbers.Where(x => x % 2 == 0).ToList();\n\nnumbers.Add(6);\n\nforeach (var number in result)\n{\n    Console.WriteLine(number);\n}"
  },
  {
    "topic": "C#",
    "level": "Junior",
    "tags": [
      "output",
      "string",
      "immutability"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Immutable string.",
    "a": [
      "Вывод будет: hello и HELLO.",
      "ToUpperInvariant не меняет исходную строку, а возвращает новую.",
      "string immutable, поэтому переменная text продолжает ссылаться на старое значение."
    ],
    "code": "var text = \"hello\";\nvar upper = text.ToUpperInvariant();\n\nConsole.WriteLine(text);\nConsole.WriteLine(upper);"
  },
  {
    "topic": "C#",
    "level": "Junior",
    "tags": [
      "output",
      "reference type",
      "value type"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Class и struct при присваивании.",
    "a": [
      "Вывод будет: 1 и 5.",
      "Point - struct, поэтому при присваивании копируется значение. Изменение p2 не меняет p1.",
      "Box - class, поэтому при присваивании копируется ссылка. b1 и b2 указывают на один объект."
    ],
    "code": "var p1 = new Point { X = 1 };\nvar p2 = p1;\np2.X = 5;\nConsole.WriteLine(p1.X);\n\nvar b1 = new Box { X = 1 };\nvar b2 = b1;\nb2.X = 5;\nConsole.WriteLine(b1.X);\n\nstruct Point { public int X; }\nclass Box { public int X; }"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "output",
      "boxing",
      "struct"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Boxing структуры.",
    "a": [
      "Вывод будет: 1.",
      "При присваивании int в object происходит boxing: создается коробочная копия значения 1.",
      "Дальнейшее изменение value на 2 не меняет уже созданный boxed object."
    ],
    "code": "int value = 1;\nobject boxed = value;\nvalue = 2;\n\nConsole.WriteLine(boxed);"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "output",
      "record",
      "equality"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Equality у record.",
    "a": [
      "Вывод будет: True.",
      "record class по умолчанию сравнивает значения компонентов, а не ссылки.",
      "Два разных экземпляра Person с одинаковым Name считаются равными."
    ],
    "code": "var a = new Person(\"Ann\");\nvar b = new Person(\"Ann\");\n\nConsole.WriteLine(a == b);\n\npublic record Person(string Name);"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "output",
      "class",
      "equality"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Equality у обычного class.",
    "a": [
      "Вывод будет: False.",
      "Обычный class без перегрузки == сравнивается по ссылке.",
      "a и b - два разных объекта, хотя их свойства имеют одинаковые значения."
    ],
    "code": "var a = new Person { Name = \"Ann\" };\nvar b = new Person { Name = \"Ann\" };\n\nConsole.WriteLine(a == b);\n\npublic class Person\n{\n    public string Name { get; set; } = \"\";\n}"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "output",
      "try",
      "finally",
      "return"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? return и finally.",
    "a": [
      "Вывод будет: try, finally, 1.",
      "finally выполняется после try даже если в try уже подготовлен return.",
      "Возвращаемое значение 1 уже вычислено, а finally просто выполняет дополнительный код."
    ],
    "code": "Console.WriteLine(GetValue());\n\nstatic int GetValue()\n{\n    try\n    {\n        Console.WriteLine(\"try\");\n        return 1;\n    }\n    finally\n    {\n        Console.WriteLine(\"finally\");\n    }\n}"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "output",
      "exception",
      "throw"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? catch с фильтром when.",
    "a": [
      "Вывод будет: filtered.",
      "Фильтр when выполняется до входа в catch. Если условие true, выбирается этот catch.",
      "Если бы Message был другим, первый catch был бы пропущен и сработал бы общий catch."
    ],
    "code": "try\n{\n    throw new InvalidOperationException(\"boom\");\n}\ncatch (InvalidOperationException ex) when (ex.Message == \"boom\")\n{\n    Console.WriteLine(\"filtered\");\n}\ncatch (InvalidOperationException)\n{\n    Console.WriteLine(\"general\");\n}"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "output",
      "static constructor"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Static constructor.",
    "a": [
      "Вывод будет: static ctor, Hello, Hello.",
      "Статический конструктор типа выполняется один раз перед первым обращением к типу.",
      "Повторный вызов метода не запускает static constructor заново."
    ],
    "code": "Demo.Hello();\nDemo.Hello();\n\nclass Demo\n{\n    static Demo()\n    {\n        Console.WriteLine(\"static ctor\");\n    }\n\n    public static void Hello()\n    {\n        Console.WriteLine(\"Hello\");\n    }\n}"
  },
  {
    "topic": "C#",
    "level": "Senior",
    "tags": [
      "output",
      "async enumerable",
      "yield"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? IAsyncEnumerable и ленивое выполнение.",
    "a": [
      "Вывод будет: before, start, 1, after first, 2, end.",
      "Метод RangeAsync не начинает выполняться при создании sequence. Он стартует при await foreach.",
      "Каждый yield return отдает элемент потребителю и продолжает метод при следующем MoveNextAsync."
    ],
    "code": "static async Task Main()\n{\n    var sequence = RangeAsync();\n    Console.WriteLine(\"before\");\n\n    await foreach (var item in sequence)\n    {\n        Console.WriteLine(item);\n    }\n}\n\nstatic async IAsyncEnumerable<int> RangeAsync()\n{\n    Console.WriteLine(\"start\");\n    yield return 1;\n    Console.WriteLine(\"after first\");\n    await Task.Delay(10);\n    yield return 2;\n    Console.WriteLine(\"end\");\n}"
  },
  {
    "topic": "C#",
    "level": "Senior",
    "tags": [
      "output",
      "SynchronizationContext",
      "deadlock"
    ],
    "type": "Что выведет код",
    "q": "Что произойдет с кодом? .Result внутри async-цепочки.",
    "a": [
      "В консольном приложении чаще всего будет выведено 42.",
      "В старом UI/ASP.NET контексте такой паттерн может привести к deadlock: поток блокируется на .Result, а continuation после await пытается вернуться в тот же занятый контекст.",
      "Правильное правило: не блокировать async-код через .Result/.Wait, а делать async all the way."
    ],
    "code": "static void Main()\n{\n    Console.WriteLine(GetAsync().Result);\n}\n\nstatic async Task<int> GetAsync()\n{\n    await Task.Delay(10);\n    return 42;\n}"
  },
  {
    "topic": "C#",
    "level": "Senior",
    "tags": [
      "output",
      "ConfigureAwait"
    ],
    "type": "Что выведет код",
    "q": "Что изменит ConfigureAwait(false) в этом коде?",
    "a": [
      "В обычном консольном приложении видимый вывод, скорее всего, не изменится: A, B.",
      "ConfigureAwait(false) говорит await не захватывать текущий SynchronizationContext для продолжения.",
      "Это важно в библиотечном коде и старых UI/ASP.NET сценариях, но не является способом сделать код параллельным."
    ],
    "code": "static async Task Main()\n{\n    await RunAsync();\n}\n\nstatic async Task RunAsync()\n{\n    Console.WriteLine(\"A\");\n    await Task.Delay(10).ConfigureAwait(false);\n    Console.WriteLine(\"B\");\n}"
  },
  {
    "topic": "C#",
    "level": "Senior",
    "tags": [
      "output",
      "Task.Run",
      "closure"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Task.Run и захват переменной цикла.",
    "a": [
      "Вывод недетерминирован, но часто можно увидеть повторяющиеся значения и даже 5.",
      "Все лямбды захватывают одну переменную i из цикла for, а задачи выполняются позже и параллельно.",
      "Чтобы получить стабильные 0..4, нужно скопировать i в локальную переменную внутри цикла."
    ],
    "code": "var tasks = new List<Task>();\n\nfor (var i = 0; i < 5; i++)\n{\n    tasks.Add(Task.Run(() => Console.WriteLine(i)));\n}\n\nawait Task.WhenAll(tasks);"
  },
  {
    "topic": "C#",
    "level": "Senior",
    "tags": [
      "output",
      "Task",
      "cold hot"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Task уже запущен или нет?",
    "a": [
      "Вывод будет: work, after create, after await.",
      "Task.Run сразу планирует работу в ThreadPool. Это hot task: она начинает выполняться до await.",
      "await только ожидает завершения уже запущенной задачи."
    ],
    "code": "static async Task Main()\n{\n    var task = Task.Run(() => Console.WriteLine(\"work\"));\n    Console.WriteLine(\"after create\");\n    await task;\n    Console.WriteLine(\"after await\");\n}"
  },
  {
    "topic": "C#",
    "level": "Senior",
    "tags": [
      "output",
      "async",
      "lock"
    ],
    "type": "Что выведет код",
    "q": "Скомпилируется ли код? await внутри lock.",
    "a": [
      "Код не скомпилируется.",
      "В C# нельзя использовать await внутри lock, потому что lock должен быть освобожден синхронно в том же потоке выполнения.",
      "Для асинхронной взаимной блокировки обычно используют SemaphoreSlim.WaitAsync."
    ],
    "code": "private static readonly object Gate = new();\n\nstatic async Task RunAsync()\n{\n    lock (Gate)\n    {\n        await Task.Delay(10);\n    }\n}"
  },
  {
    "topic": "C#",
    "level": "Junior",
    "tags": [
      "output",
      "async",
      "await"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? async метод без await до конца.",
    "a": [
      "Вывод будет: Start, End, After call, After await.",
      "Метод WithoutRealAsync выполняется синхронно, потому что внутри нет await, который реально приостанавливает выполнение.",
      "Компилятор выдаст warning, но код скомпилируется."
    ],
    "code": "static async Task Main()\n{\n    var task = WithoutRealAsync();\n    Console.WriteLine(\"After call\");\n    await task;\n    Console.WriteLine(\"After await\");\n}\n\nstatic async Task WithoutRealAsync()\n{\n    Console.WriteLine(\"Start\");\n    Console.WriteLine(\"End\");\n}"
  },
  {
    "topic": "C#",
    "level": "Junior",
    "tags": [
      "output",
      "async",
      "return"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Возврат значения из async Task<int>.",
    "a": [
      "Вывод будет: Before, After call, 10.",
      "До первого await async-метод выполняется синхронно и печатает Before.",
      "После Task.Delay метод продолжит выполнение и вернет 10, которое будет напечатано после await task."
    ],
    "code": "static async Task Main()\n{\n    var task = GetNumberAsync();\n    Console.WriteLine(\"After call\");\n    Console.WriteLine(await task);\n}\n\nstatic async Task<int> GetNumberAsync()\n{\n    Console.WriteLine(\"Before\");\n    await Task.Delay(10);\n    return 10;\n}"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "output",
      "Task.FromResult",
      "async"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Task.FromResult.",
    "a": [
      "Вывод будет: A, B, 5.",
      "Task.FromResult возвращает уже завершенную задачу.",
      "await такой задачи продолжает выполнение сразу, без асинхронной задержки."
    ],
    "code": "static async Task Main()\n{\n    Console.WriteLine(\"A\");\n    var value = await GetAsync();\n    Console.WriteLine(\"B\");\n    Console.WriteLine(value);\n}\n\nstatic Task<int> GetAsync()\n{\n    return Task.FromResult(5);\n}"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "output",
      "Task.Yield",
      "async"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Task.Yield.",
    "a": [
      "Типичный вывод: 1, 3, 2.",
      "Task.Yield принудительно отдает управление и планирует продолжение позже.",
      "Поэтому Main успевает вывести 3 до продолжения RunAsync."
    ],
    "code": "static async Task Main()\n{\n    var task = RunAsync();\n    Console.WriteLine(\"3\");\n    await task;\n}\n\nstatic async Task RunAsync()\n{\n    Console.WriteLine(\"1\");\n    await Task.Yield();\n    Console.WriteLine(\"2\");\n}"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "output",
      "Task.Delay",
      "wait"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Wait блокирует поток.",
    "a": [
      "Вывод будет: Before, After.",
      "Task.Delay(10).Wait() синхронно блокирует текущий поток до завершения задачи.",
      "В консольном приложении это обычно просто задержка, но в UI/старом ASP.NET блокировки async-кода могут приводить к deadlock."
    ],
    "code": "Console.WriteLine(\"Before\");\nTask.Delay(10).Wait();\nConsole.WriteLine(\"After\");"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "output",
      "exception",
      "Task.Wait"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Исключение при Task.Wait.",
    "a": [
      "Вывод будет: AggregateException.",
      "Wait() заворачивает исключение задачи в AggregateException.",
      "await той же задачи выбросил бы исходный InvalidOperationException."
    ],
    "code": "try\n{\n    Task.Run(() => throw new InvalidOperationException()).Wait();\n}\ncatch (Exception ex)\n{\n    Console.WriteLine(ex.GetType().Name);\n}"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "output",
      "exception",
      "await"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Исключение при await Task.",
    "a": [
      "Вывод будет: InvalidOperationException.",
      "await разворачивает исключение задачи и выбрасывает исходное исключение.",
      "Это одно из отличий await от Wait/Result."
    ],
    "code": "try\n{\n    await Task.Run(() => throw new InvalidOperationException());\n}\ncatch (Exception ex)\n{\n    Console.WriteLine(ex.GetType().Name);\n}"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "output",
      "WhenAll",
      "result order"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Порядок результатов Task.WhenAll.",
    "a": [
      "Вывод будет: slow, fast.",
      "Результаты Task.WhenAll возвращаются в порядке задач, переданных в массив, а не в порядке завершения.",
      "FastAsync завершится раньше, но его результат будет вторым."
    ],
    "code": "var results = await Task.WhenAll(SlowAsync(), FastAsync());\nConsole.WriteLine(string.Join(\", \", results));\n\nstatic async Task<string> SlowAsync()\n{\n    await Task.Delay(30);\n    return \"slow\";\n}\n\nstatic async Task<string> FastAsync()\n{\n    await Task.Delay(10);\n    return \"fast\";\n}"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "output",
      "WhenAny",
      "exception"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Task.WhenAny с упавшей задачей.",
    "a": [
      "Вывод будет: RanToCompletion, Faulted.",
      "Task.WhenAny успешно завершается, когда завершилась любая задача, даже если эта задача упала.",
      "Исключение появится только при await completed."
    ],
    "code": "var completed = await Task.WhenAny(FailAsync());\nConsole.WriteLine(completed.Status);\n\ntry\n{\n    await completed;\n}\ncatch\n{\n    Console.WriteLine(completed.Status);\n}\n\nstatic async Task FailAsync()\n{\n    await Task.Delay(10);\n    throw new Exception(\"boom\");\n}"
  },
  {
    "topic": "C#",
    "level": "Senior",
    "tags": [
      "output",
      "fire and forget",
      "unobserved"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Fire-and-forget Task с исключением.",
    "a": [
      "Будет выведено: End.",
      "Исключение внутри Task.Run не попадет в try/catch, потому что задачу не await-ят.",
      "Ошибка останется в Task и может стать unobserved exception позже. Fire-and-forget нужно логировать явно."
    ],
    "code": "try\n{\n    _ = Task.Run(() => throw new InvalidOperationException(\"boom\"));\n}\ncatch\n{\n    Console.WriteLine(\"Caught\");\n}\n\nConsole.WriteLine(\"End\");\nawait Task.Delay(50);"
  },
  {
    "topic": "C#",
    "level": "Senior",
    "tags": [
      "output",
      "SemaphoreSlim",
      "async"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? SemaphoreSlim ограничивает параллелизм.",
    "a": [
      "Вывод будет парами Start/End, но одновременно внутри критической секции будет только одна задача.",
      "Точный порядок задач может отличаться, но для каждой задачи Start будет перед ее End.",
      "SemaphoreSlim.WaitAsync подходит для async-ограничения параллелизма."
    ],
    "code": "var gate = new SemaphoreSlim(1, 1);\n\nasync Task WorkAsync(int id)\n{\n    await gate.WaitAsync();\n    try\n    {\n        Console.WriteLine($\"Start {id}\");\n        await Task.Delay(10);\n        Console.WriteLine($\"End {id}\");\n    }\n    finally\n    {\n        gate.Release();\n    }\n}\n\nawait Task.WhenAll(WorkAsync(1), WorkAsync(2));"
  },
  {
    "topic": "C#",
    "level": "Junior",
    "tags": [
      "output",
      "null coalescing"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Оператор ??",
    "a": [
      "Вывод будет: fallback.",
      "Оператор ?? возвращает левый операнд, если он не null, иначе правый.",
      "Так как name равен null, используется строка fallback."
    ],
    "code": "string? name = null;\nConsole.WriteLine(name ?? \"fallback\");"
  },
  {
    "topic": "C#",
    "level": "Junior",
    "tags": [
      "output",
      "null conditional"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Null-conditional operator.",
    "a": [
      "Вывод будет пустой строкой или ничего видимого перед переводом строки.",
      "user?.Name не обращается к Name, если user равен null, и результатом выражения становится null.",
      "Console.WriteLine(string?) для null печатает только перевод строки."
    ],
    "code": "User? user = null;\nConsole.WriteLine(user?.Name);\n\nclass User\n{\n    public string Name { get; set; } = \"Ann\";\n}"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "output",
      "nullable",
      "GetValueOrDefault"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Nullable<T>.GetValueOrDefault.",
    "a": [
      "Вывод будет: 0 и 10.",
      "Для nullable int без значения GetValueOrDefault возвращает default(int), то есть 0.",
      "Перегрузка GetValueOrDefault(10) возвращает указанный fallback."
    ],
    "code": "int? value = null;\nConsole.WriteLine(value.GetValueOrDefault());\nConsole.WriteLine(value.GetValueOrDefault(10));"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "output",
      "overload resolution"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Перегрузки string и object.",
    "a": [
      "Вывод будет: string.",
      "null literal может быть преобразован и к string, и к object, но string является более специфичным типом.",
      "Поэтому компилятор выбирает перегрузку Print(string?)."
    ],
    "code": "Print(null);\n\nstatic void Print(object? value) => Console.WriteLine(\"object\");\nstatic void Print(string? value) => Console.WriteLine(\"string\");"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "output",
      "overload resolution",
      "params"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Перегрузка с params.",
    "a": [
      "Вывод будет: single.",
      "Точная перегрузка с одним int предпочтительнее, чем params int[].",
      "params используется, когда нет более подходящей обычной перегрузки."
    ],
    "code": "Print(1);\n\nstatic void Print(int value) => Console.WriteLine(\"single\");\nstatic void Print(params int[] values) => Console.WriteLine(\"params\");"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "output",
      "is",
      "pattern matching"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Pattern matching с null.",
    "a": [
      "Вывод будет: no.",
      "Паттерн `value is string text` не срабатывает для null.",
      "Переменная text создается только если value не null и является string."
    ],
    "code": "object? value = null;\n\nif (value is string text)\n    Console.WriteLine(text);\nelse\n    Console.WriteLine(\"no\");"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "output",
      "as",
      "cast"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Оператор as.",
    "a": [
      "Вывод будет: null.",
      "Оператор as возвращает null, если приведение невозможно, вместо InvalidCastException.",
      "Так как value содержит int, привести его к string нельзя."
    ],
    "code": "object value = 123;\nvar text = value as string;\nConsole.WriteLine(text == null ? \"null\" : text);"
  },
  {
    "topic": "C#",
    "level": "Junior",
    "tags": [
      "output",
      "array",
      "reference"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Массив как reference type.",
    "a": [
      "Вывод будет: 10.",
      "Массивы в C# являются reference type.",
      "b и a указывают на один массив, поэтому изменение b[0] видно через a[0]."
    ],
    "code": "var a = new[] { 1, 2, 3 };\nvar b = a;\nb[0] = 10;\nConsole.WriteLine(a[0]);"
  },
  {
    "topic": "C#",
    "level": "Junior",
    "tags": [
      "output",
      "List",
      "reference"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? List и ссылка на объект.",
    "a": [
      "Вывод будет: Bob.",
      "List хранит ссылки на объекты Person.",
      "Переменная person и элемент list[0] указывают на один объект."
    ],
    "code": "var person = new Person { Name = \"Ann\" };\nvar list = new List<Person> { person };\nperson.Name = \"Bob\";\nConsole.WriteLine(list[0].Name);\n\nclass Person\n{\n    public string Name { get; set; } = \"\";\n}"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "output",
      "iterator",
      "yield"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? yield и ленивое выполнение.",
    "a": [
      "Вывод будет: before, start, 1.",
      "Итератор с yield не выполняется при вызове GetNumbers. Он начинает выполняться при MoveNext, например в First().",
      "После первого yield return метод приостанавливается, поэтому after first не печатается."
    ],
    "code": "var numbers = GetNumbers();\nConsole.WriteLine(\"before\");\nConsole.WriteLine(numbers.First());\n\nstatic IEnumerable<int> GetNumbers()\n{\n    Console.WriteLine(\"start\");\n    yield return 1;\n    Console.WriteLine(\"after first\");\n    yield return 2;\n}"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "output",
      "LINQ",
      "multiple enumeration"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Повторное перечисление LINQ.",
    "a": [
      "Вывод будет: filter 1, filter 2, filter 3, 2, filter 1, filter 2, filter 3, 2.",
      "LINQ-запрос ленивый и выполняется при каждом перечислении заново.",
      "Count() и foreach перечисляют query отдельно."
    ],
    "code": "var numbers = new[] { 1, 2, 3 };\nvar query = numbers.Where(x =>\n{\n    Console.WriteLine($\"filter {x}\");\n    return x % 2 == 0;\n});\n\nConsole.WriteLine(query.Count());\nforeach (var x in query)\n{\n    Console.WriteLine(x);\n}"
  },
  {
    "topic": "C#",
    "level": "Middle",
    "tags": [
      "output",
      "dictionary",
      "key"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Dictionary и изменение ключа.",
    "a": [
      "Результат будет False для ContainsKey(key) после изменения Id.",
      "Dictionary кладет ключ в bucket по hash code на момент вставки.",
      "Если объект-ключ mutable и его hash/equality изменились, словарь больше не может корректно найти этот ключ."
    ],
    "code": "var key = new Key { Id = 1 };\nvar dict = new Dictionary<Key, string>();\ndict[key] = \"value\";\n\nkey.Id = 2;\nConsole.WriteLine(dict.ContainsKey(key));\n\nclass Key\n{\n    public int Id { get; set; }\n    public override bool Equals(object? obj) => obj is Key other && other.Id == Id;\n    public override int GetHashCode() => Id;\n}"
  },
  {
    "topic": "C#",
    "level": "Senior",
    "tags": [
      "output",
      "race condition",
      "async"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Race condition с общим счетчиком.",
    "a": [
      "Вывод недетерминирован: число может быть меньше 1000.",
      "Операция counter++ не атомарна: это чтение, увеличение и запись.",
      "При параллельном выполнении несколько задач могут потерять обновления друг друга. Нужны lock, Interlocked.Increment или другой способ синхронизации."
    ],
    "code": "var counter = 0;\nvar tasks = Enumerable.Range(0, 1000)\n    .Select(_ => Task.Run(() => counter++));\n\nawait Task.WhenAll(tasks);\nConsole.WriteLine(counter);"
  },
  {
    "topic": "C#",
    "level": "Senior",
    "tags": [
      "output",
      "Interlocked",
      "thread safety"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? Interlocked.Increment.",
    "a": [
      "Вывод будет: 1000.",
      "Interlocked.Increment выполняет атомарное увеличение счетчика.",
      "Поэтому обновления не теряются даже при параллельном выполнении задач."
    ],
    "code": "var counter = 0;\nvar tasks = Enumerable.Range(0, 1000)\n    .Select(_ => Task.Run(() => Interlocked.Increment(ref counter)));\n\nawait Task.WhenAll(tasks);\nConsole.WriteLine(counter);"
  },
  {
    "topic": "C#",
    "level": "Senior",
    "tags": [
      "output",
      "TaskCompletionSource"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? TaskCompletionSource.",
    "a": [
      "Вывод будет: before, after set, 123.",
      "До SetResult задача не завершена. После SetResult await task получает результат.",
      "Так как SetResult вызывается до await, ожидание завершается сразу."
    ],
    "code": "var tcs = new TaskCompletionSource<int>();\nConsole.WriteLine(\"before\");\ntcs.SetResult(123);\nConsole.WriteLine(\"after set\");\nConsole.WriteLine(await tcs.Task);"
  },
  {
    "topic": "C#",
    "level": "Senior",
    "tags": [
      "output",
      "TaskCompletionSource",
      "exception"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? TaskCompletionSource.SetException.",
    "a": [
      "Вывод будет: boom.",
      "SetException переводит TaskCompletionSource.Task в состояние Faulted.",
      "await этой задачи выбрасывает переданное исключение."
    ],
    "code": "var tcs = new TaskCompletionSource<int>();\ntcs.SetException(new InvalidOperationException(\"boom\"));\n\ntry\n{\n    await tcs.Task;\n}\ncatch (Exception ex)\n{\n    Console.WriteLine(ex.Message);\n}"
  },
  {
    "topic": "C#",
    "level": "Senior",
    "tags": [
      "output",
      "ConfigureAwait",
      "thread"
    ],
    "type": "Что выведет код",
    "q": "Что выведет код? ManagedThreadId до и после await.",
    "a": [
      "Точные номера потоков недетерминированы.",
      "До await и после await поток может быть тем же или другим, особенно в консольном приложении без SynchronizationContext.",
      "Нельзя строить логику на предположении, что после await продолжение выполнится на том же ThreadPool-потоке."
    ],
    "code": "Console.WriteLine(Environment.CurrentManagedThreadId);\nawait Task.Delay(10).ConfigureAwait(false);\nConsole.WriteLine(Environment.CurrentManagedThreadId);"
  },
  {
    "topic": "Базы данных",
    "level": "Junior",
    "tags": [
      "SQL practice",
      "SELECT",
      "WHERE",
      "ORDER BY"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть таблица Orders(Id, CustomerId, Status, TotalAmount, CreatedAt). Напишите запрос, который вернет 10 последних оплаченных заказов клиента @customerId.",
    "a": [
      "Нужно отфильтровать заказы по клиенту и статусу, затем отсортировать по дате создания от новых к старым и ограничить результат.",
      "В PostgreSQL/MySQL используют LIMIT. В SQL Server вместо LIMIT обычно пишут TOP или OFFSET FETCH.",
      "В production лучше явно перечислять нужные колонки, а не использовать SELECT *."
    ],
    "code": "select Id, CustomerId, Status, TotalAmount, CreatedAt\nfrom Orders\nwhere CustomerId = @customerId\n  and Status = 'Paid'\norder by CreatedAt desc\nlimit 10;"
  },
  {
    "topic": "Базы данных",
    "level": "Junior",
    "tags": [
      "SQL practice",
      "JOIN"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть Customers(Id, Name) и Orders(Id, CustomerId, CreatedAt). Напишите запрос, который вернет клиентов и дату их последнего заказа.",
    "a": [
      "Нужно соединить клиентов с заказами и агрегировать заказы по клиенту.",
      "LEFT JOIN сохраняет клиентов без заказов. Для таких клиентов LastOrderAt будет NULL.",
      "Все неагрегированные колонки из SELECT должны быть в GROUP BY."
    ],
    "code": "select\n    c.Id,\n    c.Name,\n    max(o.CreatedAt) as LastOrderAt\nfrom Customers c\nleft join Orders o on o.CustomerId = c.Id\ngroup by c.Id, c.Name\norder by LastOrderAt desc;"
  },
  {
    "topic": "Базы данных",
    "level": "Junior",
    "tags": [
      "SQL practice",
      "GROUP BY",
      "HAVING"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть Orders(Id, CustomerId, TotalAmount, CreatedAt). Найдите клиентов, у которых за последний месяц больше 5 заказов и сумма заказов больше 10000.",
    "a": [
      "Условия по отдельным строкам, например период, ставятся в WHERE.",
      "Условия по агрегатам count и sum ставятся в HAVING, потому что они считаются после группировки.",
      "Граница месяца зависит от СУБД. В примере используется PostgreSQL-синтаксис."
    ],
    "code": "select\n    CustomerId,\n    count(*) as OrdersCount,\n    sum(TotalAmount) as TotalAmount\nfrom Orders\nwhere CreatedAt >= current_date - interval '1 month'\ngroup by CustomerId\nhaving count(*) > 5\n   and sum(TotalAmount) > 10000\norder by TotalAmount desc;"
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "tags": [
      "SQL practice",
      "anti join",
      "NOT EXISTS"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть Customers(Id, Name) и Orders(Id, CustomerId, CreatedAt). Напишите запрос, который найдет клиентов без заказов.",
    "a": [
      "Для такой задачи хорошо подходит NOT EXISTS: он явно выражает отсутствие связанной строки.",
      "Альтернатива - LEFT JOIN с проверкой o.Id IS NULL.",
      "NOT EXISTS обычно безопаснее, чем NOT IN, если во вложенном запросе могут появиться NULL."
    ],
    "code": "select c.Id, c.Name\nfrom Customers c\nwhere not exists (\n    select 1\n    from Orders o\n    where o.CustomerId = c.Id\n);"
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "tags": [
      "SQL practice",
      "window function",
      "ROW_NUMBER"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть Orders(Id, CustomerId, TotalAmount, CreatedAt). Напишите запрос, который вернет самый дорогой заказ каждого клиента.",
    "a": [
      "Удобный способ - оконная функция row_number с partition by CustomerId.",
      "Сортируем заказы внутри каждого клиента по сумме убыванию, а затем берем строку с rn = 1.",
      "Если нужно вернуть все заказы с одинаковой максимальной суммой, вместо row_number можно использовать rank."
    ],
    "code": "with ranked_orders as (\n    select\n        Id,\n        CustomerId,\n        TotalAmount,\n        CreatedAt,\n        row_number() over (\n            partition by CustomerId\n            order by TotalAmount desc, CreatedAt desc\n        ) as rn\n    from Orders\n)\nselect Id, CustomerId, TotalAmount, CreatedAt\nfrom ranked_orders\nwhere rn = 1;"
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "tags": [
      "SQL practice",
      "window function",
      "running total"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть Payments(Id, CustomerId, Amount, PaidAt). Напишите запрос, который посчитает накопительную сумму платежей клиента по датам.",
    "a": [
      "Накопительная сумма считается оконной функцией sum over.",
      "PARTITION BY отделяет расчеты разных клиентов друг от друга.",
      "ORDER BY внутри окна задает порядок накопления."
    ],
    "code": "select\n    Id,\n    CustomerId,\n    Amount,\n    PaidAt,\n    sum(Amount) over (\n        partition by CustomerId\n        order by PaidAt, Id\n        rows between unbounded preceding and current row\n    ) as RunningTotal\nfrom Payments\norder by CustomerId, PaidAt, Id;"
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "tags": [
      "SQL practice",
      "CTE",
      "aggregation"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть OrderItems(OrderId, ProductId, Quantity, Price). Напишите запрос, который вернет топ-5 товаров по выручке.",
    "a": [
      "Выручка по позиции считается как Quantity * Price.",
      "Затем строки группируются по ProductId и сортируются по суммарной выручке.",
      "CTE здесь не обязателен, но делает расчет читаемее."
    ],
    "code": "with product_revenue as (\n    select\n        ProductId,\n        sum(Quantity * Price) as Revenue,\n        sum(Quantity) as SoldQuantity\n    from OrderItems\n    group by ProductId\n)\nselect ProductId, Revenue, SoldQuantity\nfrom product_revenue\norder by Revenue desc\nlimit 5;"
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "tags": [
      "SQL practice",
      "UPDATE",
      "JOIN"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть Products(Id, Price) и ProductDiscounts(ProductId, Percent). Напишите запрос, который уменьшит цену товаров с активной скидкой.",
    "a": [
      "Нужно обновить Products на основании связанной таблицы скидок.",
      "В примере используется PostgreSQL-синтаксис UPDATE ... FROM.",
      "Для денежных значений важно контролировать округление и типы numeric/decimal."
    ],
    "code": "update Products p\nset Price = round(p.Price * (1 - d.Percent / 100.0), 2)\nfrom ProductDiscounts d\nwhere d.ProductId = p.Id\n  and d.Percent > 0;"
  },
  {
    "topic": "Базы данных",
    "level": "Senior",
    "tags": [
      "SQL practice",
      "deduplication",
      "ROW_NUMBER"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть Users(Id, Email, CreatedAt). Нужно удалить дубликаты email, оставив самую раннюю учетную запись.",
    "a": [
      "Сначала ранжируем строки внутри каждого Email по CreatedAt и Id.",
      "Строку с rn = 1 оставляем, остальные удаляем.",
      "Перед таким DELETE в реальной базе обязательно делают backup, проверочный SELECT и уникальный индекс после очистки."
    ],
    "code": "with duplicates as (\n    select\n        Id,\n        row_number() over (\n            partition by lower(Email)\n            order by CreatedAt, Id\n        ) as rn\n    from Users\n)\ndelete from Users\nwhere Id in (\n    select Id\n    from duplicates\n    where rn > 1\n);"
  },
  {
    "topic": "Базы данных",
    "level": "Senior",
    "tags": [
      "SQL practice",
      "recursive CTE",
      "hierarchy"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть Categories(Id, ParentId, Name). Напишите запрос, который вернет все дочерние категории для категории @rootId.",
    "a": [
      "Для дерева категорий подходит рекурсивный CTE.",
      "Первая часть выбирает корневую категорию, рекурсивная часть присоединяет детей к уже найденным узлам.",
      "В production стоит подумать о защите от циклов, глубине рекурсии и индексе по ParentId."
    ],
    "code": "with recursive category_tree as (\n    select Id, ParentId, Name, 0 as Depth\n    from Categories\n    where Id = @rootId\n\n    union all\n\n    select c.Id, c.ParentId, c.Name, ct.Depth + 1\n    from Categories c\n    join category_tree ct on c.ParentId = ct.Id\n)\nselect Id, ParentId, Name, Depth\nfrom category_tree\norder by Depth, Name;"
  },
  {
    "topic": "Базы данных",
    "level": "Senior",
    "tags": [
      "SQL practice",
      "gaps and islands",
      "LAG"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть UserSessions(UserId, StartedAt, FinishedAt). Найдите сессии, которые пересекаются с предыдущей сессией того же пользователя.",
    "a": [
      "Нужно сравнить начало текущей сессии с окончанием предыдущей сессии пользователя.",
      "Оконная функция lag возвращает значение из предыдущей строки в заданном порядке.",
      "Если StartedAt меньше предыдущего FinishedAt, значит интервалы пересекаются."
    ],
    "code": "with sessions_with_previous as (\n    select\n        UserId,\n        StartedAt,\n        FinishedAt,\n        lag(FinishedAt) over (\n            partition by UserId\n            order by StartedAt, FinishedAt\n        ) as PreviousFinishedAt\n    from UserSessions\n)\nselect UserId, StartedAt, FinishedAt, PreviousFinishedAt\nfrom sessions_with_previous\nwhere PreviousFinishedAt is not null\n  and StartedAt < PreviousFinishedAt;"
  },
  {
    "topic": "Базы данных",
    "level": "Senior",
    "tags": [
      "SQL practice",
      "relational division",
      "NOT EXISTS"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть Users(Id), RequiredCourses(Id) и UserCourses(UserId, CourseId). Напишите запрос, который найдет пользователей, прошедших все обязательные курсы.",
    "a": [
      "Это задача relational division: нужно проверить, что для пользователя не существует обязательного курса, которого у него нет.",
      "Двойной NOT EXISTS хорошо выражает условие 'все обязательные курсы пройдены'.",
      "Если RequiredCourses пустая, запрос вернет всех пользователей, что логически соответствует условию."
    ],
    "code": "select u.Id\nfrom Users u\nwhere not exists (\n    select 1\n    from RequiredCourses rc\n    where not exists (\n        select 1\n        from UserCourses uc\n        where uc.UserId = u.Id\n          and uc.CourseId = rc.Id\n    )\n);"
  },
  {
    "topic": "Базы данных",
    "level": "Junior",
    "tags": [
      "SQL practice",
      "CASE",
      "aggregation"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть Orders(Id, Status, TotalAmount, CreatedAt). Посчитайте количество и сумму заказов по статусам Paid, Cancelled и Other.",
    "a": [
      "Для группировки нескольких значений в одну категорию удобно использовать CASE.",
      "Сначала нормализуем статус в вычисляемую категорию, потом группируем по ней.",
      "Такой запрос часто используют для дашбордов и отчетов."
    ],
    "code": "select\n    case\n        when Status = 'Paid' then 'Paid'\n        when Status = 'Cancelled' then 'Cancelled'\n        else 'Other'\n    end as StatusGroup,\n    count(*) as OrdersCount,\n    sum(TotalAmount) as TotalAmount\nfrom Orders\ngroup by\n    case\n        when Status = 'Paid' then 'Paid'\n        when Status = 'Cancelled' then 'Cancelled'\n        else 'Other'\n    end\norder by OrdersCount desc;"
  },
  {
    "topic": "Базы данных",
    "level": "Junior",
    "tags": [
      "SQL practice",
      "DISTINCT",
      "JOIN"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть Customers(Id, Name), Orders(Id, CustomerId) и OrderItems(OrderId, ProductId). Найдите клиентов, которые покупали товар @productId.",
    "a": [
      "Нужно пройти связь от клиента к заказам и позициям заказа.",
      "DISTINCT нужен, чтобы один клиент не повторялся несколько раз из-за нескольких заказов или позиций.",
      "Для производительности важны индексы по Orders.CustomerId, OrderItems.OrderId и OrderItems.ProductId."
    ],
    "code": "select distinct c.Id, c.Name\nfrom Customers c\njoin Orders o on o.CustomerId = c.Id\njoin OrderItems oi on oi.OrderId = o.Id\nwhere oi.ProductId = @productId\norder by c.Name;"
  },
  {
    "topic": "Базы данных",
    "level": "Junior",
    "tags": [
      "SQL practice",
      "NULL",
      "COALESCE"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть Products(Id, Name, Price, DiscountPrice). Верните итоговую цену товара: DiscountPrice, если она задана, иначе Price.",
    "a": [
      "COALESCE возвращает первое не-NULL значение.",
      "Такой запрос полезен, когда в таблице есть переопределение значения, но нужно иметь fallback.",
      "Если DiscountPrice может быть 0, COALESCE корректно вернет 0, потому что 0 не является NULL."
    ],
    "code": "select\n    Id,\n    Name,\n    coalesce(DiscountPrice, Price) as FinalPrice\nfrom Products\norder by Name;"
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "tags": [
      "SQL practice",
      "conditional aggregation",
      "pivot"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть Orders(Id, CustomerId, Status). Выведите по каждому клиенту количество оплаченных и отмененных заказов отдельными колонками.",
    "a": [
      "Условная агрегация через SUM(CASE ...) часто заменяет простой pivot.",
      "Каждая колонка считает только строки нужного статуса.",
      "В PostgreSQL можно также использовать count(*) filter (where ...)."
    ],
    "code": "select\n    CustomerId,\n    sum(case when Status = 'Paid' then 1 else 0 end) as PaidOrders,\n    sum(case when Status = 'Cancelled' then 1 else 0 end) as CancelledOrders\nfrom Orders\ngroup by CustomerId\norder by CustomerId;"
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "tags": [
      "SQL practice",
      "subquery",
      "average"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть Products(Id, Name, Price, CategoryId). Найдите товары, цена которых выше средней цены в их категории.",
    "a": [
      "Можно посчитать среднюю цену категории оконной функцией или коррелированным подзапросом.",
      "Оконная функция удобна, потому что сохраняет строки товаров и добавляет к ним среднее значение категории.",
      "После расчета остается отфильтровать товары, где Price больше CategoryAvgPrice."
    ],
    "code": "with products_with_avg as (\n    select\n        Id,\n        Name,\n        Price,\n        CategoryId,\n        avg(Price) over (partition by CategoryId) as CategoryAvgPrice\n    from Products\n)\nselect Id, Name, Price, CategoryId, CategoryAvgPrice\nfrom products_with_avg\nwhere Price > CategoryAvgPrice\norder by CategoryId, Price desc;"
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "tags": [
      "SQL practice",
      "date",
      "GROUP BY"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть Orders(Id, TotalAmount, CreatedAt). Посчитайте дневную выручку за последние 30 дней.",
    "a": [
      "Нужно привести дату заказа к дню и сгруппировать по этому значению.",
      "В PostgreSQL для этого удобно использовать date_trunc.",
      "Если нужны дни без заказов, понадобится календарная таблица или generate_series."
    ],
    "code": "select\n    date_trunc('day', CreatedAt)::date as OrderDate,\n    count(*) as OrdersCount,\n    sum(TotalAmount) as Revenue\nfrom Orders\nwhere CreatedAt >= current_date - interval '30 days'\ngroup by date_trunc('day', CreatedAt)::date\norder by OrderDate;"
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "tags": [
      "SQL practice",
      "keyset pagination",
      "pagination"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть Orders(Id, CreatedAt, Status). Напишите keyset-пагинацию для следующей страницы после пары (@lastCreatedAt, @lastId).",
    "a": [
      "Keyset-пагинация не пропускает N строк как OFFSET, а продолжает чтение после последнего увиденного ключа.",
      "Для стабильного порядка нужен уникальный tie-breaker, например Id.",
      "Под такой запрос хорошо подходит индекс по (CreatedAt desc, Id desc)."
    ],
    "code": "select Id, CreatedAt, Status\nfrom Orders\nwhere (CreatedAt, Id) < (@lastCreatedAt, @lastId)\norder by CreatedAt desc, Id desc\nlimit 50;"
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "tags": [
      "SQL practice",
      "INSERT",
      "UPSERT"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть ProductStock(ProductId, Quantity). Напишите PostgreSQL-запрос, который добавит остаток товара или увеличит существующий.",
    "a": [
      "Для PostgreSQL используется INSERT ... ON CONFLICT.",
      "Конфликт должен опираться на уникальный ключ или primary key по ProductId.",
      "EXCLUDED содержит значения, которые пытались вставить."
    ],
    "code": "insert into ProductStock (ProductId, Quantity)\nvalues (@productId, @quantity)\non conflict (ProductId)\ndo update set\n    Quantity = ProductStock.Quantity + excluded.Quantity;"
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "tags": [
      "SQL practice",
      "DELETE",
      "retention"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть AuditLog(Id, CreatedAt, EventType). Удалите логи старше 90 дней, кроме событий Security.",
    "a": [
      "Условие удаления должно учитывать и возраст записи, и исключение по типу события.",
      "В реальной системе такие удаления часто делают батчами, чтобы не держать долгие блокировки.",
      "Перед DELETE полезно выполнить SELECT count(*) с тем же WHERE."
    ],
    "code": "delete from AuditLog\nwhere CreatedAt < current_timestamp - interval '90 days'\n  and EventType <> 'Security';"
  },
  {
    "topic": "Базы данных",
    "level": "Senior",
    "tags": [
      "SQL practice",
      "LAG",
      "analytics"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть DailyMetrics(MetricDate, Revenue). Посчитайте изменение выручки относительно предыдущего дня.",
    "a": [
      "LAG позволяет получить значение из предыдущей строки.",
      "Разница считается как текущая выручка минус предыдущая.",
      "Для процента изменения нужно защититься от деления на ноль через NULLIF."
    ],
    "code": "select\n    MetricDate,\n    Revenue,\n    lag(Revenue) over (order by MetricDate) as PreviousRevenue,\n    Revenue - lag(Revenue) over (order by MetricDate) as RevenueDelta,\n    round(\n        100.0 * (Revenue - lag(Revenue) over (order by MetricDate))\n        / nullif(lag(Revenue) over (order by MetricDate), 0),\n        2\n    ) as RevenueDeltaPercent\nfrom DailyMetrics\norder by MetricDate;"
  },
  {
    "topic": "Базы данных",
    "level": "Senior",
    "tags": [
      "SQL practice",
      "gaps",
      "generate_series"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть Orders(Id, CreatedAt). Найдите даты за последние 30 дней, в которые не было заказов.",
    "a": [
      "Нужно построить календарный ряд дат и сделать anti-join с агрегированными заказами.",
      "В PostgreSQL календарь удобно строить через generate_series.",
      "Такой подход полезен для отчетов, где нужно видеть нулевые дни."
    ],
    "code": "with calendar as (\n    select generate_series(\n        current_date - interval '29 days',\n        current_date,\n        interval '1 day'\n    )::date as OrderDate\n),\norder_days as (\n    select distinct CreatedAt::date as OrderDate\n    from Orders\n    where CreatedAt >= current_date - interval '29 days'\n)\nselect c.OrderDate\nfrom calendar c\nleft join order_days od on od.OrderDate = c.OrderDate\nwhere od.OrderDate is null\norder by c.OrderDate;"
  },
  {
    "topic": "Базы данных",
    "level": "Senior",
    "tags": [
      "SQL practice",
      "top n per group",
      "DENSE_RANK"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть Sales(RegionId, SellerId, Amount). Выведите топ-3 продавцов по сумме продаж в каждом регионе.",
    "a": [
      "Сначала агрегируем продажи по региону и продавцу.",
      "Затем ранжируем продавцов внутри региона оконной функцией dense_rank.",
      "dense_rank вернет всех продавцов, разделивших одно место; row_number вернул бы строго три строки на регион."
    ],
    "code": "with seller_sales as (\n    select\n        RegionId,\n        SellerId,\n        sum(Amount) as TotalAmount\n    from Sales\n    group by RegionId, SellerId\n),\nranked as (\n    select\n        RegionId,\n        SellerId,\n        TotalAmount,\n        dense_rank() over (\n            partition by RegionId\n            order by TotalAmount desc\n        ) as SalesRank\n    from seller_sales\n)\nselect RegionId, SellerId, TotalAmount, SalesRank\nfrom ranked\nwhere SalesRank <= 3\norder by RegionId, SalesRank, SellerId;"
  },
  {
    "topic": "Базы данных",
    "level": "Senior",
    "tags": [
      "SQL practice",
      "isolation",
      "locking"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть Jobs(Id, Status, CreatedAt). Напишите PostgreSQL-запрос, которым воркер забирает одну новую задачу без конфликта с другими воркерами.",
    "a": [
      "Для конкурентных воркеров полезен SELECT ... FOR UPDATE SKIP LOCKED.",
      "Один воркер блокирует выбранную строку, другие пропускают уже заблокированные строки.",
      "UPDATE ... RETURNING сразу меняет статус и возвращает забранную задачу."
    ],
    "code": "with next_job as (\n    select Id\n    from Jobs\n    where Status = 'New'\n    order by CreatedAt, Id\n    for update skip locked\n    limit 1\n)\nupdate Jobs j\nset Status = 'Processing'\nfrom next_job\nwhere j.Id = next_job.Id\nreturning j.Id, j.Status, j.CreatedAt;"
  },
  {
    "topic": "Базы данных",
    "level": "Senior",
    "tags": [
      "SQL practice",
      "index design"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: для запроса по Orders(TenantId, Status, CreatedAt) предложите индекс: фильтр TenantId и Status, сортировка CreatedAt desc, лимит 50.",
    "a": [
      "Индекс должен начинаться с колонок равенства из WHERE, затем идти по колонке сортировки.",
      "Так база сможет быстро найти нужный tenant/status и прочитать первые 50 строк уже в нужном порядке.",
      "Если запрос возвращает дополнительные колонки, их можно добавить в INCLUDE, но индекс станет больше."
    ],
    "code": "create index ix_orders_tenant_status_created\non Orders (TenantId, Status, CreatedAt desc);\n\nselect Id, TenantId, Status, CreatedAt, TotalAmount\nfrom Orders\nwhere TenantId = @tenantId\n  and Status = @status\norder by CreatedAt desc\nlimit 50;"
  },
  {
    "topic": "Базы данных",
    "level": "Junior",
    "tags": [
      "SQL practice",
      "LIKE",
      "search"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть Users(Id, Email, FullName, IsActive). Найдите активных пользователей, у которых email заканчивается на @company.com.",
    "a": [
      "Нужно отфильтровать активных пользователей и применить LIKE по окончанию строки.",
      "Для поиска по суффиксу обычный B-tree индекс часто не помогает, потому что шаблон начинается с wildcard.",
      "Если поиск по домену частый, лучше хранить домен email отдельной колонкой и индексировать ее."
    ],
    "code": "select Id, Email, FullName\nfrom Users\nwhere IsActive = true\n  and lower(Email) like '%@company.com'\norder by FullName;"
  },
  {
    "topic": "Базы данных",
    "level": "Junior",
    "tags": [
      "SQL practice",
      "BETWEEN",
      "date range"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть Orders(Id, CreatedAt, TotalAmount). Верните заказы за день @date без ошибок на времени суток.",
    "a": [
      "Для datetime лучше использовать полуоткрытый интервал: от начала дня включительно до следующего дня не включительно.",
      "BETWEEN часто ошибочно захватывает только полночь или требует 23:59:59.999, что зависит от точности типа.",
      "Такое условие хорошо работает с индексом по CreatedAt."
    ],
    "code": "select Id, CreatedAt, TotalAmount\nfrom Orders\nwhere CreatedAt >= @date\n  and CreatedAt < @date + interval '1 day'\norder by CreatedAt;"
  },
  {
    "topic": "Базы данных",
    "level": "Junior",
    "tags": [
      "SQL practice",
      "COUNT",
      "LEFT JOIN"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть Categories(Id, Name) и Products(Id, CategoryId). Выведите категории и количество товаров в каждой, включая пустые категории.",
    "a": [
      "LEFT JOIN нужен, чтобы категории без товаров тоже попали в результат.",
      "COUNT(p.Id) считает только найденные товары, а COUNT(*) для пустой категории дал бы 1 из-за строки категории.",
      "Группировать нужно по колонкам категории из SELECT."
    ],
    "code": "select\n    c.Id,\n    c.Name,\n    count(p.Id) as ProductsCount\nfrom Categories c\nleft join Products p on p.CategoryId = c.Id\ngroup by c.Id, c.Name\norder by c.Name;"
  },
  {
    "topic": "Базы данных",
    "level": "Junior",
    "tags": [
      "SQL practice",
      "IN",
      "subquery"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть Employees(Id, DepartmentId, Salary). Найдите сотрудников из отделов @departmentIds с зарплатой выше @minSalary.",
    "a": [
      "Используйте IN, если параметр передается как список значений или массив, поддержанный драйвером.",
      "Фильтры по DepartmentId и Salary должны быть в WHERE.",
      "Для частого запроса может подойти составной индекс по DepartmentId и Salary."
    ],
    "code": "select Id, DepartmentId, Salary\nfrom Employees\nwhere DepartmentId in (@departmentIds)\n  and Salary > @minSalary\norder by Salary desc;"
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "tags": [
      "SQL practice",
      "EXISTS",
      "semi join"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть Products(Id, Name) и OrderItems(OrderId, ProductId). Найдите товары, которые хотя бы раз покупали.",
    "a": [
      "EXISTS хорошо выражает проверку существования хотя бы одной связанной строки.",
      "В отличие от JOIN без DISTINCT, такой запрос не размножает товары по количеству покупок.",
      "Для производительности важен индекс по OrderItems.ProductId."
    ],
    "code": "select p.Id, p.Name\nfrom Products p\nwhere exists (\n    select 1\n    from OrderItems oi\n    where oi.ProductId = p.Id\n)\norder by p.Name;"
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "tags": [
      "SQL practice",
      "anti join",
      "LEFT JOIN"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть Products(Id, Name) и OrderItems(OrderId, ProductId). Найдите товары, которые ни разу не покупали.",
    "a": [
      "Это anti-join: нужны строки из Products, для которых нет связанной строки в OrderItems.",
      "Можно использовать NOT EXISTS или LEFT JOIN с проверкой IS NULL.",
      "NOT EXISTS обычно проще читать и безопасен при NULL в дочерней таблице."
    ],
    "code": "select p.Id, p.Name\nfrom Products p\nwhere not exists (\n    select 1\n    from OrderItems oi\n    where oi.ProductId = p.Id\n)\norder by p.Name;"
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "tags": [
      "SQL practice",
      "JOIN",
      "latest row"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть Orders(Id, CustomerId, Status, CreatedAt). Верните последний заказ каждого клиента без оконных функций.",
    "a": [
      "Можно сначала найти максимальную дату заказа по каждому клиенту, затем присоединить исходную таблицу.",
      "Если у клиента несколько заказов с одинаковой CreatedAt, запрос вернет несколько строк.",
      "Для строгой одной строки лучше использовать row_number с дополнительной сортировкой по Id."
    ],
    "code": "with last_order_dates as (\n    select CustomerId, max(CreatedAt) as LastCreatedAt\n    from Orders\n    group by CustomerId\n)\nselect o.Id, o.CustomerId, o.Status, o.CreatedAt\nfrom Orders o\njoin last_order_dates lod\n  on lod.CustomerId = o.CustomerId\n and lod.LastCreatedAt = o.CreatedAt\norder by o.CustomerId;"
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "tags": [
      "SQL practice",
      "window function",
      "LEAD"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть PriceHistory(ProductId, Price, ChangedAt). Для каждой цены покажите дату следующего изменения цены.",
    "a": [
      "LEAD возвращает значение из следующей строки в рамках окна.",
      "PARTITION BY ProductId отделяет историю разных товаров.",
      "Для текущей последней цены NextChangedAt будет NULL."
    ],
    "code": "select\n    ProductId,\n    Price,\n    ChangedAt,\n    lead(ChangedAt) over (\n        partition by ProductId\n        order by ChangedAt\n    ) as NextChangedAt\nfrom PriceHistory\norder by ProductId, ChangedAt;"
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "tags": [
      "SQL practice",
      "UPDATE",
      "correlated subquery"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть Customers(Id, LastOrderAt) и Orders(CustomerId, CreatedAt). Обновите LastOrderAt датой последнего заказа.",
    "a": [
      "Можно обновить Customers из агрегированного подзапроса по Orders.",
      "Клиенты без заказов не обновятся в этом варианте.",
      "Если нужно сбрасывать LastOrderAt в NULL для клиентов без заказов, понадобится отдельная логика или LEFT JOIN-подход."
    ],
    "code": "update Customers c\nset LastOrderAt = o.LastOrderAt\nfrom (\n    select CustomerId, max(CreatedAt) as LastOrderAt\n    from Orders\n    group by CustomerId\n) o\nwhere o.CustomerId = c.Id;"
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "tags": [
      "SQL practice",
      "DELETE",
      "duplicates"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть UserTokens(Id, UserId, Token, CreatedAt). Удалите все токены пользователя, кроме последнего.",
    "a": [
      "Нужно пронумеровать токены внутри каждого пользователя от новых к старым.",
      "Последний токен получит rn = 1, остальные можно удалить.",
      "Перед удалением в production сначала выполняют SELECT с тем же CTE."
    ],
    "code": "with ranked_tokens as (\n    select\n        Id,\n        row_number() over (\n            partition by UserId\n            order by CreatedAt desc, Id desc\n        ) as rn\n    from UserTokens\n)\ndelete from UserTokens\nwhere Id in (\n    select Id\n    from ranked_tokens\n    where rn > 1\n);"
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "tags": [
      "SQL practice",
      "HAVING",
      "duplicates"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть Users(Id, Email). Найдите email, которые встречаются больше одного раза.",
    "a": [
      "Дубли ищутся группировкой по нормализованному email.",
      "HAVING фильтрует группы после COUNT.",
      "lower(trim(Email)) помогает поймать дубли, отличающиеся регистром или пробелами."
    ],
    "code": "select\n    lower(trim(Email)) as NormalizedEmail,\n    count(*) as DuplicatesCount\nfrom Users\nwhere Email is not null\ngroup by lower(trim(Email))\nhaving count(*) > 1\norder by DuplicatesCount desc;"
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "tags": [
      "SQL practice",
      "UNION",
      "UNION ALL"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть IncomingPayments(Id, Amount, CreatedAt) и ManualPayments(Id, Amount, CreatedAt). Объедините их в одну ленту платежей с признаком источника.",
    "a": [
      "UNION ALL объединяет строки без удаления дублей и обычно быстрее UNION.",
      "Добавляем константную колонку Source, чтобы понимать происхождение платежа.",
      "Колонки в обеих частях UNION ALL должны совпадать по количеству и совместимым типам."
    ],
    "code": "select Id, Amount, CreatedAt, 'Incoming' as Source\nfrom IncomingPayments\nunion all\nselect Id, Amount, CreatedAt, 'Manual' as Source\nfrom ManualPayments\norder by CreatedAt desc;"
  },
  {
    "topic": "Базы данных",
    "level": "Senior",
    "tags": [
      "SQL practice",
      "median",
      "percentile"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть Orders(Id, TotalAmount). Посчитайте медианную сумму заказа в PostgreSQL.",
    "a": [
      "В PostgreSQL для медианы удобно использовать percentile_cont.",
      "WITHIN GROUP задает порядок значений, по которым считается перцентиль.",
      "percentile_cont возвращает интерполированное значение, percentile_disc вернул бы одно из существующих значений."
    ],
    "code": "select percentile_cont(0.5) within group (order by TotalAmount) as MedianOrderAmount\nfrom Orders\nwhere TotalAmount is not null;"
  },
  {
    "topic": "Базы данных",
    "level": "Senior",
    "tags": [
      "SQL practice",
      "cohort",
      "retention"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть Users(Id, CreatedAt) и Orders(Id, UserId, CreatedAt). Посчитайте количество пользователей, сделавших заказ в первые 7 дней после регистрации.",
    "a": [
      "Нужно связать заказ с пользователем и проверить, что заказ попадает в интервал от регистрации до 7 дней после нее.",
      "COUNT(DISTINCT u.Id) нужен, чтобы пользователь с несколькими заказами считался один раз.",
      "Такой запрос является простой retention/cohort-метрикой."
    ],
    "code": "select count(distinct u.Id) as UsersWithOrderInFirst7Days\nfrom Users u\njoin Orders o on o.UserId = u.Id\nwhere o.CreatedAt >= u.CreatedAt\n  and o.CreatedAt < u.CreatedAt + interval '7 days';"
  },
  {
    "topic": "Базы данных",
    "level": "Senior",
    "tags": [
      "SQL practice",
      "JSON",
      "PostgreSQL"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть Events(Id, Payload jsonb). Найдите события, где Payload содержит поле type = 'OrderCreated'.",
    "a": [
      "В PostgreSQL jsonb позволяет доставать поле оператором ->> как текст.",
      "Если таких запросов много, можно создать expression index по (Payload ->> 'type') или GIN индекс под containment-запросы.",
      "Проверка через ->> удобна для простого равенства по одному полю."
    ],
    "code": "select Id, Payload\nfrom Events\nwhere Payload ->> 'type' = 'OrderCreated'\norder by Id;"
  },
  {
    "topic": "Базы данных",
    "level": "Senior",
    "tags": [
      "SQL practice",
      "JSON",
      "aggregation"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть Orders(Id, CustomerId, TotalAmount). Верните по каждому клиенту JSON-массив его заказов.",
    "a": [
      "В PostgreSQL можно агрегировать строки в JSON через jsonb_agg и jsonb_build_object.",
      "ORDER BY внутри агрегата задает порядок объектов в массиве.",
      "Такой запрос полезен для read model, но не стоит собирать огромные JSON прямо в OLTP-запросе без лимитов."
    ],
    "code": "select\n    CustomerId,\n    jsonb_agg(\n        jsonb_build_object(\n            'id', Id,\n            'totalAmount', TotalAmount\n        ) order by Id\n    ) as OrdersJson\nfrom Orders\ngroup by CustomerId;"
  },
  {
    "topic": "Базы данных",
    "level": "Senior",
    "tags": [
      "SQL practice",
      "recursive CTE",
      "path"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть Employees(Id, ManagerId, Name). Выведите иерархию сотрудников от директора с путем имен.",
    "a": [
      "Рекурсивный CTE подходит для обхода дерева сотрудников.",
      "В первой части выбираем корневых сотрудников без ManagerId.",
      "В рекурсивной части добавляем подчиненных и наращиваем путь."
    ],
    "code": "with recursive org as (\n    select\n        Id,\n        ManagerId,\n        Name,\n        0 as Depth,\n        Name::text as Path\n    from Employees\n    where ManagerId is null\n\n    union all\n\n    select\n        e.Id,\n        e.ManagerId,\n        e.Name,\n        org.Depth + 1,\n        org.Path || ' > ' || e.Name\n    from Employees e\n    join org on org.Id = e.ManagerId\n)\nselect Id, ManagerId, Name, Depth, Path\nfrom org\norder by Path;"
  },
  {
    "topic": "Базы данных",
    "level": "Senior",
    "tags": [
      "SQL practice",
      "SCD",
      "validity interval"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть ProductPrices(ProductId, Price, ValidFrom). Постройте интервалы действия цен ValidFrom-ValidTo.",
    "a": [
      "Следующая дата изменения цены становится концом текущего интервала.",
      "LEAD удобен для построения ValidTo по следующей строке.",
      "Для последней цены ValidTo будет NULL, что обычно означает 'действует сейчас'."
    ],
    "code": "select\n    ProductId,\n    Price,\n    ValidFrom,\n    lead(ValidFrom) over (\n        partition by ProductId\n        order by ValidFrom\n    ) as ValidTo\nfrom ProductPrices\norder by ProductId, ValidFrom;"
  },
  {
    "topic": "Базы данных",
    "level": "Senior",
    "tags": [
      "SQL practice",
      "islands",
      "status periods"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть OrderStatusHistory(OrderId, Status, ChangedAt). Схлопните подряд идущие одинаковые статусы в интервалы.",
    "a": [
      "Это задача gaps and islands: нужно найти группы подряд идущих строк с одинаковым статусом.",
      "Сравниваем текущий статус с предыдущим через LAG и считаем накопительный номер группы.",
      "После этого агрегируем каждую группу в интервал."
    ],
    "code": "with marked as (\n    select\n        OrderId,\n        Status,\n        ChangedAt,\n        case\n            when lag(Status) over (partition by OrderId order by ChangedAt) = Status then 0\n            else 1\n        end as IsNewGroup\n    from OrderStatusHistory\n),\ngrouped as (\n    select\n        OrderId,\n        Status,\n        ChangedAt,\n        sum(IsNewGroup) over (partition by OrderId order by ChangedAt) as GroupNumber\n    from marked\n)\nselect\n    OrderId,\n    Status,\n    min(ChangedAt) as ValidFrom,\n    max(ChangedAt) as LastChangedAt\nfrom grouped\ngroup by OrderId, Status, GroupNumber\norder by OrderId, ValidFrom;"
  },
  {
    "topic": "Базы данных",
    "level": "Senior",
    "tags": [
      "SQL practice",
      "index design",
      "partial index"
    ],
    "type": "SQL задача",
    "q": "SQL-задача: есть Outbox(Id, PublishedAt, CreatedAt). Предложите индекс для выборки неопубликованных событий по CreatedAt.",
    "a": [
      "Если запрос всегда берет только PublishedAt is null, partial index будет меньше и эффективнее полного индекса.",
      "CreatedAt в индексе поддержит сортировку старых неопубликованных событий.",
      "Такой индекс хорошо подходит для outbox publisher-а."
    ],
    "code": "create index ix_outbox_unpublished_created\non Outbox (CreatedAt)\nwhere PublishedAt is null;\n\nselect Id, CreatedAt\nfrom Outbox\nwhere PublishedAt is null\norder by CreatedAt\nlimit 100;"
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Разница между stack и heap ( куча и стек ) Pub: 14.07.2024",
    "a": [
      "Stack ( стек )",
      "В  stack  хранятся типы значений(типы, унаследованные от  System.ValueType ) и информация вызовов функций(включая адрес возврата).",
      "При вызове каждого отдельного метода в стеке будет выделяться область памяти или фрейм стека, где будут храниться значения его параметров и переменных.",
      "Доступ к данным в стеке быстрее, чем в куче, потому что стек - это просто указатель на текущую позицию.",
      "Каждый поток имеет свой собственный стек",
      "Heap ( куча )",
      "а в  heap  – ссылочные типы (типы, унаследованные от  System.Object ).",
      "Куча предоставляет место для динамического выделения памяти во время выполнения программы. Куча обычно является общим ресурсом для всех потоков в программе. Однако при многозадачности и использовании нескольких процессов или доменов приложения могут создаваться отдельные кучи.",
      "Переменные ссылочных типов в структурах также сохраняют в стеке ссылку на объект в хипе.",
      "Если в классе есть поле значимого типа, то он тоже будет храниться в куче.",
      "Можно сказать, что stack отвечает за отслеживание того, что на самом деле выполняется и где находится каждый выполняющийся поток. Heap, с другой стороны, отвечает за хранение данных, или, более точно, объектов.",
      "Утечки памяти в куче:",
      "Правильное управление памятью: Вручную вызывайте методы Dispose() или используйте конструкцию using для объектов, реализующих интерфейс IDisposable .",
      "Использование умных указателей (в C++): В языках, поддерживающих умные указатели, используйте их для автоматического управления памятью. Можно рассказать про boxing/unboxing"
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Какие преимущества и недостатки у кучи по сравнению со стеком?",
    "a": [
      "Стек и куча представляют собой две различные области памяти с разными характеристиками. Вот преимущества и недостатки кучи по сравнению со стеком:",
      "Преимущества кучи:",
      "Динамическое выделение памяти: Куча предоставляет возможность динамического выделения памяти во время выполнения программы, что позволяет создавать гибкие и динамические структуры данных, такие как списки, деревья, и др.",
      "Гибкость: Память в куче существует в течение всего времени выполнения программы и не ограничена временем жизни функций. Это обеспечивает гибкость в управлении данными и позволяет создавать объекты, которые могут существовать вне блока кода.",
      "Рекурсия: Куча обеспечивает поддержку рекурсии, поскольку память для вызова функций и хранения данных выделяется динамически.",
      "Избежание переполнения стека: В сценариях с большими объемами данных или глубокой рекурсией, использование кучи может избежать переполнения стека, которое может возникнуть при ограниченном размере стека.",
      "Управление памятью: Управление памятью в куче требует явного выделения и освобождения ресурсов. Забывание освободить выделенную память может привести к утечкам памяти.",
      "Большие временные задержки: Динамическое выделение памяти в куче может быть более затратным с точки зрения времени выполнения по сравнению со стеком, который просто увеличивается и уменьшается в размере.",
      "Фрагментация памяти: Использование кучи может привести к фрагментации памяти, когда свободные блоки памяти становятся разрозненными и не могут быть использованы для выделения больших блоков памяти.",
      "Сложность в отладке: Управление памятью вручную может привести к сложностям в отладке и обнаружении ошибок, связанных с утечками памяти или некорректным доступом к памяти.",
      "Каждая из областей памяти имеет свои преимущества и недостатки, и выбор между стеком и кучей зависит от конкретных требований приложения и задач, которые оно выполняет."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Какие сценарии использования предполагают более эффективное использование стека, а какие - кучи?",
    "a": [
      "Выбор между использованием стека и кучи зависит от конкретных требований задачи и характера данных. Вот несколько сценариев, в которых эффективнее использовать стек и кучу:",
      "Сценарии использования стека:",
      "Локальные переменные и вызовы функций: Стек эффективно используется для хранения локальных переменных и данных, связанных с вызовами функций. Если данные имеют короткое время жизни и связаны с конкретной функцией или блоком кода, стек может быть предпочтительным вариантом.",
      "Рекурсия: Рекурсивные вызовы функций естественным образом поддерживаются стеком. Каждый новый вызов функции создает новый стековый фрейм, что позволяет реализовывать рекурсивные алгоритмы без переполнения стека.",
      "Управление временем жизни данных: Если время жизни данных ограничено временем выполнения функции, стек может быть предпочтительным, поскольку память автоматически освобождается при завершении функции.",
      "Эффективные операции Push и Pop: Если вам нужны быстрые операции добавления и удаления элементов с вершины структуры данных, стек может быть более эффективным выбором.",
      "Сценарии использования кучи:",
      "Динамические структуры данных: Куча предоставляет гибкость для создания и изменения динамических структур данных, таких как списки, деревья, хэш-таблицы. Если размер или структура данных изменяются во время выполнения программы, куча является подходящим выбором.",
      "Долгосрочное хранение данных: Если данные должны существовать в течение всего времени выполнения программы и не ограничены временем жизни функций, куча может быть более подходящей, так как данные сохраняются даже после завершения функций.",
      "Массивы переменного размера: Если вам нужен массив переменного размера, который может увеличиваться или уменьшаться в процессе выполнения программы, куча может быть более удобным и эффективным решением.",
      "Сложные структуры данных: Куча часто используется для хранения сложных структур данных, таких как графы или большие объекты данных, которые могут не подходить для хранения в стеке.",
      "Важно учитывать, что эти рекомендации ориентированы на общие сценарии, и выбор между стеком и кучей должен быть сделан с учетом конкретных требований вашего приложения."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Различия между интерфейсом и абстрактным классом в .NET",
    "a": [
      "Интерфейсы в C# определяют контракт, который классы или структуры могут реализовывать, предоставляя набор сигнатур методов без их реализации. В отличие от абстрактных классов, интерфейсы не могут содержать реализацию методов, поля или конструкторы, и класс может реализовывать множество интерфейсов, обеспечивая гибкость в проектировании.",
      "Интерфейс  просто объявляет поведение, которым должны обладать реализующие классы. Он объявляет только свойства, методы и события без модификаторов доступа. Все объявленные члены должны быть реализованы.",
      "Абстрактный  класс  предоставляет частичную реализацию функциональности и некоторые абстрактные/виртуальные члены, которые должны быть реализованы сущностями, которые наследуют класс. Он также объявляет поля.",
      "Интерфейс и абстрактный класс не могут быть инстанцированы.",
      "Абстрактный класс всегда используется как базовый класс. Он предоставляет некоторые абстрактные / виртуальные члены, которые должны реализовывать наследующие сущности, а также частичную реализацию функциональности. Кандидаты могут упомянуть, что этот класс также может объявлять поля. Разработчики не могут создать объект из этого класса.",
      "С другой стороны, интерфейс может объявлять только свойства, методы и события (без модификаторов доступа). Разработчик должен реализовать все заявленные члены. Короче говоря, интерфейс обозначает контракт / поведение, которые должны иметь реализующие классы.",
      "В интерфейсе все методы (свойства и т.д.) абстрактны и не имеют реализации. В абстрактном классе некоторые методы могут быть реализованы. В интерфейсе члены не могут иметь модификатора видимости (все они являются public по умолчанию), а в абстрактном классе члены могут иметь модификатор видимости.",
      "Абстрактный класс это класс, содержащий хотя бы один метод (abstract).. Виртуальный метод имеет реализацию и м.б. переопределен в производном классе. Абстрактный метод не имеет реализацию, только описание метода, который д.б. реализован в производных классах."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое интерфейсы",
    "a": [
      "С 8 версии можно реализовывать методы",
      "Кто-то говорит, что интерфейсы наследуют, кто-то что их реализуют.",
      "Интерфейсы всегда публичные",
      "Интерфейс в программировании — это абстрактный контракт, определяющий набор методов (и, возможно, свойств), которые класс или структура обязуется реализовать. Интерфейсы предоставляют способ определения общего интерфейса для нескольких классов или структур, что способствует достижению абстракции, гибкости и повторному использованию кода.",
      "Основные характеристики интерфейсов:",
      "Абстракция: Интерфейс предоставляет абстракцию для определения функциональности, которую классы должны предоставить, но не определяет конкретную реализацию.",
      "Множественное наследование: Классы и структуры в C# могут реализовывать несколько интерфейсов, что позволяет им наследовать функциональность от нескольких источников.",
      "Разделение интерфейсов: Позволяет разделить описание функциональности на отдельные части, что делает код более модульным и поддерживаемым.",
      "Обязательная реализация: Класс или структура, реализующие интерфейс, обязаны предоставить реализацию всех методов и свойств, определенных в интерфейсе."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое абстрактный класс",
    "a": [
      "Классы, которые могут иметь имплементацию, но",
      "Нельзя создавать объекты",
      "Можно сохранять объекты наследников",
      "Это класс, объект которого не может быть создан. Такой класс должен иметь класс-наследник с реализацией абстрактных методов. Абстрактный класс – это фактически чертёж нормального класса без реализации."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Чем классы отличаются от структур?",
    "a": [
      "Все данные структуры должны быть сразу определены.",
      "Структуры — это переменные типа значения, а классы — ссылочные типы. Структуры, хранящиеся в стеке, вызывают дополнительные накладные расходы, но ускоряют извлечение. Структуры не могут наследоваться.",
      "Классы и структуры в C# являются двумя основными средствами для создания пользовательских типов данных, но они имеют несколько ключевых различий. Вот основные отличия между классами и структурами:",
      "Семантика передачи: Классы: Передаются по ссылке. При передаче экземпляра класса в метод или при присваивании объекта другой переменной, передается ссылка на объект.",
      "Структуры: Передаются по значению. При передаче экземпляра структуры передается его копия.",
      "Наследование: Классы: Поддерживают наследование. Один класс может наследовать функциональность от другого класса.",
      "Структуры: Не поддерживают наследование. Они не могут наследовать от других структур или классов, и все структуры наследуют от базового типа System.ValueType .",
      "Присвоение по умолчанию: Классы: При создании объекта класса, переменной автоматически присваивается значение null .",
      "Структуры: При создании объекта структуры, переменной присваивается значение по умолчанию для каждого поля структуры.",
      "Абстракция и интерфейсы: Классы: Поддерживают абстракцию и могут реализовывать интерфейсы.",
      "Структуры: Не могут содержать абстрактные члены или реализовывать интерфейсы (до версии C# 8.0).",
      "Наследование от System.Object: Классы: Наследуют от System.Object по умолчанию.",
      "Структуры: Наследуют от System.ValueType , который в свою очередь наследует от System.Object .",
      "Использование в Nullable: Классы: Могут быть null .",
      "Структуры: Могут быть объявлены как Nullable с использованием ? , но сами по себе не могут быть null .",
      "Выбор между классами и структурами зависит от конкретных требований вашего приложения, и оба этих типа имеют свои сильные стороны и ограничения."
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Индексы",
    "a": [
      "Индекс - это дополнительная структура данных, которая ускоряет поиск, сортировку и соединение строк по выбранным колонкам.",
      "Чаще всего используют B-tree индексы: они хорошо подходят для условий равенства, диапазонов и ORDER BY. Также бывают hash, full-text, GIN/GiST и другие специализированные индексы.",
      "Цена индекса - дополнительное место на диске и более дорогие INSERT/UPDATE/DELETE, потому что базе нужно поддерживать индекс в актуальном состоянии.",
      "Хороший индекс строят под конкретный запрос: смотрят WHERE, JOIN, ORDER BY, селективность колонок и execution plan."
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое транзакция?",
    "a": [
      "Транзакция — это набор операций по работе с базой данных (БД), объединенных в одну атомарную пачку."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Расскажите про модификаторы доступа",
    "a": [
      "public : доступ не ограничен.",
      "protected : доступ ограничен содержащим классом или типами, которые являются производными от содержащего класса.",
      "internal : доступ ограничен текущей сборкой.",
      "protected internal : Доступ ограничен текущей сборкой или типами, которые являются производными от содержащего класса.",
      "private : доступ ограничен содержащим типом.",
      "• file : добавлен в версии C# 11 и применяется к типам, например, классам и структурам. Класс или структура с такми модификатором доступны только из текущего файла кода.",
      "Получение приватного поля через рефлексию:"
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Уровни изоляции",
    "a": [
      "Уровень изоляции определяет, какие изменения параллельных транзакций видит текущая транзакция и от каких аномалий она защищена.",
      "Read uncommitted допускает грязное чтение, но в PostgreSQL фактически ведет себя как Read committed.",
      "Read committed не видит незакоммиченные данные, но допускает неповторяемое чтение и фантомы.",
      "Repeatable read фиксирует снимок данных для транзакции и защищает от неповторяемого чтения. В PostgreSQL также не допускает фантомы в обычном смысле.",
      "Serializable дает самый строгий уровень изоляции: результат параллельных транзакций должен быть эквивалентен некоторому последовательному выполнению. Цена - больше конфликтов и возможных retry."
    ]
  },
  {
    "topic": "C#",
    "level": "Middle",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "async await",
    "a": [
      "Асинхронное программирование в C# позволяет выполнять длительные операции без блокирования основного потока выполнения, улучшая отзывчивость приложения. С помощью ключевых слов async и await, разработчики могут писать код, который легче читать и поддерживать, по сравнению с традиционными подходами к многопоточности и параллельному выполнению.",
      "Для работы с асинхронным кодом мы будем использовать ключевые слова  async  и  await . Важно понимать, что:",
      "async модификатор:",
      "позволяет использовать внутри метода ключевое слово await;",
      "превращает метод в конечный автомат (генерируется компилятором);",
      "еще не делает ваш метод асинхронным.",
      "await оператор:",
      "сообщает компилятору, что async-метод не может быть продолжен до тех пор, пока не завершится асинхронный await-процесс;",
      "возвращает контроль над управлением наверх, вызвавшему async-метод коду, вплоть до освобождения потока и возвращения его в thread pool;",
      "если в методе не представлен оператор await, то метод выполняется обычным синхронным образом, но при этом все также создается конечный автомат, что влечет бессмысленную нагрузку на производительность."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "В каком случае вы обязаны объявить класс абстрактным?",
    "a": [
      "В том случае, если класс является наследником абстрактного класса, но не все методы базового класса перекрыты и имеют реализацию.",
      "В том случае, если хотя бы один метод класса является абстрактным."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое наследование?",
    "a": [
      "В общих терминах ООП наследование означает, что класс может быть основан на другом классе, при этом дочерний класс принимает атрибуты родительского класса. Например, программисты могут создать класс под названием Vehicle, а затем дочерние классы под названием Truck, Car и Motorcycle - все они наследуют атрибуты Vehicle.",
      "Чтобы продемонстрировать свое понимание вопроса на собеседовании, кандидаты могут рассказать, как .NET поддерживает только одиночное наследование, что означает, что класс может наследовать только от одного другого класса. Их ответ может также коснуться транзитивного характера наследования - например, класс Ford наследуется от Car, который наследуется от Vehicle."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое инкапсуляция в C#?",
    "a": [
      "Скажите, что инкапсуляция — это объединение данных и методов в классе, где данные защищены и доступны через методы. Сделайте упор на роли инкапсуляции в сокрытии данных и сохранении целостности кода.",
      "Пример ответа:  «Инкапсуляция — принцип ООП, включающий в себя объединение данных и методов в классе. Она гарантирует, что внутреннее состояние объекта скрыто от внешнего кода и доступно только через соответствующие методы. Инкапсуляция способствует сопровождаемости и повторной используемости кода с помощью инкапсуляции нужных данных и поведений».",
      "На что обращают внимание:  на кандидатов, которые демонстрируют полное понимание инкапсуляции, подчёркивая её пользу, и могут объяснить, как она помогает в организации и обеспечении защищенности кода.",
      "Инкапсуляция - одна из четырех основных функций ООП, которая относится к включению в программный объект методов и данных, необходимых для функционирования объекта. В отношении подобных вопросов на собеседовании по .NET, кандидатам следует упомянуть, что инкапсуляция помогает защитить данные от нежелательного доступа посредством связывания кода и данных в объекте, который является основной, единственной автономной единицей системы.",
      "Другой способ понять инкапсуляцию - думать о ней как о «сокрытии» состояния объекта как частного или защищенного. В соответствии с этим принципом сокрытия информации внутренняя работа объекта отделена от остальной части приложения. Это полезно, потому что снижает вероятность того, что другие объекты могут изменить состояние или поведение рассматриваемого объекта.",
      "Преимущества инкапсуляции:",
      "Защита данных : предотвращает случайное или неправильное изменение внутренних данных.",
      "Упрощение взаимодействия : пользователям объекта не нужно знать его внутреннюю реализацию, они взаимодействуют с ним через публичные методы.",
      "Поддержка инвариантов : можно контролировать, какие значения могут быть присвоены полям объекта, соблюдая бизнес-логику."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое полиморфизм?",
    "a": [
      "Полиморфизм (polymorphism) — это понятие из объектно-ориентированного программирования, которое позволяет разным сущностям выполнять одни и те же действия. При этом неважно, как эти сущности устроены внутри и чем они различаются.",
      "Для чего нужен полиморфизм",
      "Облегчает написание кода.  Не нужно придумывать десять разных методов: отправить одно, другое, третье. Есть один метод, который можно применять к разным сущностям и не задумываться.",
      "Позволяет масштабировать решения.  Если понадобится отправлять не только видео и картинки, но и текст, это можно будет сделать той же командой.",
      "Делает код более читаемым.  Разработчику не нужно разбираться, что делает десяток методов с похожими названиями. Есть один метод, и по его названию все понятно.",
      "Помогает точно понимать, чего ждать от разных методов,  то есть делает код более предсказуемым. Не может быть такого, что метод «Отправить» вдруг окажется методом не для картинки, а для видео."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "В чём разница между наследованием и полиморфизмом в C#?",
    "a": [
      "Объясните, что наследование — это механизм, с помощью которого класс наследует свойства и методы из базового класса, а полиморфизм позволяет объектам принять новую форму в зависимости от ситуации. Приведите примеры для каждой концепции.",
      "Пример ответа:  «Наследование является основной характеристикой ООП, которая позволяет классам наследовать свойства и методы базового класса. Оно способствует повторному использованию кода и установлению иерархии классов. Полиморфизм же позволяет объектам разных типов обрабатываться как объекты общего базового типа. Это обеспечивает гибкость кода и динамическое поведение в зависимости от настоящего типа объекта».",
      "На что обращают внимание:  на кандидатов, которые ясно различают наследование и полиморфизм, могут дать примеры и объяснить пользу каждого понятия."
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "В Чем Разница Между Task И Thread В C#?",
    "a": [
      "Поток — это реальный поток операционной системы со своим собственным стеком и ресурсами ядра. Поток обеспечивает наибольший контроль. Поток позволяет вам прервать (), приостановить () или возобновить (). Можно наблюдать за состоянием потока или устанавливать его атрибуты, такие как размер стека, состояние апартамента и культура. CLR хранит пул потоков, обернутых ThreadPool.",
      "В библиотеке параллельных задач есть класс Task. В отличие от ThreadPool, задача не имеет собственного потока операционной системы. Задачи выполняются TaskScheduler, хотя планировщик по умолчанию выполняется ThreadPool. Можно получить уведомление о завершении задачи и получить результат.",
      "Thread  представляет собой физический, системный поток выполнения (за исключением SQL Server под .NET 2.0, да). А  Task  — это штука, которая по сути перепрыгивает из потока в поток, а зачастую и вовсе не находится ни в каком потоке! В результате у вас может быть всего 10 активных потоков, но тысячи  Task 'ов.",
      "Например, если вы делаете  await  на операцию чтения из сети, то он время ожидания прихода ответа от сервера ваша асинхронная функция вовсе не занимает никакого потока, а существует в спящем виде как обыкновенный объект где-то в памяти. Когда ответ реально приходит, функция находит какой-то поток (при обычных условиях это главный поток, но может быть и какой-то посторонний, если вы попросите), и продолжает выполнение на нём дальше."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Чем асинхронность отличается от многопоточности?",
    "a": [
      "Отличие между ними заключается в том, каким образом задачи выполняются одновременно . В многопоточности, каждая задача выполняется в отдельном потоке, который работает параллельно с другими потоками. В то время как в асинхронности, задачи выполняются одновременно, но не обязательно в отдельном потоке.",
      "Асинхронность и многопоточность - это два различных подхода к организации параллельных операций в программировании. Вот их основные отличия:",
      "Многопоточность (Multithreading): Определение: Многопоточность предполагает использование нескольких потоков выполнения в рамках одного процесса. Потоки могут выполняться параллельно на многопроцессорной системе или могут переключаться между собой на однопроцессорной системе.",
      "Синхронизация: При использовании многопоточности может потребоваться явная синхронизация данных между потоками, чтобы избежать состязания за ресурсы и обеспечить корректное выполнение программы.",
      "Пример: Взаимодействие с разделяемой памятью или выполнение различных задач в отдельных потоках.",
      "Асинхронность (Asynchronous Programming): Определение: Асинхронность связана с выполнением операций, которые могут быть завершены в будущем, без блокировки потока выполнения. Вместо блокировки ожидания завершения операции, программа может продолжать выполнение других задач.",
      "Неблокирующий ввод/вывод: Частый пример асинхронного программирования - это работа с асинхронными операциями ввода/вывода (I/O), такими как чтение/запись данных из/в файл, сетевые запросы и т.д.",
      "Пример: Использование ключевых слов async и await в C# для асинхронного выполнения задач.",
      "Общие черты: Оба подхода направлены на повышение эффективности выполнения программы при обработке параллельных задач.",
      "Использование асинхронности может включать в себя работу с многопоточностью, но не ограничивается ею.",
      "Сравнение производительности: Многопоточные приложения могут использовать несколько ядер процессора и добиваться параллельного выполнения задач.",
      "Асинхронные приложения могут быть более эффективными в некоторых сценариях, таких как обработка большого количества асинхронных операций I/O, благодаря уменьшению накладных расходов на управление потоками.",
      "Важно отметить, что асинхронность и многопоточность могут взаимодействовать. Например, асинхронные операции могут выполняться в рамках многопоточной среды выполнения."
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Какие бывают Joinы ?",
    "a": [
      "В SQL существует несколько типов операций соединения (JOIN), которые используются для объединения данных из двух и более таблиц на основе логического условия, обычно связанного с отношением между их столбцами. Вот основные виды JOIN :",
      "1. INNER JOIN",
      "INNER JOIN возвращает только те строки, которые имеют совпадения в обеих таблицах. Если в одной из таблиц нет соответствующих записей, они не будут включены в результат.",
      "Пример:",
      "Вернёт только те заказы, которые имеют совпадение с клиентами.",
      "2. LEFT JOIN (или LEFT OUTER JOIN )",
      "LEFT JOIN возвращает все строки из левой таблицы (первой), даже если в правой таблице нет соответствующих записей. Если в правой таблице нет совпадения, будут возвращены NULL -значения для столбцов правой таблицы.",
      "Вернёт все заказы, даже если у некоторых заказов нет соответствующего клиента.",
      "3. RIGHT JOIN (или RIGHT OUTER JOIN )",
      "RIGHT JOIN возвращает все строки из правой таблицы (второй), даже если в левой таблице нет соответствующих записей. Если в левой таблице нет совпадения, для её столбцов будут возвращены NULL -значения.",
      "Вернёт всех клиентов, даже если у некоторых из них нет заказов.",
      "4. FULL JOIN (или FULL OUTER JOIN )",
      "FULL JOIN возвращает все строки, когда есть совпадения либо в левой, либо в правой таблице. Если совпадения нет, столбцы той таблицы, где нет совпадения, будут заполнены NULL -значениями.",
      "Вернёт все заказы и всех клиентов, даже если у некоторых заказов нет клиентов, и у некоторых клиентов нет заказов.",
      "5. CROSS JOIN",
      "CROSS JOIN возвращает декартово произведение двух таблиц, т.е. каждый ряд одной таблицы сочетается с каждым рядом другой таблицы. Этот тип соединения не использует условие ON .",
      "Вернёт все возможные сочетания клиентов и продуктов.",
      "6. SELF JOIN",
      "SELF JOIN — это соединение таблицы с самой собой. Используется, когда нужно сравнить строки одной таблицы между собой.",
      "В данном случае происходит сравнение сотрудников с их менеджерами внутри одной таблицы Employees .",
      "7. NATURAL JOIN",
      "NATURAL JOIN автоматически соединяет таблицы по столбцам с одинаковыми именами и типами данных. Это соединение редко используется, так как не всегда однозначно понятно, какие столбцы будут использоваться для соединения.",
      "Важные моменты:",
      "INNER JOIN : возвращает только совпадающие строки.",
      "LEFT JOIN : возвращает все строки из левой таблицы, независимо от наличия совпадений.",
      "RIGHT JOIN : возвращает все строки из правой таблицы, независимо от наличия совпадений.",
      "FULL JOIN : возвращает все строки, независимо от совпадений в обеих таблицах.",
      "CROSS JOIN : возвращает все возможные комбинации строк обеих таблиц.",
      "Эти виды соединений позволяют гибко объединять данные из разных таблиц в зависимости от задачи."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое делегаты?",
    "a": [
      "Делегаты в C# - это типы, которые безопасно инкапсулируют методы, подобно указателям на функции в других языках программирования. Они используются для реализации обратных вызовов и событийных механизмов, позволяя передавать методы как параметры и определять функциональность, которая может быть изменена во время выполнения."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "==/Equals/",
    "a": [
      "Оператор == и метод Equals оба сравнивают значения, но их поведение зависит от типа и переопределений.",
      "Для reference type по умолчанию == обычно сравнивает ссылки, а Equals без переопределения тоже ведет к reference equality. Некоторые типы, например string, перегружают == и Equals для сравнения содержимого.",
      "Для value type Equals сравнивает значение, но без переопределения может использовать reflection и быть медленнее. Для своих типов лучше явно переопределять Equals и GetHashCode.",
      "Если объект используется как ключ в Dictionary или элемент HashSet, Equals и GetHashCode должны быть согласованы: равные объекты обязаны иметь одинаковый hash code."
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое Cross Apply",
    "a": [
      "CROSS APPLY — это оператор в SQL Server, который позволяет использовать таблицу или подзапрос с функцией или подзапросом, зависящим от значений из внешнего запроса. Он используется для выполнения операций, которые требуют доступ к значениям из строки, проходящей через внешний запрос. В результате, он возвращает строки для каждой строки из внешнего запроса, используя данные из этого запроса.",
      "CROSS APPLY часто используется для выполнения операций, зависящих от значений в строке из внешнего запроса. В отличие от INNER JOIN , который соединяет таблицы на основе условий, CROSS APPLY позволяет работать с табличными функциями и подзапросами, которые зависят от текущей строки внешнего запроса.",
      "Примеры использования CROSS APPLY :",
      "Пример 1: Использование табличной функции",
      "Предположим, у вас есть табличная функция, которая возвращает данные на основе значения из другой таблицы. Например, функция GetOrderDetails возвращает детали заказа для каждого заказа.",
      "В этом примере CROSS APPLY использует функцию GetOrderDetails для получения деталей заказа для каждого заказа из таблицы Orders . Функция GetOrderDetails вызывается для каждого значения OrderID из таблицы Orders .",
      "Пример 2: Использование подзапроса",
      "Предположим, у вас есть таблица Employees и вам нужно получить последние 3 заказа для каждого сотрудника. Вы можете использовать CROSS APPLY с подзапросом для выполнения этого запроса.",
      "В этом примере CROSS APPLY использует подзапрос, который выбирает последние 3 заказа для каждого сотрудника. Подзапрос выполняется для каждой строки из таблицы Employees , возвращая только те заказы, которые соответствуют текущему сотруднику.",
      "Основные отличия CROSS APPLY и OUTER APPLY :",
      "CROSS APPLY возвращает только те строки, для которых подзапрос или функция возвращают результаты. Это эквивалентно INNER JOIN .",
      "OUTER APPLY возвращает все строки из внешнего запроса, даже если подзапрос или функция не возвращают результатов. Это эквивалентно LEFT JOIN .",
      "CROSS APPLY — мощный инструмент, особенно когда нужно использовать значения из текущей строки для выполнения дополнительного запроса или функции."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Senior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое REST API и чем отличается от SOAP",
    "a": [
      "SOAP – это протокол для обеспечения коммуникации между приложениями.   REST – это архитектурный стиль для проектирования коммуникационных интерфейсов .",
      "DDD domain-driven design набор принципов и схем, направленных на создание оптимальных систем объектов. Сводится к созданию программных абстракций, которые называются моделями  предметных областей . В эти модели входит  бизнес-логика , устанавливающая связь между реальными условиями области применения продукта и кодом.",
      "Область ( англ.   domain ) —  предметная область , для которой разрабатывается  программное обеспечение .",
      "Модель ( англ.   model ) — описывает отдельные аспекты области и может быть использована для решения проблемы.",
      "Язык описания — используется для единого стиля описания домена и модели."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Чем процесс отличается от потока",
    "a": [
      "Процесс — это экземпляр программы, который выполняется в операционной системе. Каждый процесс имеет свое уникальное идентификатор и набор ресурсов, таких как память, открытые файлы и сетевые сокеты. Процесс имеет собственное пространство адресов, в котором он может загружать и выполнять свой код.",
      "Поток — это последовательность инструкций, выполняемая в рамках процесса. Одним процессом может быть запущено несколько потоков, которые работают параллельно или последовательно. Каждый поток имеет свое собственное состояние, среди которого можно выделить регистры, стек вызовов и счетчик команд.",
      "Главное отличие процесса от потока заключается в том, что процесс обладает своими собственными ресурсами, в то время как потоки разделяют с родительским процессом его ресурсы. Кроме того, потоки обладают некоторой степенью параллелизма, так как они могут выполняться одновременно или в разных потоках исполнения процессора.",
      "Какой размер обычно выделяется для стека каждого потока в программе?",
      "1 Мб",
      "Источник: https://uchet-jkh.ru/i/cem-process-otlicaetsya-ot-potoka"
    ]
  },
  {
    "topic": "C#",
    "level": "Senior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое сборщик мусора и как он работает. Приведите пример кода, показывающий, как можно обеспечить сборку мусора в .NET",
    "a": [
      "Сборка мусора  – это низкоприоритетный процесс, который служит в качестве автоматического менеджера памяти, управляющего распределением и освобождением памяти для приложений. Каждый раз, когда создается новый объект, среда выполнения общего языка выделяет память для этого объекта из управляемой кучи. Пока в управляемой куче есть свободное пространство памяти, среда выполнения продолжает выделять место для новых объектов. Однако память не бесконечна, и как только приложение заполняет пространство, в дело вступает сборщик мусора (Garbage Collector), который освобождает часть памяти. Когда сборщик мусора выполняет очистку, он проверяет объекты в управляемой куче, которые больше не используются приложением, и выполняет необходимые операции. Сборщик мусора останавливает все запущенные потоки, находит все объекты в куче, к которым не обращается основная программа, и удаляет их. Затем он собирает все объекты, оставшиеся в куче, чтобы освободить место, и корректирует все указатели на эти объекты в стеке и в куче.",
      "Чтобы запустить сборку мусора в коде вручную, выполняем следующую команду:",
      "System.GC.Collect();",
      "Must:",
      "Фазы сборки мусора:",
      "Маркировка (mark phase).",
      "Чистка (sweep phase).",
      "Сжатие (compact phase).",
      "Понимать почему именно 3 поколения в GL, а не 2, 1 или N и зачем нужны поколения.",
      "Понимание, что такое Large object heap и зачем он нужен.",
      "🎓 Should:",
      "Как мы можем сконфигурировать сборщик мусора для конкретного приложения?",
      "Какие отличия сборки мусора в режиме сервера (SVR GC) и в режиме рабочей станции (WKS GC)",
      "👨‍🏫 Could:",
      "WeakReference",
      "в чем нюанс работы Finilize с GC, почему Fiasynalization queue замедляет работу?",
      "Методы  GC.SuppressFinalize(this) ,  GC.Collect()"
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое классы",
    "a": [
      "Класс - это пользовательский ссылочный тип, который описывает состояние и поведение объектов.",
      "Состояние хранится в полях и свойствах, поведение описывается методами, конструкторами, событиями и операторами.",
      "Экземпляры класса обычно создаются через new и размещаются в управляемой куче, а переменная хранит ссылку на объект.",
      "Классы поддерживают наследование, полиморфизм, инкапсуляцию, интерфейсы и модификаторы доступа."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Senior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "SOLID",
    "a": [
      "S - (SRP) single responsibility principle",
      "Принцип единственной ответственности",
      "Для каждого класса должно быть определено единственное назначение. Все ресурсы, необходимые для его осуществления, должны быть  инкапсулированы  в этот класс и подчинены только этой задаче.",
      "O - (OCP) open-closed principle",
      "Принцип открытости/закрытости",
      "«программные сущности … должны быть открыты для расширения, но закрыты для модификации».",
      "L - (LSP) Liskov substitution principle)",
      "Принцип подстановки Лисков",
      "«объекты в программе должны быть заменяемыми на экземпляры их подтипов без изменения правильности выполнения программы». См. также  контрактное программирование .",
      "I —(ISP) interface segregation principle",
      "Принцип разделения интерфейса",
      "«много интерфейсов, специально предназначенных для клиентов, лучше, чем один интерфейс общего назначения» [9]",
      "D — (DIP) dependency inversion principle",
      "Принцип инверсии зависимостей",
      "«Зависимость на Абстракциях. Нет зависимости на что-то конкретное»"
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "ACID",
    "a": [
      "Atomicity — Атомарность",
      "Атомарность гарантирует, что каждая транзакция будет выполнена полностью или не будет выполнена совсем. Не допускаются промежуточные состояния.",
      "Consistency — Согласованность",
      "Транзакция, достигающая своего нормального завершения ( англ.   end of transaction, EOT ) и тем самым фиксирующая свои результаты, сохраняет согласованность базы данных. Другими словами, каждая успешная транзакция по определению фиксирует только допустимые результаты.",
      "Isolation — Изолированность",
      "Во время выполнения транзакции параллельные транзакции не должны оказывать влияния на её результат.",
      "Durability — Надёжность",
      "Если пользователь получил подтверждение от системы, что транзакция выполнена, он может быть уверен, что сделанные им изменения не будут отменены из-за какого-либо сбоя. Обесточилась система, произошел сбой в оборудовании? На выполненную транзакцию это не повлияет."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое C#?",
    "a": [
      "Объясните, что C# — это объектно-ориентированный язык программирования общего назначения, разработанный Microsoft. Упомяните его популярность в индустрии разработки ПО и его применение в создании широкого спектра приложений.",
      "Пример ответа:  «C# — это мощный и универсальный язык программирования, разработанный Microsoft. Его часто используют для разработки различных типов приложений, включая веб-, десктопные и мобильные приложения. Он сочетает в себе гибкость С++ и простоту Visual Basic и предоставляет сильную базу для построения масштабируемых и эффективных программных решений».",
      "На что обращают внимание:  на кандидатов, которые могут дать чёткое и верное определение C#, подчёркивая его главные особенности и способы применения."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "В Чем Разница Между Поздним Связыванием И Ранним Связыванием В C#?",
    "a": [
      "Раннее связывание выполняется во время компиляции, тогда как позднее связывание выполняется во время выполнения.",
      "Позднее связывание часто выполняется медленнее, чем раннее связывание, поскольку оно происходит во время выполнения.",
      "В отличие от позднего связывания, которое использует объект для разрешения вызовов методов, раннее связывание разрешает вызовы методов с использованием информации о классе."
    ]
  },
  {
    "topic": "C#",
    "level": "Senior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое assembly?",
    "a": [
      "Сборка  (assembly) - один или несколько файлов, содержащий логический набор функциональности (код и другие данные, связанные с кодом). Бывают статические сборки, хранящиеся на диске, и динамические, которые создаются во время выполнения программы. Сборка - это базовый блок приложения, все ресурсы, относящиеся к ней, доступны или только внутри этого блока, или экспортируются наружу. При выполнении сборка задает область видимости имен и следит за ее соблюдением."
    ]
  },
  {
    "topic": "C#",
    "level": "Senior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое «сопутствующая сборка» (satellite assembly)?",
    "a": [
      "Сборки, помеченные определенными региональными стандартами, называются сателлитными сборками"
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Какая наименьшая исполнимая единица в .NET?",
    "a": [
      "сборка"
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое Code Access Security (CAS)?",
    "a": [
      "CAS  - это защитная технология, позволяющая установить ограничение на исполнение управляемого кода. Таким образом можно определить разрешения и установить права доступа к ресурсам компьютера."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое .NET Standard",
    "a": [
      ".NET Standard - это спецификация API, которую должны реализовывать разные .NET-платформы: .NET Framework, .NET Core, Xamarin и другие.",
      "Его цель была упростить создание библиотек, совместимых с несколькими реализациями .NET.",
      "Чем ниже версия .NET Standard, тем шире совместимость, но меньше доступных API. Чем выше версия, тем больше API, но уже список поддерживаемых платформ.",
      "В современных проектах чаще таргетируют конкретный .NET, например net8.0, но .NET Standard всё ещё встречается в старых или кроссплатформенных библиотеках."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Senior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Разница между управляемым ( managed code ) и неуправляемым ( unmanaged code ) кодом",
    "a": [
      "Управляемый код  – это код, созданный компилятором .NET. Он не зависит от архитектуры целевой машины, поскольку выполняется CLR (Common Language Runtime), а не самой операционной системой. CLR и управляемый код предлагают разработчикам несколько преимуществ, таких как сборка мусора, проверка типов и обработка исключений.",
      "С другой стороны,  неуправляемый код  напрямую компилируется в родной машинный код и зависит от архитектуры целевой машины. Он выполняется непосредственно операционной системой. В неуправляемом коде разработчик должен убедиться, что он вручную решает вопросы использования и выделения памяти (особенно из-за утечек памяти), безопасности типов и исключений.",
      "В .NET компилятор Visual Basic и C# создает управляемый код. Чтобы получить неуправляемый код, приложение должно быть написано на C или C++.",
      "C# — это управляемый код, поскольку среда выполнения Common Language может компилировать код C# в промежуточный язык.",
      "Подобные вопросы на собеседовании по .NET позволяют кандидатам продемонстрировать свое понимание Common Language Runtime (CLR), ключевой части .NET Framework. Код, написанный на C # или Visual Basic .NET, после компиляции будет выполняться только в среде CLR, которая обеспечивает такие функции, как сборка мусора и управление памятью. Преимущество этого заключается в том, что управляемый код не зависит от платформы, поскольку он выполняется в среде CLR, а не в операционной системе компьютера, обращающегося к приложению.",
      "Код, написанный на других языках, таких как C или C ++, создает неуправляемый код, а это означает, что разработчики не могут полагаться на CLR для обеспечения такого рода переносимости. Управляемый и неуправляемый код совместимы . Примеры неуправляемого кода, используемого в .NET, включают компоненты COM, интерфейсы ActiveX и функции Win32 API.",
      "Управляемый код позволяет запускать код в среде .NET в управляемой среде выполнения CLR.",
      "Управляемый код выполняется в управляемой среде выполнения, а не в операционной системе. Предоставляет различные услуги, такие как сборщик мусора, обработка исключений и так далее.",
      "Неуправляемый код — это код, который не выполняется в среде CLR и работает вне платформы .NET. Они не предоставляют языковых услуг высокого уровня и, следовательно, работают без них. C++ — один из таких примеров.",
      "Управляемый код (managed code) - это код, работающий в среде CLR. Содержит метаданные, в которых находится информация для среды выполнения - о типах, членах и ссылках, используемых в коде."
    ]
  },
  {
    "topic": "C#",
    "level": "Senior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое managed и unmanaged resources в .NET?",
    "a": [
      "Этот вопрос нужно понимать разницу и желательно привести примеры таких ресурсов, если вспомните еще пару нюансов как с ними работать будете в фаворе 🤓.",
      "📌 Must:",
      "Managed ресурсы – это ресурсы для очистки которых используется Garbage collector.",
      "Unmanaged ресурсы – ресурсы которые не очищаются сборщиком мусора и их нужно явно очищать после выполнения кода, который их использовал, например: работа с файлом, работа с бд и тд.",
      "🎓 Should:",
      "Использование  IDisposable и конструкции using для очистки unmanaged ресурсов, как основной подход для работы с такими ресурсами.",
      "👨‍🏫 Could:",
      "Зачем использовать безопасный дескриптор  System.Runtime.InteropServices.SafeHandle  вместо финализатора",
      "Зачем нужен метод  DisposeAsync()  который добавили в C# 8, что возвращает и в каких случаях может быть полезен возвращая значение  ValueTask"
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое приватные и совместные сборки?",
    "a": [
      "Сборки (assembly) бывают двух типов -  приватные  (private), которые использует только само приложение, и  совместные  (shared), использующиеся набором приложений. При приватных сборках приложение изолируется от внешнего воздействия программ и операционной системы, отпадает необходимость заботиться об уникальности имен в глобальном пространстве имен. Чтобы сделать сборку совместной, ее необходимо специальным образом собрать и присвоить ей строгое шифрованное имя."
    ]
  },
  {
    "topic": "C#",
    "level": "Senior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое assembly manifest?",
    "a": [
      "Манифест сборки  (assembly manifest) - это внутренняя часть сборки, которая позволяет ей быть самоописанной. Assembly manifest позволяет идентифицировать сборку, указывает файлы, которые включаются в реализацию сборки, описывает типы и ресурсы, используемые в сборке, указывает зависимости от других сборок, а также набор прав доступа, которые необходимы сборке для корректной работы. Эта информация используется во время выполнения для разрешения ссылок, проверку корректности версий, проверку целостности загруженных сборок."
    ]
  },
  {
    "topic": "C#",
    "level": "Senior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "В чем разница между понятиями namespace и assembly?",
    "a": [
      "Namespace (пространство имен) является логическим соглашением, используемым во время разработки, в то время как assembly (сборка) устанавливает область видимости имени в процессе выполнения."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Middle",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что означают следующие аббревиатуры в .NET: IL, CIL, MSIL, CLI и JIT?",
    "a": [
      "IL (Intermediate Language)  – это независимый от процессора частично скомпилированный код. Код IL будет скомпилирован в родной машинный код с использованием текущих свойств среды компилятором  Just-In-Time (JIT) . JIT-компилятор переводит IL-код в код сборки и использует архитектуру процессора целевой машины для выполнения приложения .NET. В .NET язык IL называется  Common Intermediate Language (CIL) , а на первых этапах .NET он назывался  Microsoft Intermediate Language (MSIL) .",
      "CLI (Common Language Infrastructure)  – это открытая спецификация, разработанная компанией Microsoft. Это библиотека скомпилированного кода, используемая для развертывания, создания версий и обеспечения безопасности. В .NET существует два типа CLI: сборки процессов (EXE) и сборки библиотек (DLL). Сборки CLI содержат код на языке CIL, и, как уже упоминалось, при компиляции языков программирования CLI исходный код транслируется в код CIL, а не в объектный код, специфичный для платформы или процессора.",
      "Подведем итоги:",
      "При компиляции исходный код сначала транслируется в IL (в .NET это CIL, а ранее назывался MSIL).",
      "Затем CIL собирается в байткод и создается сборка CLI.",
      "Перед выполнением кода CLI-код проходит через JIT-компилятор среды выполнения для генерации родного машинного кода.",
      "Процессор компьютера выполняет родной машинный код."
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое CLR? Что такое IL? Что такое CLS?",
    "a": [
      "CLR  (\"Common Language Runtime\", \"общеязыковая исполняющая среда\") - это компонент .NET Framework, основной задачей которого является управление интерпретацией и исполнением кода IL. CLR отвечает за изоляцию памяти приложений, проверку типов, безопасность кода, преобразование IL в машинный код.",
      "IL  (Intermediate Language) - код, содержащий набор инструкций, не зависящих от платформы. Иными словами, после компиляции исходного кода он преобразуется не в код для какой-то определенной платформы, а в промежуточный код на языке IL.",
      "CLS  (\"Common Language Specification\", общеязыковая спецификация) - это набор правил, следуя которым разработчики достигают бесконфликтной работы во всех языках .NET."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Какие три общих акронима используются в .NET и что они обозначают?",
    "a": [
      "Кандидатам в .NET разработчики должно быть легко ответить на этот вопрос. Вопрос дает им некоторую гибкость в выборе терминов, которые им наиболее знакомы. Три часто используемых аббревиатуры в .NET - это IL, CIL и CLI:",
      "IL  означает Intermediate Language, объектно-ориентированный язык программирования, представляющий собой частично скомпилированный код, который разработчики .NET затем скомпилируют в собственный машинный код.",
      "CIL  расшифровывается как Common Intermediate Language, ранее известный как Microsoft Intermediate Language (MSIL). Это еще один язык программирования, который используют разработчики .NET, и он представляет собой минимально возможный уровень языка, который люди все еще могут читать.",
      "CLI  расшифровывается как Common Language Infrastructure. Это скомпилированная библиотека кода, разработанная Microsoft как открытая спецификация. Разработчики используют интерфейс командной строки для обеспечения безопасности, управления версиями и развертывания.",
      "Другие сокращения, обычно используемые в .NET, включают JIT (Just-In-Time) компилятор, который использует архитектуру ЦП целевой машины для выполнения операции .NET; ООП (объектно-ориентированное программирование), определенное в вопросе 1; CLR (Common Language Runtime), определенный в Вопросе 11; и LINQ (Language-Integrated Query), определенный в вопросе 12."
    ]
  },
  {
    "topic": "C#",
    "level": "Senior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое GAC?",
    "a": [
      "GAC  — это глобальный кэш сборок. В нем хранятся совместно используемые сборки. Обычно это каталог С:\\Windows\\Assembly\\GAC. Этот каталог имеет определенную структуру, в котором хранятся подкаталоги, имена которых сгенерированы по определенному алгоритму. В GAC можно поместить только сборки со строгими именами. Для того, чтобы поместить сборку в GAC, используют специальный инструмент GACUtil.exe, который знает всю внутреннюю структуру GAC и может генерировать имена подкаталогов надлежащим образом. Регистрировать в GAC сборки необходимо для того, чтобы избежать конфликтов имен сборок. Приведем пример: две компании выпустили сборку и назвали ее одним именем Calculus. Если мы скопируем эту сборку в каталог, в котором уже находится сборка с таким же именем, то мы затрем сборку, которая ранее могла использоваться каким-то приложением. Это приложение с новой сборкой теперь работать не сможет. Решением этой проблемы будет регистрация этих двух сборок в GAC, в котором для каждой будет создан отдельный каталог."
    ]
  },
  {
    "topic": "C#",
    "level": "Middle",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое Records?",
    "a": [
      "record - это тип C#, удобный для immutable-моделей данных и value-based equality.",
      "В отличие от обычного class, record по умолчанию сравнивает объекты по значениям свойств, а не только по ссылке.",
      "Records часто используют для DTO, command/query моделей, domain events и value objects.",
      "Ключевое удобство - краткий синтаксис, init-only свойства, with-expression для создания копии с изменениями и автоматически сгенерированные Deconstruct/ToString/Equals/GetHashCode."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Какие коллекции в .NET вы знаете,в чем их разница, скорость операций, структуры данных?",
    "a": [
      "Must:",
      "Big O notation",
      "Разница между  Array,   List",
      "Какая разница между  List >  и  Dictionary ?",
      "Какая структура данных используется под капотом у  List?",
      "С какими коллекциями можно использовать Linq?",
      "Оператор  yield",
      "🎓 Should:",
      "ConcurrentDictionary, BlockingCollection, ConcurrentQueue, ConcurrentStack : в чем их отличие от обычных коллекций?",
      "Что такое  LinkedList , для каких задач он может быть нужен?",
      "Скорость операций вставки, чтения, поиска разных типов коллекций таких как:  List, LinkedList, Dictionary, Hashset, Queue, Stack, SortedDictionary, SortedList, SortedSet",
      "Практический опыт работы и понимание принципа работы следующих типов коллекций:  List, LinkedList, Dictionary, Hashset, Queue, Stack, Set, ConcurrentDictionary, ConcurrentQueue, ConcurrentStack",
      "Как реализованы основные методы Linq под капотом, такие как:  First, Where, Count, OrderBy, Distinct, Contains, GroupBy",
      "👨‍🏫 Could:",
      "Что такое graph, tree? Представлены ли они какими-то классами в .NET? Для каких задач на практике они могут пригодиться?",
      "Immutable коллекции.",
      "Очень немногие отвечают на собеседовании на эти вопросы, хотя все используют Dictionary. А вы как думаете, должны ли это все знать Senior'ы 🤔?",
      "Какая структура данных используется под капотом у  Dictionary ?",
      "Как работает  Dictionary , почему он работает быстрее чем  List ?",
      "Что такое коллизии в  Dictionary , как он умеет с ними работать?",
      "Зачем равномерно распределять значения хэш-кода по диапазону целых чисел?",
      "Требования к ключу Dictionary",
      "Какие типы блокировок бывают в  ConcurrentDictionary?",
      "При каких операциях используются  Volatile.Read, Volatile.Write, Monitor.Enter, Monitor.Exit ?",
      "Какой механизм используется для реализации ConcurrencyLevel в  ConcurrentDictionary ?"
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Как работает Equals и == в C#?",
    "a": [
      "Must:",
      "Как работает сравнение типов через  Equals()  и  ==  в Reference Type",
      "Как работает сравнение Value типов через Equals",
      "🎓 Should:",
      "Сравнение с помощью вспомогательных классов и интерфейсов ( IEqualityComparer ,  IStructuralEquatable ,  IComparable )",
      "👨‍🏫 Could:",
      "Правила реализации метода Equals и оператора равенства (==). Каким правилам следовать, можете найти в статье для изучения, которую я привел выше"
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Какие типы можно использовать в предложении foreach?",
    "a": [
      "Массивы, коллекции. Классы в которых реализован интерфейс System.Collections.IEnumerable."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "В Чем Разница Между Directcast И Ctype?",
    "a": [
      "Тип объекта, который требует, чтобы тип времени выполнения соответствовал указанному типу в DirectCast, преобразуется с помощью DirectCast.",
      "Когда между выражением и типом указано преобразование, используется Ctype."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Static class",
    "a": [
      "От него нельзя наследоваться и он сам не может наследоваться от любого класса, кроме Object",
      "Нельзя создавать экземпляр класса",
      "Может содержать только статические члены",
      "Можно ли сделать конструктор в статическом классе?"
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "As, is – что это, как применяется?",
    "a": [
      "С помощью оператора  as  программа пытается преобразовать выражение к определенному типу, при этом не выбрасывает исключение. В случае неудачного преобразования выражение будет содержать значение null.",
      "Выражение  o is Employee  проверяет, является ли переменная o объектом типа Employee.",
      "Операторы приведения типов.If(o is Employee){Employee e = (Employee) o;}"
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "В чем отличие полей и свойств в C#",
    "a": [
      "Поле — это член класса или объект любого типа, который служит местом для хранения данных, тогда как свойство — это член класса, который предлагает метод для чтения, записи и вычисления значения частного поля.",
      "Свойства в C# - это члены класса, предоставляющие гибкий механизм для чтения, записи или вычисления значений приватных полей. Свойства позволяют контролировать доступ к данным класса, обеспечивая инкапсуляцию и защиту состояния объекта, а также могут включать дополнительную логику для проверки данных перед их установкой."
    ]
  },
  {
    "topic": "C#",
    "level": "Middle",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Как HashSet Используется В C#?",
    "a": [
      "В C# HashSet — это неупорядоченная коллекция различных значений. Как правило, он используется для предотвращения вставки повторяющихся элементов в коллекцию, и с этой задачей он справляется лучше, чем список.",
      "Для его реализации используется класс HashSet, унаследованный от System."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Методы Object",
    "a": [
      "System.Object - базовый тип для всех типов в .NET. Поэтому его методы доступны почти любому объекту.",
      "Основные методы: ToString, Equals, GetHashCode и GetType.",
      "ToString возвращает строковое представление объекта. Equals проверяет равенство. GetHashCode возвращает hash code для hash-коллекций. GetType возвращает runtime-тип объекта.",
      "Также у Object есть protected MemberwiseClone для поверхностного копирования и Finalize, который связан с финализацией, но напрямую обычно не вызывается."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Жизненный цикл Value-type объекта",
    "a": [
      "Многие, кто таки добрался до GC и прочитал статьи как он работает на этом останавливается 🙈. Забывая, что еще есть и Value типы и их жизненный цикл.",
      "📌 Must:",
      "Scope функции, когда и при каких условиях очищается данные переменных которые хранятся в стеке",
      "Когда Value type хранится в стеке, а когда в heap.",
      "Что работает быстрее структура или класс, когда что лучше использовать?",
      "Делегат в C#",
      "Все что описано в  этой  статье.",
      "🎓 Should:",
      "Multicast делегат"
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "В чем разница между операторами «is» и «as» в C#?",
    "a": [
      "Оператор «is» используется для проверки совместимости объекта с заданным типом и возвращает результат в виде логического значения.",
      "Оператор «as» используется для приведения объекта к типу или классу."
    ]
  },
  {
    "topic": "C#",
    "level": "Middle",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое атрибуты C# и их значение?",
    "a": [
      "C# предоставляет разработчикам возможность определять декларативные теги для определенных объектов, например. Класс, метод и т. д. называются атрибутами. Информацию об атрибуте можно получить во время выполнения с помощью Reflection.",
      "Атрибут  (attribute) - это универсальное средство связи данных с типами, позволяют добавлять любую текстовую информацию о классах, свойствах, методах и т.д. Атрибуты сохраняются с метаданными и могут быть получены при выполнении программы."
    ]
  },
  {
    "topic": "C#",
    "level": "Middle",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Как обеспечить использование именованных параметров в конструкторе атрибута?",
    "a": [
      "Конструкторы атрибутов могут принимать именованные параметры — поля и свойства атрибутов. При задании именованного параметра в конструктор атрибута передается имя свойства или поля, которое должно принять этот параметр. При чем эти свойства и поля должны быть открытыми. Если именованные параметры передаются, то они обязательно должны идти следом за позиционными параметрами, которые явно указаны в конструкторе атрибута. Указание именованных параметров не является обязательным, поэтому при проектировании атрибутов необходимо помнить о том, что некоторые его поля или свойства могут быть не проинициализированы. Пример использования именованных параметров в конструкторе атрибута:",
      "Здесь передается 1 позиционный параметр — строка \"Kernel32\" и 2 именованных параметра, которые устанавливают открытые поля CharSet и SetLastError в значения CharSet.Auto и true"
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Разница между constant и readonly",
    "a": [
      "Constant  и  readonly  имеют много общего, но есть некоторые важные различия:",
      "constant  оценивается во время компиляции, в то время как  readonly  оценивается во время выполнения.",
      "constant  поддерживает только переменные типа значения (единственным исключением являются строки), в то время как  readonly  может содержать переменные ссылочного типа.",
      "constant  следует использовать, когда значение не меняется во время выполнения, а  readonly  используется в основном тогда, когда фактическое значение неизвестно до выполнения.",
      "readonly  может инициализироваться только во время объявления или в конструкторе. Как ответить:  Объясните, что  readonly  используется для полей экземпляров, которые могут быть присвоены только во время объявления или в конструкторе, а  const  используется для статических констант, которые не могут быть изменены.",
      "Пример ответа:  «Ключевое слово  readonly  в C# используется для полей экземпляров, которые могут быть присвоены только во время объявления или в конструкторе. После присвоения их значения невозможно поменять. Ключевое слово  const  используется для статических констант, которые можно только прочесть и нельзя изменить во время работы программы. Полям const нужно присваивать значение во время объявления».",
      "На что обращают внимание:  на кандидатов, которые ясно различают ключевые слова  readonly  и  const  и верно объясняют, где их использовать и какие у них есть ограничения.",
      "Вот два возможных ответа на подобные вопросы собеседования по .NET:",
      "Переменные только для чтения могут поддерживать переменные ссылочного типа. Константы могут содержать только переменные типа значения.",
      "Разработчики оценивают переменные только для чтения во время выполнения. Они оценивают константы во время компиляции."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "В чем разница между System.Array.CopyTo() и System.Array.Clone()?",
    "a": [
      "Первая операция осуществляет глубокое копирование массива, а вторая – поверхностное. Поверхностное копирование массива копирует только сами элементы объекта класса Array, независимо от того являются они ссылочными или значимыми типами. Копирования объектов, на которые ссылаются ссылочные типы не происходит. Ссылки в новом объекте класса Array указывают на те же объекты, что и ссылки в оригинальном массиве Array. Глубокое копирование копирует как элементы класса Array, так и объекты, на которые они явно или неявно ссылаются."
    ]
  },
  {
    "topic": "C#",
    "level": "Middle",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое ref struct?",
    "a": [
      "Это ключевое слово используется для определения значимых (value) типов (структур), которые обладают некоторыми ограничениями на их использование.",
      "Основные характеристики ref struct :",
      "Владение стеком: Тип данных, объявленный с использованием ref struct , предназначен для жизни на стеке, а не в куче. Это позволяет уменьшить накладные расходы по управлению памятью.",
      "Ограниченные члены: Такие структуры могут содержать только члены данных (поля) и не могут содержать члены, которые могут изменять свое состояние, такие как свойства сеттеры.",
      "Ограниченные приведения типов: Нельзя привести ref struct к типу object или ValueType . Они ограничены в этом смысле.",
      "Ограниченный временем жизни: Переменные типа ref struct ограничены временем жизни метода, в котором они были созданы, и не могут быть сохранены для использования за пределами этого метода."
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое индексаторы в C# .NET?",
    "a": [
      "Индексаторы используются в C# для поиска экземпляров класса или структуры. Таким образом, доступ к индексированным значениям можно получить аналогично массиву, но без необходимости явного объявления типа или члена экземпляра."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "В чем разница между параметрами ref и out?",
    "a": [
      "Аргумент, переданный как ref, должен быть инициализирован перед передачей методу, тогда как параметр out не нужно инициализировать перед передачей методу."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "В чем отличие между array and ArrayList?",
    "a": [
      "Array ArrayList",
      "Must include  System  namespace to use array. Must include  System.Collections  namespace to use ArraList.",
      "Array Declaration & Initialization: int[] arr = new int[5] int[] arr = new int[5]{1, 2, 3, 4, 5}; int[] arr = {1, 2, 3, 4, 5}; ArrayList Declaration & Initialization: ArrayList arList = new ArrayList(); arList.Add(1); arList.Add(\"Two\"); arList.Add(false);",
      "Array stores a fixed number of elements. The size of an Array must be specified at the time of initialization. ArrayList grows automatically and you don't need to specify the size.",
      "Array is strongly typed. This means that an array can store only specific type of items\\elements. ArrayList can store any type of items\\elements.",
      "No need to cast elements of an array while retrieving because it is strongly typed and stores a specific type of items only. The items of ArrayList need to be cast to an appropriate data type while retrieving. So, boxing and unboxing happens.",
      "Performs faster than ArrayList because it is strongly typed. Performs slows because of  boxging and unboxing ."
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Почему string сделали неизменямыми?",
    "a": [
      "Решение сделать строки неизменяемыми в C# и других языках программирования, таких как Java, имеет несколько причин и преимуществ:",
      "Безопасность:",
      "Иммутабельность строк обеспечивает безопасность, так как она предотвращает изменение строки после ее создания. Это особенно полезно в многопоточных приложениях, где изменение данных может привести к проблемам с параллелизмом и синхронизацией. Неизменяемость обеспечивает надежность при работе с разделяемыми данными.",
      "Хэширование:",
      "Так как строки неизменяемы, их хэш-код может быть вычислен один раз и затем закэширован для повторного использования. Это улучшает производительность при работе с хэш-таблицами и другими структурами данных, которые используют хэширование.",
      "Оптимизация памяти:",
      "Неизменяемость позволяет совместно использовать строки в памяти. Если две строки содержат одинаковые символы, они могут разделять одно и то же представление в памяти, что экономит ресурсы.",
      "Повышение производительности:",
      "Несмотря на то, что операции конкатенации создают новые строки, неизменяемость позволяет использовать буферизацию, оптимизацию и другие техники для улучшения производительности. Например, StringBuilder может эффективно управлять операциями конкатенации в циклах.",
      "Легкость отладки и тестирования:",
      "Изменяемость строк может привести к неожиданным изменениям данных в различных частях программы. Неизменяемые строки уменьшают сложность отладки и облегчают написание тестов.",
      "В целом, неизменяемость строк является компромиссом между удобством использования и эффективностью работы с памятью и производительностью. Она приносит некоторые выигрыши в области производительности и безопасности, но также требует особенного внимания к техникам работы с текстом."
    ]
  },
  {
    "topic": "Паттерны проектирования",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое stringBuilder?",
    "a": [
      "Строковый объект является неизменяемым, что означает, что его нельзя изменить после того, как он был создан. Любая попытка изменить строковый объект приведет к созданию нового строкового объекта.",
      "С другой стороны, объект построителя строк является гибким и может быть изменен по усмотрению разработчика.",
      "Данные, хранящиеся в классе System.String и есть неизменяемые (immutable). Класс System.StringBuilder разрабатывался так, чтобы над изменяемой строкой можно было проделать множество операций. То есть при каждой операции над объектом класса System.String происходит перенос данных в новую область памяти, что влияет на производительность программы.",
      "Класс StringBuilder более эффективен в случае работы с большим количеством строк. Объекты класса System.String неизменяемы, поэтому при каждом изменении строки создаётся новый объект в памяти."
    ]
  },
  {
    "topic": "C#",
    "level": "Middle",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое Span?",
    "a": [
      "В C# тип Span представляет собой структуру, предназначенную для представления непрерывного блока памяти. Он является частью пространства имен System.MemoryExtensions и был введен в C# 7.2 и .NET Core 2.1. Span предоставляет удобный и безопасный способ работы с блоками памяти без выделения дополнительных объектов.",
      "Основные особенности Span :",
      "Указатель на блок памяти: Span предоставляет указатель на блок памяти, который может включать в себя массивы, строки, структуры и другие типы данных.",
      "Низкоуровневые операции: С использованием Span можно выполнять низкоуровневые операции, такие как чтение, запись и копирование данных без создания дополнительных объектов.",
      "Безопасность типов: Span обеспечивает безопасность типов, предотвращая ошибки при работе с памятью."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "В чем разница между интерфейсно-ориентированным, объектно-ориентированным и аспектно-ориентированным программированием?",
    "a": [
      "Аспектно-ориентированное",
      "Аспектно-ориентированное програмирование базируется на изучении того сколько и каких компонент или частей требуется для взаимодействия с системой. Основным для АОП является взаимодействие этих элементов.",
      "Интерфейсно-ориентированное",
      "Интерфейсно-ориентированное программирование это подход основанный на программировании по контракту. Ни одна часть интерфейса не зависит от того как реализована другая, вся коммуникация между ними описана в контракте. Веб-сервисы на основе WSDL наиболее известный пример этого подхода.",
      "Объектно-ориентированное",
      "Абстракция  позволяет уменьшить связывание между компонентами пердоставляя дополнительный слой между ними, для того чтоб один объект не зависил от того, как другой реализуюет свои бизнес-правила. (Интерфейсы, слои) Отличная штука, если вы хотите изолировать части системы так, чтоб их изменение или замена не стали проблеммой для работы системы в целом.",
      "Инкапсуляция  позволяет работать абстракции пряча детали реализации класса от вызывающих его. (Публичные и приватные поля)",
      "Наследование  позволяет базовым(родительским) классам содержать общую функциональность и передавать ее всем своим классам-потомкам. Класс Figure(фигура) может иметь поле цвет, которое будет унаследовано его классами-потомками Square(квадрат) или Circle(круг).",
      "Полиморфизм  позволяет реализовывать одноименные публичные методы, позволяя различным классам выполнять различные действия при одном и том же вызове. То есть объекты классов Square и Circle могут отображаться(реализовывать метод render) поразному несмотря не то, что они оба подклассы Shape, метод render определен в Shape. (Overriding)"
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "В Чем Разница Между Перегрузкой Методов И Переопределением Методов В C#?",
    "a": [
      "Переопределение метода — это процесс изменения фундаментального определения производного класса. В результате этой стратегии методы производного класса в конечном итоге ведут себя по-разному.",
      "С другой стороны, перегрузку метода можно описать как действие по созданию множества методов с одинаковыми именами, но разными сигнатурами в одном классе.",
      "При перекрывании метода мы изменяем его поведение в классе наследнике. Перегрузка метода просто приводит к использованию другого метода с тем же именем внутри класса."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Можно ли объявить перекрытый метод статическим, если перекрываемый метод не является статическим?",
    "a": [
      "Нет. Сигнатура виртуального метода должна остаться постоянной, кроме замены ключевого слова virtual на ключевое слово override."
    ]
  },
  {
    "topic": "C#",
    "level": "Middle",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что Такое Дженерики В C#.NET?",
    "a": [
      "Обобщения используются для создания повторно используемых классов кода, чтобы уменьшить избыточность кода, повысить безопасность типов и повысить скорость. Мы можем создавать классы коллекций с помощью дженериков.",
      "В Системе следует использовать общее пространство имен вместо таких классов, как ArrayList. Пространство имен для коллекций. Использование параметризованных типов поощряется дженериками.",
      "Обобщенные шаблоны используются для создания повторно используемых классов кода, чтобы уменьшить избыточность кода, повысить безопасность типов и производительность. Используя дженерики, мы можем создавать классы коллекций. Чтобы создать универсальную коллекцию, следует использовать пространство имен System.Collections.Generic вместо таких классов, как ArrayList, в пространстве имен System.Collections. Generics способствует использованию параметризованных типов."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что Такое Перегрузка Метода C#? Выяснить.",
    "a": [
      "Перегрузка методов — это типичный подход в C#, который используется для создания нескольких методов с одинаковыми именами и указанными сигнатурами. Эта процедура повторяется с тем же классом.",
      "Когда процедура перегрузки метода завершена, компилятор начинает операции по вызову указанных действий на основе перегрузки метода."
    ]
  },
  {
    "topic": "C#",
    "level": "Middle",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Boxing/unboxing",
    "a": [
      "Boxing  – это процесс преобразования типа значения в тип объекта.",
      "Unboxing  – извлечение типа значения из объекта.",
      "Boxing является неявным, unboxing – явным.",
      "При упаковке объекта размерного типа происходят следующие действия:",
      "Выделяется память в управляемой куче. Совершается копирование полей размерного типа в память, которая была выделена в куче. Возвращается адрес объекта.",
      "Некоторые компиляторы автоматически создают IL-код, необходимый для упаковки объекта размерного типа. Процесс извлечения адреса полей из упакованного объекта называется распаковкой (unboxing). Распаковка не является полной противоположностью упаковке. В отличие от упаковки при распаковке не происходит никакого копирования. Однако обычно вслед за распаковкой следует копирование полей, поэтому обе операции (распаковка и копирование) являются противоположностью операции упаковки. Приведем пример использования упаковки и распаковки.",
      "Упаковка и распаковка/копирование снижают производительность приложения как в плане замедления, так и в расходе дополнительной памяти, поэтому нужно стараться минимизировать создание кода, в котором происходят операции упаковки и распаковки/копирования.",
      "При упаковке экземпляра размерного типа происходит следующее.",
      "В управляемой куче выделяется память. Ее объем определяется длиной размерного типа и некоторыми накладными расходами, позволяющими этому размерному типу стать настоящим объектом. Этими накладными расходами являются указатель на таблицу методов и индекс SyncBlocklndex. Поля размерного типа копируются в память, выделенную только что в куче. Возвращается адрес объекта. Этот адрес является ссылкой на объект; размерный тип превратился в ссылочный.",
      "Распаковка не является точной противоположностью упаковки.",
      "Она состоит только в получении указателя на исходный.",
      "размерный тип (поля данных), содержащийся в объекте. И никакого копирования при распаковке (в отличие от упаковки). Однако обычно вслед за распаковкой выполняется копирование полей, поэтому в сумме обе эти операции являются отражением операции упаковки"
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Делегаты",
    "a": [
      "Делегаты — это те же указатели на функции в C++, но с той лишь разницей, что они типобезопасны, в отличие от указателей на функции. Делегаты необходимы, потому что их можно использовать для написания гораздо более общих типобезопасных функций.",
      "В C++ делегаты в основном аналогичны указателям на функции. Единственное различие между ними заключается в том, что делегаты являются типобезопасными, а указатели на функции — нет. Делегаты необходимы, потому что они позволяют создавать универсальные функции с безопасным типом."
    ]
  },
  {
    "topic": "C#",
    "level": "Middle",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Чем отличается event от delegate?",
    "a": [
      "Delegate – это по сути указатель на функцию.",
      "В С# модель издатель — подписчик, где класс публикует событие, которое он может инициировать, и любые классы могут подписаться на это событие. Метод, вызываемый при возникновении события, определяется делегатом"
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "События",
    "a": [
      "Событие в C# - это механизм уведомления подписчиков о том, что в объекте что-то произошло.",
      "Технически событие строится поверх delegate, но снаружи подписчики могут только подписаться или отписаться, а вызвать событие может только сам класс-владелец.",
      "Типичный пример - Button.Click, OrderCreated, ProgressChanged.",
      "События помогают реализовать слабую форму Observer pattern, но важно отписываться от долгоживущих publisher-ов, чтобы не получить утечки памяти."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое метод расширения?",
    "a": [
      "Метод расширения позволяет добавить метод к существующему типу без изменения исходного кода этого типа.",
      "Он объявляется как static method в static class, а первый параметр помечается ключевым словом this.",
      "Методы расширения часто используют для LINQ, удобных helper-ов и адаптации внешних типов.",
      "Их не стоит использовать для скрытия сложной бизнес-логики или когда метод выглядит как часть типа, но на самом деле зависит от внешнего состояния."
    ],
    "code": "public static class StringExtensions\n{\n    public static bool IsBlank(this string? value)\n    {\n        return string.IsNullOrWhiteSpace(value);\n    }\n}\n\nvar empty = \"  \".IsBlank();"
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Наследуются ли переменные с модификатором private?",
    "a": [
      "Да, но они не являются доступными.",
      "Их можно получить через рефлексию"
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое обобщения в C#?",
    "a": [
      "Опишите обобщения как способ создать повторно используемый код, работающий с несколькими типами данных. Объясните, что обобщения обеспечивают безопасность типов и убирают необходимость приведения типов.",
      "Пример ответа:  «Обобщения в C# позволяют создавать классы, интерфейсы и методы, которые могут работать с несколькими типами данных. Они дают возможность написать повторно используемый код, избегающий приведения типов и обеспечивающий их безопасность. С помощью обобщений можно разработать гибкие и эффективные алгоритмы и структуры данных, которые будут работать с различными типами данных без жертвования производительностью».",
      "На что обращают внимание:  на кандидатов, которые могут объяснить назначение и пользу обобщений, делая упор на их роль в создании повторно используемого и типобезопасного кода."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Как работает return в try-catch-finally?",
    "a": [
      "Алгоритм приблизительно такой:",
      "Выполняется код перед оператором return;",
      "Выражение в return оценивается",
      "Выполняется finally блок",
      "Возвращается результат, посчитанный на шаге 2"
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что Такое Функция Finalize В C#?",
    "a": [
      "Класс объекта, который используется для действий по очистке, определяет функцию finalize(). Когда ссылка на объект не используется в течение длительного периода времени, сборщик мусора часто вызывает эту функцию.",
      "Сборщик мусора автоматически освобождает контролируемые ресурсы, но если вы хотите освободить ненужные ресурсы, такие как дескрипторы файлов, подключения к данным и т. д., вы должны явно реализовать функцию finalize."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "throw vs throw ex",
    "a": [
      "Оператор «Throw» сохраняет исходный стек ошибок, тогда как «throw ex» имеет трассировку стека от точки выброса. Всегда рекомендуется использовать «throw», поскольку это обеспечивает более точную информацию об ошибках.",
      "Как ответить:  Объясните, что  throw ex  повторно вызывает исключение, сбрасывая трассировку стека, а  throw  сохраняет оригинальную трассировку стека. Сделайте упор на важности сохранения трассировки стека для отладки.",
      "Пример ответа:  «В C#, инструкция  throw  используется для вызова исключения и сохранения его оригинальной трассировки стека. Throw ex же повторно вызывает исключение после  catching it , но он сбрасывает трассировку стека. Важно использовать  throw  без  ex  для сохранения трассировки стека, чтобы эффективно выполнять отладку и анализ ошибок».",
      "На что обращают внимание:  на кандидатов, которые могут объяснить разницу между throw и throw ex и понимают важность сохранности трассировок стека для отладки.",
      "throw  повторно выбрасывает исключение (re-throw), которое было обнаружено, и сохраняет трассировку стека (путь к источнику исключения).",
      "throw ex  генерирует одно и то же исключение, но сбрасывает трассировку стека на метод, где делается throw ex."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Для чего в .NET используется конструкция using(…){…}? Причем тут IDisposable?",
    "a": [
      "Значение Using непосредственно связано с интерфейсом IDisposable. Интерфейс IDisposable представляет нам возможность быстро освободить общие ресурсы, не полагаясь на автоматический сборщик мусора (garbage collector). Конструкция Using позволяет вызывать метод Dispose автоматически, как только нужный объект выйдет за блок Using."
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое LINQ?",
    "a": [
      "LINQ  – это аббревиатура от Language Integrated Query, она была представлена в Visual Studio 2008. LINQ – это набор функций, расширяющих возможности запросов в синтаксисе языка .NET путем добавления наборов новых стандартных операторов запросов, которые позволяют манипулировать данными независимо от источника данных. Поддерживаемыми источниками данных являются: Коллекции .NET Framework, базы данных SQL Server, наборы данных ADO.NET, документы XML и любые коллекции объектов, поддерживающие IEnumerable или generic интерфейс  IEnumerable , как в C#, так и в Visual Basic. Одним словом, LINQ преодолевает разрыв между миром объектов и миром данных.",
      "LINQ расшифровывается как Language-Integrated Query. Это модель программирования и методология Microsoft, которая предлагает разработчикам способ манипулировать данными с использованием краткого, но выразительного синтаксиса. Это достигается путем внедрения языков программирования на основе Microsoft .NET с возможностью делать формальные запросы. Он является частью C # и может быть импортирован как библиотека на других языках.",
      "Это набор технологий, основанных на интеграции запросов непосредственно в язык программирования. Это позволяет выполнять запросы к различным источникам данных, таким как коллекции в памяти, базы данных SQL, XML документы, используя одинаковый синтаксис запросов. Преимуществами LINQ являются универсальность, упрощение кода и повышение его читабельности."
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое отложенное выполнение и немедленное выполнение в LINQ. Приведите примеры",
    "a": [
      "В LINQ  отложенное выполнение  означает, что запрос не выполняется в указанное время. В частности, это достигается путем присвоения запроса переменной. При этом определение запроса сохраняется в переменной, но запрос не выполняется до тех пор, пока переменная запроса не будет итерирована. Например:",
      "В LINQ  отложенное выполнение  означает, что запрос не выполняется в указанное время. В частности, это достигается путем присвоения запроса переменной. При этом определение запроса сохраняется в переменной, но запрос не выполняется до тех пор, пока переменная запроса не будет итерирована. Например:",
      "Немедленное выполнение  запроса полезно, например, если база данных часто обновляется, и в логике программы важно, чтобы результаты, к которым обращаются, были возвращены в той точке вашего кода, где был задан запрос. Немедленное выполнение часто вызывается с помощью таких методов, как Average ,  Sum ,  Count ,  List ,  ToList  или  ToArray . Например:",
      "Многопоточность",
      "Когда Следует Использовать Многопоточность В C#, А Когда Следует Избегать? Многопоточность, часто называемая многопоточностью, представляет собой эффективный подход к увеличению скорости программы, в которой одновременно выполняются многочисленные действия. Это позволяет различным потокам выполняться независимо друг от друга, а не ждать завершения предыдущего шага. Это позволяет увеличить темп программы."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Пожалуйста, Объясните Пул Потоков В C#.",
    "a": [
      "В C# пул потоков — это набор потоков. Эти потоки используются для выполнения задач, не мешая функциональности основного потока. Поток в пуле потоков возвращается в пул потоков после завершения работы.",
      "Класс System содержит классы, которые обрабатывают поток в пуле потоков и его действия. Резьба. ThreadPool — это пространство имен."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Подробно Опишите Метод Dispose Of C#.",
    "a": [
      "Функция disposeof() освобождает неиспользуемые ресурсы объекта. Неиспользуемые ресурсы, такие как файлы, подключения к данным и т. д. Эта функция указана в интерфейсе IDisposable, который реализуется классом путем объявления тела интерфейса IDisposable.",
      "Функция dispose не вызывается автоматически; программист должен реализовать его вручную для эффективного использования ресурсов."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Чем new отличается от override?",
    "a": [
      "override переопределяет virtual или abstract метод базового класса и участвует в полиморфизме.",
      "new скрывает член базового класса, но не переопределяет его. Какой метод будет вызван, зависит от compile-time типа переменной.",
      "Если ожидается полиморфное поведение через ссылку на базовый тип, нужен virtual/override.",
      "new обычно используют редко, потому что он легко делает поведение неочевидным."
    ],
    "code": "class Base\n{\n    public virtual string Name() => \"Base\";\n}\n\nclass Child : Base\n{\n    public override string Name() => \"Child\";\n}\n\nBase item = new Child();\nConsole.WriteLine(item.Name()); // Child"
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Когда объект удаляется сборщиком мусора?",
    "a": [
      "Объект удаляется сборщиком мусора, когда на него не остается ссылок."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "В чем разница между методами Finalize() и Dispose()?",
    "a": [
      "Dispose()  вызывается, когда мы хотим, чтобы объект освободил вместе с собой любые неуправляемые ресурсы. С другой стороны,  Finalize()  используется для той же цели, но не обеспечивает сбор мусора объекта.",
      {
        "type": "table",
        "headers": [
          "Критерий",
          "Dispose()",
          "Finalize()"
        ],
        "rows": [
          [
            "Кто вызывает",
            "Код пользователя: явно, через using или await using",
            "CLR/GC автоматически перед удалением объекта"
          ],
          [
            "Когда вызывается",
            "Детерминированно: в понятный момент, который контролирует программист",
            "Недетерминированно: когда GC решит финализировать объект"
          ],
          [
            "Назначение",
            "Освободить управляемые и неуправляемые ресурсы по IDisposable-паттерну",
            "Подстраховать освобождение неуправляемых ресурсов, если Dispose не вызвали"
          ],
          [
            "Производительность",
            "Обычно быстрее и предсказуемее",
            "Дороже: объект попадает в очередь финализации и живет дольше"
          ],
          [
            "Доступность",
            "Публичный метод интерфейса IDisposable",
            "Защищенный финализатор деструктора класса, напрямую не вызывается"
          ],
          [
            "Типичное использование",
            "Файлы, сокеты, подключения, транзакции, объекты с Dispose",
            "Только для классов, которые напрямую владеют неуправляемыми ресурсами"
          ]
        ]
      },
      "Dispose - обеспечивает явный контроль над ресурсами, используемыми объектом, а Finalize - неявный, используемый сборщиком мусора.",
      "Используются для освобождения ресурсов. Применяя метод Dispose, вы должны обеспечить неявную очистку методом Finalize. Если программисту не удалось вызвать метод Dispose, использование метода Finalize предотвращает постоянную утечку ресурсов."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое сериализация? Какие есть виды?",
    "a": [
      "Когда мы хотим передать объект через сеть, нам необходимо преобразовать объект в поток байтов. Процесс преобразования объекта в поток байтов называется сериализацией. Чтобы объект можно было сериализовать, он должен реализовывать интерфейс ISerialize. Десериализация — это обратный процесс создания объекта из потока байтов.",
      "Для передачи по сети из элемента необходимо создать поток байтов. Сериализация — это преобразование элемента в поток байтов. Интерфейс Serialize должен быть реализован, чтобы элемент можно было сериализовать. Противоположность построения объекта из потока байтов называется десериализацией."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "как получить private поле?",
    "a": [
      "Private поле можно получить через reflection, но это обычно признак обхода инкапсуляции.",
      "Reflection используют в тестовых инструментах, сериализаторах, ORM, DI-контейнерах и диагностике, но в обычной бизнес-логике лучше добавить явный публичный или internal API.",
      "Для доступа нужно получить Type, затем FieldInfo с BindingFlags.NonPublic и BindingFlags.Instance или Static.",
      "Такой код хрупкий: переименование поля сломает его во время выполнения, а не на этапе компиляции."
    ],
    "code": "var field = typeof(User).GetField(\n    \"_passwordHash\",\n    BindingFlags.Instance | BindingFlags.NonPublic);\n\nvar value = field?.GetValue(user);"
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Оптимизация запросов",
    "a": [
      "Оптимизация запроса начинается с измерения: нужно посмотреть actual execution plan, время выполнения, количество прочитанных строк и используемые индексы.",
      "Частые шаги: убрать SELECT *, добавить подходящий индекс, переписать плохой JOIN или подзапрос, сократить объем данных раньше, исправить N+1 и пагинацию через большой OFFSET.",
      "Важно проверять статистику и кардинальность: если оптимизатор неверно оценивает количество строк, он может выбрать плохой план.",
      "Не стоит оптимизировать вслепую. Сначала фиксируют медленный запрос и нагрузку, затем меняют одну вещь и сравнивают результат."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Парсирование",
    "a": [
      "Парсирование - это преобразование строки или потока данных в структурированное значение: число, дату, объект, XML/JSON-документ или команду.",
      "В C# для простых типов есть Parse и TryParse. TryParse безопаснее для пользовательского ввода, потому что не бросает исключение при неверном формате.",
      "Для дат, чисел и decimal важно учитывать CultureInfo, иначе точка, запятая или формат даты могут интерпретироваться по-разному.",
      "Для JSON обычно используют System.Text.Json или Newtonsoft.Json, а не ручную обработку строк."
    ],
    "code": "if (int.TryParse(input, out var id))\n{\n    Console.WriteLine(id);\n}"
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Чем табличные переменные отличаются от временных?",
    "a": [
      "В SQL Server временная таблица #Temp создается в tempdb и по поведению ближе к обычной таблице: для нее можно создавать индексы и статистику.",
      "Табличная переменная @Table тоже хранится через tempdb, но исторически имела более слабую статистику, из-за чего оптимизатор мог плохо оценивать количество строк.",
      "Временные таблицы обычно лучше для больших промежуточных наборов и сложных join-ов. Табличные переменные удобны для маленьких наборов данных.",
      "Выбор зависит от объема данных, версии SQL Server, плана запроса и того, нужны ли индексы/статистика."
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое SQL инъекции?",
    "a": [
      "Использовать параметры, а не одну строку"
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое deadlock?",
    "a": [
      "Deadlock - это взаимная блокировка, когда две или больше транзакции держат ресурсы и ждут ресурсы друг друга по кругу.",
      "Например, первая транзакция обновила Order и ждет Customer, а вторая обновила Customer и ждет Order.",
      "База обычно выбирает одну транзакцию жертвой, откатывает ее и возвращает ошибку deadlock.",
      "Снижают риск одинаковым порядком доступа к таблицам, короткими транзакциями, подходящими индексами и retry-логикой на стороне приложения."
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Middle",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое CTE",
    "a": [
      "CTE, Common Table Expression, - это именованное временное выражение внутри одного SQL-запроса.",
      "CTE объявляется через WITH и делает сложный запрос читабельнее: можно разбить его на логические шаги.",
      "CTE живет только в рамках следующего SELECT/INSERT/UPDATE/DELETE и не создает постоянную таблицу.",
      "Рекурсивные CTE используют для деревьев и иерархий, например категорий или организационной структуры."
    ],
    "code": "with paid_orders as (\n    select CustomerId, TotalAmount\n    from Orders\n    where Status = 'Paid'\n)\nselect CustomerId, sum(TotalAmount) as Revenue\nfrom paid_orders\ngroup by CustomerId;"
  },
  {
    "topic": "Базы данных",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое Entity Framework в C#?",
    "a": [
      "Опишите Entity Framework как Object-Relational Mapping (ORM) фреймворк, упрощающий доступ и манипуляцию базами данных. Объясните, что он даёт разработчикам возможность работать с базами данных, используя принципы ООП, и предоставляет такие функции, как автоматический маппинг, поддержка LINQ и отслеживание изменений.",
      "Пример ответа:  «Entity Framework — это ORM-фреймворк, созданный Microsoft. Он позволяет разработчикам работать с базами данных с помощью принципов ООП вместо написания необработанных SQL запросов. Entity Framework автоматически сопоставляет таблицы базы данных с классами и даёт такие функции, как поддержка LINQ, отслеживание изменений и CRUD операции. Он упрощает доступ и изменение баз данных в приложениях C#».",
      "На что обращают внимание:  на кандидатов, которые могут дать точное и полное объяснение Entity Framework, включая его назначение, главные особенности и преимущества доступа и управления базами данных."
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое секционирование? Отличие от сегментирования?",
    "a": [
      "Секционирование  ( англ.   partitioning ) — разделение хранимых объектов  баз данных  (таких как  таблиц ,  индексов ,  материализованных представлений ) на отдельные части с раздельными параметрами физического хранения. Используется в целях повышения управляемости, производительности и доступности для больших баз данных.",
      "Возможные критерии разделения данных, используемые при секционировании — по предопределённым диапазонам значений, по спискам значений, при помощи значений  хеш-функций ; в некоторых случаях используются другие варианты. Под  композитными  (составными) критериями разделения понимают последовательно применённые критерии разных типов.",
      "В отличие от  сегментирования , где каждый сегмент управляется отдельным экземпляром СУБД, и используются средства координации между ними (что позволяет  распределить  базу данных на несколько вычислительных узлов), при секционировании доступ ко всем секциям осуществляется из единого экземпляра СУБД (или симметрично из любого экземпляра кластерной СУБД, такого, как  Oracle RAC ).",
      "быстро и эффективно переносить подмножества данных и обращаться к ним, сохраняя при этом целостность набора данных;",
      "Операции обслуживания можно выполнять быстрее с одной или несколькими секциями;",
      "Можно повысить скорость выполнения запросов в зависимости от запросов, которые часто выполняются в вашей конфигурации оборудования."
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое оконные функции?",
    "a": [
      "Оконная функция в SQL — это специальный тип функции, которая выполняет вычисления по набору строк, называемому \"окном\", и возвращает результат для каждой строки этого набора. В отличие от агрегатных функций (например, SUM , COUNT , AVG ), которые возвращают одну строку на группу данных, оконные функции могут возвращать результат для каждой строки, не уменьшая количество строк в выводе.",
      "Основные свойства оконных функций:",
      "Работают с окнами данных : Они вычисляют значения по \"окну\" строк, которое задается при помощи оператора OVER() .",
      "Не группируют данные : В отличие от агрегатных функций с GROUP BY , оконные функции не объединяют строки в группы. Они возвращают результат для каждой строки исходного набора данных.",
      "Могут использоваться с различными функциями : Это могут быть агрегатные функции ( SUM , AVG , COUNT , MAX , MIN ), функции ранжирования ( ROW_NUMBER , RANK , DENSE_RANK ), а также функции, работающие с соседними строками ( LAG , LEAD ).",
      "Синтаксис оконной функции:",
      "Функция — это любая оконная функция, например, SUM , ROW_NUMBER , RANK и т.д.",
      "PARTITION BY — позволяет разделить данные на подгруппы (окна). Функция применяется отдельно для каждой такой подгруппы.",
      "ORDER BY — указывает порядок строк внутри каждого окна.",
      "ROWS/RANGE — позволяет указать диапазон строк для расчёта (например, можно ограничить окно 5 предыдущими и 5 последующими строками).",
      "Примеры оконных функций",
      "1. Нумерация строк (ROW_NUMBER)",
      "Предположим, у нас есть таблица Employees со столбцами EmployeeID , Department и Salary . Мы хотим присвоить каждой строке уникальный номер, отсортировав сотрудников по зарплате в каждом отделе.",
      "Здесь ROW_NUMBER() присваивает каждой строке уникальный порядковый номер в зависимости от значения столбца Salary , отдельно для каждого отдела ( PARTITION BY Department ).",
      "2. Накопительная сумма (SUM)",
      "Мы можем использовать оконную функцию SUM для подсчета промежуточной суммы для каждой строки. Вот пример, в котором мы накапливаем сумму всех заказов до каждой строки, отсортированных по дате:",
      "Здесь SUM(Amount) вычисляет промежуточную сумму заказов на каждую дату.",
      "3. Определение ранга (RANK, DENSE_RANK)",
      "Иногда нужно не просто пронумеровать строки, а определить ранг (положение) строки в наборе данных на основе определенного критерия. Например, мы хотим узнать, какое место по зарплате занимает каждый сотрудник в компании:",
      "Здесь RANK() присваивает каждой строке ранг в соответствии с зарплатой ( Salary DESC ). Если зарплаты повторяются, RANK() оставит \"пустые\" ранги для следующих строк (например, если две строки разделяют первое место, следующая получит ранг 3). В отличие от RANK , функция DENSE_RANK() присваивает последовательные ранги без пропусков.",
      "4. LAG и LEAD (доступ к предыдущим и последующим строкам)",
      "Функции LAG и LEAD позволяют получить доступ к значению из предыдущей или следующей строки относительно текущей строки.",
      "LAG возвращает значение из предыдущей строки.",
      "LEAD возвращает значение из следующей строки.",
      "Здесь для каждой строки будет выведена сумма предыдущего заказа и следующего заказа.",
      "Когда использовать оконные функции?",
      "Промежуточные итоги : Для вычисления накапливающихся значений (например, накопительная сумма).",
      "Ранжирование строк : Для получения порядкового номера строки в наборе данных (например, нумерация или ранжирование).",
      "Доступ к соседним строкам : Для анализа данных, расположенных рядом с текущей строкой (например, сравнение с предыдущим/следующим значением).",
      "Анализ подгрупп : Для выполнения вычислений в рамках каждой подгруппы данных (например, расчеты внутри каждого отдела).",
      "Пример использования всех основных функций:",
      "Это запрос:",
      "Считает накопительную сумму зарплат по отделу ( SUM ).",
      "Присваивает ранг зарплатам в каждом отделе ( RANK ).",
      "Показывает предыдущую зарплату относительно текущей для каждого сотрудника ( LAG ).",
      "Заключение",
      "Оконные функции — это мощный инструмент в SQL, который позволяет выполнять сложные расчеты по строкам без их группировки. Они дают возможность вычислять промежуточные итоги, ранжировать строки, работать с соседними строками и выполнять другие операции, которые были бы невозможны с использованием обычных агрегатных функций."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое пул объектов в .NET?",
    "a": [
      "Пул объектов — это контейнер, содержащий объекты, готовые к использованию. Он отслеживает объект, который используется в данный момент, общее количество объектов в пуле. Это уменьшает накладные расходы на создание и повторное создание объектов."
    ]
  },
  {
    "topic": "Паттерны проектирования",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Singleton",
    "a": [
      "Singleton - порождающий паттерн, который гарантирует, что у класса есть только один экземпляр, и предоставляет глобальную точку доступа к нему.",
      "Его используют для объектов, которые логически единственные: конфигурация, registry, shared cache, clock/test fixture. Но в приложениях с DI часто вместо ручного Singleton выбирают singleton lifetime в контейнере.",
      "Главный риск - скрытые глобальные зависимости, сложное тестирование и проблемы с потокобезопасностью при ленивой инициализации.",
      "Если объект хранит mutable-состояние, singleton может стать источником race condition и трудно воспроизводимых багов."
    ]
  },
  {
    "topic": "Паттерны проектирования",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Dependency injection",
    "a": [
      "Внедрение зависимостей (Dependency Injection, сокращенно DI) - это паттерн программирования, который предоставляет способ управления зависимостями в приложении. Этот паттерн используется для уменьшения связанности (coupling) между компонентами, улучшения тестируемости кода и облегчения сопровождения приложения.",
      "Основная идея DI заключается в том, чтобы передавать зависимости вместо того, чтобы создавать их внутри компонента. Это может быть достигнуто различными способами, такими как конструкторы, методы или свойства. Примеры DI могут включать в себя внедрение зависимостей через конструктор (Constructor Injection), методы (Method Injection) или свойства (Property Injection).",
      "Dependency injection (DI) или внедрение зависимостей представляет механизм, который позволяет сделать взаимодействующие в приложении объекты слабосвязанными. Такие объекты связаны между собой через абстракции, например, через интерфейсы, что делает всю систему более гибкой, более адаптируемой и расширяемой.",
      "Пример конструкторского внедрения зависимостей на языке C#:",
      "Пример внедрения зависимостей через метод:"
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Middle",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Как реализовать generic action в WebAPI?",
    "a": [
      "Это невозможно, поскольку среда выполнения  WebAPI  должна знать имя и параметры методов заранее."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое веб-служба .NET?",
    "a": [
      "Веб-сервисы - это повторно используемые компоненты, которые позволяют разработчикам публиковать функцию приложения через Интернет, чтобы сделать его доступным и напрямую взаимодействовать с другими приложениями и объектами в нем. Веб-службы взаимодействуют с помощью стандартных веб-протоколов и форматов данных, включая HTTP, XML и SOAP, что позволяет им подключаться между различными платформами и языками программирования. ASP.NET предоставляет простой способ разработки веб-служб. .NET Framework предоставляет встроенные классы для создания и использования веб-служб."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Когда следует использовать .NET Web Forms вместо ASP.NET MVC?",
    "a": [
      "Традиционно .NET Framework был основан на веб-формах. По сути, это была попытка создать веб-службы с использованием существующих инструментов Microsoft Visual Studio Tools, не заставляя разработчиков изучать новые языки сценариев. Веб-формы по-прежнему позволяют разработчикам создавать быстрые и простые приложения, а некоторые устаревшие системы могут по-прежнему работать как веб-формы.",
      "Однако ASP.NET MVC становится стандартом для современных разработчиков. На собеседовании по .NET сильный кандидат должен быть в состоянии выделить преимущества архитектурного шаблона модель-представление-контроллер (MVC). Наиболее важной особенностью MVC является то, что он позволяет разбивать приложения на дискретные модели, представления и контроллеры, что значительно упрощает их тестирование во время разработки."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое данные JSON и как разработчики .NET могут работать с JSON?",
    "a": [
      "JSON (объектная нотация JavaScript) предоставляет разработчикам возможность упорядочивать и хранить данные, чтобы их было легко получить доступ и прочитать. JSON важен для разработчиков, поскольку он позволяет им управлять потоками JSON с других сайтов и загружать их быстрее и проще, чем через каналы SML / RSS. Json.NET предоставляет разработчикам .NET возможность определять классы, которые анализируют объекты и массивы из текста JSON. Вы также можете использовать Json.NET , если вам нужно сериализовать типы значений в текст JSON. Json.NET работает на .NET2, .NET3 и .NET4."
    ]
  },
  {
    "topic": "C#",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "В чем разница между .NET и Laravel?",
    "a": [
      "Это один из самых простых вопросов на собеседовании по .NET, который вы можете задать. Большинство веб-разработчиков, по крайней мере, знакомы с альтернативными фреймворками, такими как Laravel, и смогут обсудить некоторые различия между этими платформами и .NET. Этот разговор позволит вам копнуть и выяснить, в чем заключаются интересы кандидатов и как они видят роль разработчика .NET. Например, они могут сосредоточиться на:",
      "Языки (например, поддержка C # в .NET по сравнению с поддержкой PHP в Laravel)",
      "Безопасность",
      "Интеграция .NET с Visual Studio",
      "Сторонние библиотеки",
      "Поддержка сообщества разработчиков ПО с открытым исходным кодом"
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Senior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Идентификация, аутентификация, авторизация: чем они различаются",
    "a": [
      "Идентификация  используется для определения, существует ли конкретный пользователь в системе. Проводится, например, по номеру телефона или логину.",
      "Аутентификация  — это процесс подтверждения права на доступ с помощью ввода пароля, пин-кода, использования биометрических данных и других способов.",
      "Авторизация  определяет набор привилегий и прав, доступных конкретному пользователю. Например, открывает доступ к просмотру и отправке электронных писем.",
      "Идентификация  — это процесс, когда информационная система, например социальная сеть или интернет-магазин, определяет, существует конкретный пользователь или нет. Делает она это с помощью идентификатора.",
      "Идентификатором может быть логин, электронная почта, номер телефона или другой признак, который есть только у одного пользователя. Идентификатор позволяет сайту или приложению отличить конкретного человека от других людей.",
      "Аутентификация  — это процесс, когда пользователь вводит ключ, например пароль или пин-код, подтверждая своё право на доступ к той или иной учётной записи и хранящейся в ней информации.",
      "Аутентификация бывает одно-, двух- и трёхфакторной.",
      "Однофакторная аутентификация  требует подтверждения только одним способом — например, с помощью пароля. Она встречается чаще всего.",
      "Двухфакторная аутентификация  используется в системах, которые хранят важные или личные данные. Например, в банковских приложениях или в социальных сетях. При входе в соцсеть у пользователя могут попросить не только пароль, но и другую информацию — код из СМС или биометрические данные.",
      "В системах с повышенными требованиями к безопасности — например, в банковской сфере — встречается  трёхфакторная аутентификация . Третьим фактором, позволяющим подтвердить личность, могут быть электронные ключи доступа. Электронный ключ хранится на специальном USB-накопителе и подключается в момент подтверждения доступа.",
      "Авторизация  — это процесс присвоения учётной записи положенных ей привилегий.",
      "Другая задача авторизации — защищать систему от изменений со стороны пользователей, которые не должны влиять на её работу. Например, в компаниях часто нельзя самостоятельно установить программное обеспечение на рабочий компьютер."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "В чем отличие между GET и POST",
    "a": [
      "GET предназначен для получения ресурса и должен быть безопасным: он не должен менять состояние сервера.",
      "POST обычно используют для создания ресурса или запуска операции, которая меняет состояние.",
      "Параметры GET часто передаются в query string и могут кешироваться, попадать в историю браузера и логи. Тело POST передается в body, но это не делает его автоматически безопасным без HTTPS.",
      "GET должен быть идемпотентным и безопасным, POST не обязан быть идемпотентным. Для обновления часто используют PUT/PATCH, для удаления - DELETE."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое модульное тестирование и как его провести в C#?",
    "a": [
      "Определите модульное тестирование как метод изолированного тестирования отдельных модулей или компонентов кода. Объясните, что в C# модульное тестирование можно провести с помощью таких фреймворков как NUnit или MSTest, где пишутся тестовые методы для проверки ожидаемого поведения кода.",
      "Пример ответа:  «Модульное тестирование — это техника тестирования, где изолированно тестируются отдельные модули или компоненты кода для обеспечения корректного функционирования. В C# модульное тестирование проводится с помощью таких фреймворков, как NUnit или MSTest. Пишутся тестовые методы, выполняющие нужные части кода и подтверждающие, что получено ожидаемое поведение. Модульное тестирование помогает раньше идентифицировать баги, улучшает качество кода и содействует сопровождаемости».",
      "На что обращают внимание:  на кандидатов, которые могут объяснить концепцию модульного тестирования, указать популярные фреймворки и подчеркнуть пользу модульного тестирования в разработке ПО."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое разработка через тестирование (TDD)?",
    "a": [
      "Опишите разработку через тестирование как подход к разработке, где тесты пишутся до написания самого кода. Объясните, что TDD помогает улучшить дизайн и реализацию кода, повышает его качество и гарантирует тестовое покрытие.",
      "Пример ответа:  «Разработка через тестирование (TDD) — подход к разработке, в котором тесты пишутся до написания кода. При следовании TDD разработчики сначала пишут тесты, определяющие ожидаемое поведение кода. Затем они пишут код, удовлетворяющий этим тестам. TDD помогает улучшить дизайн и реализацию кода, повышает его качество и гарантирует полное тестовое покрытие. Данный подход продвигает цикл тестирования, написания кода и его переработки, что приводит к более чистому и надежному коду».",
      "На что обращают внимание:  на кандидатов, которые могут дать понятное и полное определение разработки через тестирование, делая упор на её итеративность, пользу для качества кода и важность написания тестов до кода."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое Unit-тестирование?",
    "a": [
      "Unit-тестирование - это проверка маленькой единицы кода в изоляции: метода, класса, функции или use case.",
      "Хороший unit-тест быстрый, детерминированный и не зависит от базы данных, сети, файловой системы или внешних сервисов.",
      "Зависимости обычно заменяют fake, stub или mock объектами, чтобы тест проверял именно поведение выбранного кода.",
      "Unit-тесты помогают быстро ловить регрессии и документируют ожидаемое поведение, но не заменяют интеграционные и end-to-end тесты."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Что такое интеграционное тестирование?",
    "a": [
      "Интеграционное тестирование проверяет взаимодействие нескольких компонентов системы вместе.",
      "Например, API + база данных, repository + ORM, сервис + брокер сообщений или несколько модулей приложения.",
      "Такие тесты медленнее unit-тестов, но находят ошибки конфигурации, миграций, SQL-запросов, сериализации и контрактов между компонентами.",
      "Для надежности интеграционных тестов часто используют отдельную тестовую БД, Docker/Testcontainers, откат транзакций или пересоздание схемы перед запуском."
    ]
  },
  {
    "topic": "Базы данных",
    "level": "Junior",
    "type": "Теория",
    "tags": [
      "imported",
      "theory"
    ],
    "q": "Отличие между IQueryable and IEnumerable ?",
    "a": [
      "Основное отличие между этими интерфейсами в том, что  IEnumerable  работает со всем массивом данных, а  IQueryable  с отфильтрованным.  IEnumerable  получает все данные на стороне сервера и загружает их в память а затем позволяет сделать фильтрацию по данным из памяти. Когда делается запрос к базе данных,  IQueryable  выполняет запрос на серверной стороне и в запросе применяет фильтрацию.",
      "Когда что использовать?",
      "IEnumerable",
      "IEnumerable может двигаться только вперед по коллекции, он не может идти назад",
      "Хорошо подходит для работы с данными в памяти (списки, массивы)",
      "Подходит для LINQ to Object и LINQ to XML",
      "Поддерживает отложенное выполнение (Lazy Evaluation)",
      "Не поддерживает произвольные запросы",
      "Не поддерживает ленивую загрузку (lazy loading)",
      "Код на C#",
      "Сгенерированный SQL",
      "IQueryable может двигаться только вперед по коллекции, он не может идти назад",
      "IQueryable лучше работает с запросами к базе данных (вне памяти)",
      "Подходит для LINQ to SQL",
      "Поддерживает произвольные запросы (используя CreateQuery и метод Execute)",
      "Методы расширения, работающие с IQueryable принимают объекты выражения (expression tree)"
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Junior",
    "tags": [
      "use case",
      "application layer"
    ],
    "q": "Что такое use case в application layer?",
    "a": [
      "Use case - это конкретный сценарий приложения: создать заказ, подтвердить email, отменить платеж, изменить цену.",
      "Он координирует доменные объекты, репозитории, транзакции, внешние сервисы и публикацию событий. При этом бизнес-инварианты лучше оставлять в доменной модели.",
      "Use case не должен превращаться в огромный God Service. Если внутри много разных сценариев, их стоит разделить на отдельные command/query handlers.",
      "Хороший use case легко прочитать сверху вниз: загрузить данные, проверить права, выполнить действие, сохранить, вернуть результат."
    ],
    "code": "public sealed class CancelOrderHandler\n{\n    public async Task HandleAsync(CancelOrder command, CancellationToken ct)\n    {\n        var order = await orders.GetAsync(command.OrderId, ct);\n        order.Cancel(command.Reason);\n        await unitOfWork.SaveChangesAsync(ct);\n    }\n}"
  },
  {
    "topic": "Архитектура",
    "level": "Junior",
    "tags": [
      "repository"
    ],
    "q": "Для чего нужен Repository pattern и когда он лишний?",
    "a": [
      "Repository прячет детали хранения и дает приложению коллекционно-похожий интерфейс для работы с aggregate или сущностями.",
      "Он полезен, когда доменная логика не должна зависеть от ORM, SQL-запросов или конкретной схемы хранения.",
      "Но если приложение является простым CRUD поверх EF Core, абстракция IRepository<T> часто только дублирует DbSet и ухудшает доступ к возможностям ORM.",
      "Практичный подход: делать специализированные репозитории под aggregates или сложные запросы, а не универсальный generic repository на все случаи."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Junior",
    "tags": [
      "configuration"
    ],
    "q": "Как правильно работать с конфигурацией приложения?",
    "a": [
      "Конфигурация должна приходить из окружения: appsettings, переменные среды, secret storage, параметры деплоя. Нельзя хардкодить connection string и секреты в коде.",
      "В .NET удобно использовать Options pattern: класс настроек биндинится из конфигурации и валидируется при старте.",
      "Настройки стоит разделять на обычные параметры и секреты. Секреты требуют отдельного хранения, ограничения доступа и ротации.",
      "Если настройка критична, приложение должно падать на старте с понятной ошибкой, а не ломаться через час в случайном запросе."
    ],
    "code": "services\n    .AddOptions<PaymentsOptions>()\n    .BindConfiguration(\"Payments\")\n    .Validate(o => Uri.IsWellFormedUriString(o.BaseUrl, UriKind.Absolute))\n    .ValidateOnStart();"
  },
  {
    "topic": "Архитектура",
    "level": "Middle",
    "tags": [
      "contract tests"
    ],
    "q": "Что такое contract tests между сервисами?",
    "a": [
      "Contract tests проверяют, что поставщик API и потребитель одинаково понимают контракт: URL, поля, типы, обязательность, статусы ошибок.",
      "Они полезны, когда сервисы деплоятся независимо. Unit-тест потребителя с моками может проходить, даже если реальный provider уже изменил формат ответа.",
      "Контрактные тесты не заменяют интеграционные и E2E, но ловят класс ошибок несовместимости раньше и дешевле.",
      "Для событий контрактом является schema сообщения. Важно проверять backward/forward compatibility при добавлении и изменении полей."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Middle",
    "tags": [
      "feature flags"
    ],
    "q": "Зачем нужны feature flags?",
    "a": [
      "Feature flag отделяет деплой кода от включения функциональности. Код можно выкатить заранее, а включать постепенно для команды, процента пользователей или конкретного tenant.",
      "Это снижает риск релиза: если новая логика ломается, флаг можно выключить быстрее, чем делать rollback всего приложения.",
      "Флаги требуют дисциплины. Временные флаги нужно удалять, иначе код превращается в набор старых веток и сложных комбинаций.",
      "Флаг не должен скрывать необходимость миграций, совместимых контрактов и тестирования обеих веток."
    ],
    "code": "if (featureFlags.IsEnabled(\"NewPricing\", tenantId))\n{\n    return newPricing.Calculate(order);\n}\n\nreturn oldPricing.Calculate(order);"
  },
  {
    "topic": "Архитектура",
    "level": "Middle",
    "tags": [
      "rate limiting",
      "throttling"
    ],
    "q": "Чем rate limiting отличается от throttling?",
    "a": [
      "Rate limiting ограничивает количество запросов за период: например, 100 запросов в минуту на пользователя или API key.",
      "Throttling шире: система может замедлять или отклонять работу при перегрузке, чтобы сохранить стабильность для всех.",
      "Эти механизмы защищают от злоупотреблений, случайных циклов клиента, ботов и каскадной деградации зависимостей.",
      "В ответах API важно возвращать понятный статус, например 429 Too Many Requests, и по возможности Retry-After."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Middle",
    "tags": [
      "health checks"
    ],
    "q": "Какие бывают health checks и как их не испортить?",
    "a": [
      "Liveness показывает, жив ли процесс. Readiness показывает, готов ли сервис принимать трафик. Startup check может показывать, завершилась ли инициализация.",
      "Liveness не должен зависеть от внешней БД или соседнего сервиса, иначе orchestrator может перезапускать здоровый процесс из-за чужой аварии.",
      "Readiness может проверять критичные зависимости, потому что если сервис не может работать без БД, трафик на него лучше временно не слать.",
      "Health check должен быть быстрым и дешевым. Нельзя выполнять тяжелые запросы или создавать нагрузку на dependency каждые несколько секунд."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Senior",
    "tags": [
      "backpressure"
    ],
    "q": "Что такое backpressure?",
    "a": [
      "Backpressure - механизм, с помощью которого перегруженный потребитель сообщает производителю: замедлись, подожди или получи отказ.",
      "Без backpressure очередь, память или latency могут расти бесконечно, пока система не упадет целиком.",
      "Примеры: bounded queue, лимит параллелизма, 429/503 ответы, consumer lag alerts, circuit breaker, отказ принимать новые задачи при заполненной очереди.",
      "Важно проектировать поведение при перегрузке заранее: какие операции можно отложить, какие отклонить, а какие должны пройти любой ценой."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Senior",
    "tags": [
      "eventual consistency",
      "UX"
    ],
    "q": "Как объяснить eventual consistency продуктовой команде?",
    "a": [
      "Eventual consistency означает, что разные части системы могут некоторое время видеть разные версии данных, но позже они сойдутся к одному состоянию.",
      "Для пользователя это может выглядеть как задержка: заказ создан, но в отчете появился через несколько секунд. Это нормально только если бизнес принимает такую задержку.",
      "Архитектурно нужно явно определить SLA свежести: миллисекунды, секунды, минуты. Также нужно показать UI-состояния: “обрабатывается”, “обновится позже”, “последнее обновление”.",
      "Не все процессы можно делать eventually consistent. Права доступа, баланс денег и лимиты часто требуют сильной консистентности или специальных защит."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Senior",
    "tags": [
      "data ownership"
    ],
    "q": "Почему сервис не должен напрямую читать чужую базу?",
    "a": [
      "База данных сервиса - это его внутренняя деталь. Если другие сервисы читают ее напрямую, схема становится публичным контрактом без версионирования.",
      "Это ломает независимые изменения: владелец данных не может переименовать колонку, изменить нормализацию или разделить таблицу без согласования со всеми читателями.",
      "Правильные варианты: API, события, read model, data product или специально опубликованная витрина с контрактом.",
      "Исключения бывают для аналитики и миграций, но они должны быть осознанными, ограниченными и не превращаться в runtime-зависимость критичного пути."
    ]
  },
  {
    "topic": "Архитектура",
    "level": "Senior",
    "tags": [
      "cost",
      "architecture tradeoffs"
    ],
    "q": "Как учитывать стоимость архитектурного решения?",
    "a": [
      "Архитектура оценивается не только по технической красоте, но и по стоимости разработки, эксплуатации, обучения команды, мониторинга и будущих изменений.",
      "Например, микросервисы могут дать независимое масштабирование, но потребуют CI/CD, observability, on-call зрелости, контрактов, сетевой безопасности и работы с distributed consistency.",
      "Хороший senior-инженер умеет сказать: для текущей нагрузки достаточно индекса и кеша, а не нового кластера и трех сервисов.",
      "Полезный вопрос: какую конкретную проблему решает это решение, как мы измерим успех, и что будет самым дешевым обратимым шагом?"
    ]
  },
  {
    "topic": "Паттерны проектирования",
    "level": "Junior",
    "tags": [
      "Singleton",
      "creational",
      "DI"
    ],
    "q": "Что такое Singleton и почему его часто заменяют DI-контейнером?",
    "a": [
      "Singleton гарантирует, что у класса есть только один экземпляр, и дает глобальную точку доступа к нему. Классический пример - объект конфигурации, clock, кеш справочников или registry.",
      "Проблема классического Singleton в том, что он превращается в глобальное состояние. Такой код сложнее тестировать, сложнее контролировать lifetime и сложнее использовать в параллельных тестах.",
      "В современных .NET-приложениях чаще используют DI lifetime Singleton: контейнер создает один экземпляр и сам передает его зависимым классам. Это сохраняет контроль над зависимостями и упрощает тестирование.",
      "Важно: Singleton должен быть потокобезопасным. Если внутри есть изменяемое состояние, нужны lock-и, concurrent-коллекции или immutable-подход."
    ],
    "code": "public interface IClock\n{\n    DateTime UtcNow { get; }\n}\n\npublic sealed class SystemClock : IClock\n{\n    public DateTime UtcNow => DateTime.UtcNow;\n}\n\n// Один экземпляр на все приложение, но без ручного глобального Singleton.\nservices.AddSingleton<IClock, SystemClock>();"
  },
  {
    "topic": "Паттерны проектирования",
    "level": "Junior",
    "tags": [
      "Factory Method",
      "creational"
    ],
    "q": "Что такое Factory Method?",
    "a": [
      "Factory Method выносит создание объекта в отдельный метод, чтобы вызывающий код не знал конкретный класс или сложные правила создания.",
      "Паттерн полезен, когда тип создаваемого объекта зависит от входных данных, конфигурации, tenant-а, типа платежа или бизнес-правила.",
      "Вместо scattered new по всему коду появляется одно место, где сосредоточена логика выбора реализации. Это упрощает изменение и тестирование.",
      "Не стоит создавать фабрику для каждого простого new. Если конструктор очевиден и не скрывает выбора, фабрика может быть лишней."
    ],
    "code": "public interface IDiscountPolicy\n{\n    decimal Apply(decimal amount);\n}\n\npublic sealed class VipDiscountPolicy : IDiscountPolicy\n{\n    public decimal Apply(decimal amount) => amount * 0.85m;\n}\n\npublic sealed class RegularDiscountPolicy : IDiscountPolicy\n{\n    public decimal Apply(decimal amount) => amount;\n}\n\npublic static class DiscountPolicyFactory\n{\n    public static IDiscountPolicy Create(Customer customer)\n    {\n        return customer.IsVip\n            ? new VipDiscountPolicy()\n            : new RegularDiscountPolicy();\n    }\n}"
  },
  {
    "topic": "Паттерны проектирования",
    "level": "Middle",
    "tags": [
      "Abstract Factory",
      "creational"
    ],
    "q": "Чем Abstract Factory отличается от обычной фабрики?",
    "a": [
      "Обычная фабрика часто создает один тип продукта. Abstract Factory создает семейство связанных объектов, которые должны использоваться вместе.",
      "Например, для разных платежных провайдеров могут понадобиться клиент API, валидатор webhook и mapper ошибок. Важно, чтобы все эти части были из одного семейства.",
      "Паттерн уменьшает риск смешать несовместимые реализации: Stripe-клиент с PayPal-webhook-validator.",
      "Минус - больше интерфейсов и классов. Он оправдан, когда семейств действительно несколько и они меняются независимо."
    ],
    "code": "public interface IPaymentProviderFactory\n{\n    IPaymentClient CreateClient();\n    IWebhookValidator CreateWebhookValidator();\n}\n\npublic sealed class StripeFactory : IPaymentProviderFactory\n{\n    public IPaymentClient CreateClient() => new StripeClient();\n    public IWebhookValidator CreateWebhookValidator() => new StripeWebhookValidator();\n}\n\npublic sealed class PaypalFactory : IPaymentProviderFactory\n{\n    public IPaymentClient CreateClient() => new PaypalClient();\n    public IWebhookValidator CreateWebhookValidator() => new PaypalWebhookValidator();\n}"
  },
  {
    "topic": "Паттерны проектирования",
    "level": "Junior",
    "tags": [
      "Builder",
      "creational"
    ],
    "q": "Что такое Builder и где он удобен?",
    "a": [
      "Builder пошагово собирает сложный объект и прячет детали его создания. Он особенно удобен, когда у объекта много опциональных параметров или есть правила совместимости параметров.",
      "В тестах Builder часто используют как Test Data Builder: можно быстро создавать валидные сущности, меняя только важные для конкретного теста поля.",
      "В production-коде Builder полезен для конфигураций, HTTP-запросов, сложных DTO, отчетов или доменных объектов с несколькими этапами сборки.",
      "Если объект простой и имеет 2-3 параметра, обычный конструктор или record обычно понятнее."
    ],
    "code": "public sealed class OrderBuilder\n{\n    private readonly List<OrderItem> _items = new();\n    private Guid _customerId = Guid.NewGuid();\n\n    public OrderBuilder ForCustomer(Guid customerId)\n    {\n        _customerId = customerId;\n        return this;\n    }\n\n    public OrderBuilder WithItem(Guid productId, int quantity, decimal price)\n    {\n        _items.Add(new OrderItem(productId, quantity, price));\n        return this;\n    }\n\n    public Order Build()\n    {\n        if (_items.Count == 0)\n            throw new InvalidOperationException(\"Order must contain items\");\n\n        return new Order(_customerId, _items);\n    }\n}"
  },
  {
    "topic": "Паттерны проектирования",
    "level": "Junior",
    "tags": [
      "Adapter",
      "structural",
      "integration"
    ],
    "q": "Что такое Adapter?",
    "a": [
      "Adapter приводит интерфейс внешнего или неудобного компонента к интерфейсу, который ожидает приложение.",
      "Он полезен при интеграции с внешними API, legacy-кодом, сторонними библиотеками или разными реализациями одного провайдера.",
      "Приложение работает со своим чистым интерфейсом, а детали формата запроса, auth headers, retry и mapping ошибок остаются внутри адаптера.",
      "Паттерн снижает связанность: если внешний API изменится, чаще всего менять придется только adapter, а не всю бизнес-логику."
    ],
    "code": "public interface IExchangeRateProvider\n{\n    Task<decimal> GetRateAsync(string from, string to, CancellationToken ct);\n}\n\npublic sealed class CentralBankApiAdapter(HttpClient http) : IExchangeRateProvider\n{\n    public async Task<decimal> GetRateAsync(string from, string to, CancellationToken ct)\n    {\n        var dto = await http.GetFromJsonAsync<RateDto>(\n            $\"/rates?from={from}&to={to}\",\n            ct);\n\n        return dto?.Value ?? throw new InvalidOperationException(\"Rate not found\");\n    }\n}"
  },
  {
    "topic": "Паттерны проектирования",
    "level": "Junior",
    "tags": [
      "Facade",
      "structural"
    ],
    "q": "Что такое Facade?",
    "a": [
      "Facade дает простой интерфейс к сложной подсистеме. Вместо того чтобы вызывающий код знал 5 сервисов и порядок их вызова, он вызывает один понятный метод.",
      "Фасад не обязан скрывать бизнес-логику. Он часто скрывает техническую сложность: генерацию файла, загрузку в storage, отправку email, запись audit log.",
      "Паттерн полезен, когда один сценарий требует последовательной работы нескольких компонентов, а детали не должны расползаться по контроллерам.",
      "Важно не превратить Facade в God Object. Если фасад начинает знать обо всем приложении, его нужно разделять по сценариям."
    ],
    "code": "public sealed class InvoiceFacade(\n    IInvoiceRenderer renderer,\n    IFileStorage storage,\n    IEmailSender email)\n{\n    public async Task SendInvoiceAsync(Invoice invoice, CancellationToken ct)\n    {\n        var pdf = await renderer.RenderPdfAsync(invoice, ct);\n        var url = await storage.SaveAsync(pdf, \"application/pdf\", ct);\n        await email.SendAsync(invoice.CustomerEmail, \"Invoice\", url, ct);\n    }\n}"
  },
  {
    "topic": "Паттерны проектирования",
    "level": "Middle",
    "tags": [
      "Decorator",
      "structural",
      "cross-cutting"
    ],
    "q": "Что такое Decorator и чем он удобен для cross-cutting логики?",
    "a": [
      "Decorator оборачивает объект с тем же интерфейсом и добавляет поведение до или после вызова. При этом клиент продолжает работать с тем же интерфейсом.",
      "Паттерн хорошо подходит для логирования, кеширования, метрик, retry, валидации, авторизации и транзакций вокруг use case handler-а.",
      "Преимущество перед наследованием: декораторы можно комбинировать в разном порядке и не плодить иерархию классов.",
      "Важно следить за порядком декораторов. Например, metrics вокруг retry и retry вокруг metrics дадут разные измерения."
    ],
    "code": "public interface IQueryHandler<TQuery, TResult>\n{\n    Task<TResult> HandleAsync(TQuery query, CancellationToken ct);\n}\n\npublic sealed class LoggingQueryHandler<TQuery, TResult>(\n    IQueryHandler<TQuery, TResult> inner,\n    ILogger<LoggingQueryHandler<TQuery, TResult>> logger)\n    : IQueryHandler<TQuery, TResult>\n{\n    public async Task<TResult> HandleAsync(TQuery query, CancellationToken ct)\n    {\n        logger.LogInformation(\"Handling {QueryType}\", typeof(TQuery).Name);\n        var result = await inner.HandleAsync(query, ct);\n        logger.LogInformation(\"Handled {QueryType}\", typeof(TQuery).Name);\n        return result;\n    }\n}"
  },
  {
    "topic": "Паттерны проектирования",
    "level": "Junior",
    "tags": [
      "Strategy",
      "behavioral"
    ],
    "q": "Что такое Strategy?",
    "a": [
      "Strategy выносит алгоритм в отдельный объект с общим интерфейсом. Клиент выбирает стратегию и вызывает ее, не зная деталей алгоритма.",
      "Паттерн полезен, когда есть несколько вариантов расчета: скидки, доставка, налоги, скоринг, сортировка, выбор тарифа.",
      "Strategy лучше длинного switch, если алгоритмы сложные, часто меняются или должны тестироваться отдельно.",
      "Но если вариантов два и логика по одной строке, switch expression может быть проще и честнее."
    ],
    "code": "public interface IShippingCostStrategy\n{\n    decimal Calculate(Order order);\n}\n\npublic sealed class ExpressShipping : IShippingCostStrategy\n{\n    public decimal Calculate(Order order) => 500 + order.WeightKg * 80;\n}\n\npublic sealed class PickupShipping : IShippingCostStrategy\n{\n    public decimal Calculate(Order order) => 0;\n}"
  },
  {
    "topic": "Паттерны проектирования",
    "level": "Middle",
    "tags": [
      "Command",
      "behavioral",
      "CQRS"
    ],
    "q": "Что такое Command pattern?",
    "a": [
      "Command инкапсулирует намерение выполнить действие в отдельный объект: CreateOrder, CancelPayment, ChangeEmail.",
      "В backend он часто используется вместе с handler-ами: команда содержит данные, handler выполняет сценарий. Это хорошо ложится на CQRS и application layer.",
      "Плюсы: команды удобно валидировать, логировать, отправлять в очередь, повторять, тестировать и оборачивать декораторами.",
      "Команда должна описывать намерение бизнеса, а не технический CRUD. Лучше CancelOrder, чем UpdateOrderStatusToCancelled."
    ],
    "code": "public sealed record CancelOrder(Guid OrderId, string Reason);\n\npublic sealed class CancelOrderHandler\n{\n    public async Task HandleAsync(CancelOrder command, CancellationToken ct)\n    {\n        var order = await repository.GetAsync(command.OrderId, ct);\n        order.Cancel(command.Reason);\n        await repository.SaveAsync(order, ct);\n    }\n}"
  },
  {
    "topic": "Паттерны проектирования",
    "level": "Middle",
    "tags": [
      "Observer",
      "behavioral",
      "events"
    ],
    "q": "Что такое Observer и как он связан с событиями?",
    "a": [
      "Observer описывает подписку наблюдателей на изменения объекта. Когда событие происходит, subject уведомляет всех подписчиков.",
      "В C# базовая форма этого паттерна - event/delegate. В архитектуре похожую роль играют domain events, integration events и pub/sub через брокер.",
      "Паттерн уменьшает связанность: создатель события не обязан знать, кто именно на него реагирует.",
      "Риск - скрытый flow выполнения. Если подписчиков много и они делают тяжелую работу синхронно, операция может стать медленной и непредсказуемой."
    ],
    "code": "public sealed class Order\n{\n    public event EventHandler<OrderPaidEventArgs>? Paid;\n\n    public void MarkAsPaid()\n    {\n        Status = OrderStatus.Paid;\n        Paid?.Invoke(this, new OrderPaidEventArgs(Id));\n    }\n}"
  },
  {
    "topic": "Паттерны проектирования",
    "level": "Middle",
    "tags": [
      "Mediator",
      "behavioral",
      "MediatR"
    ],
    "q": "Что такое Mediator и когда он полезен?",
    "a": [
      "Mediator централизует взаимодействие между объектами, чтобы они не ссылались друг на друга напрямую.",
      "В .NET backend часто используют mediator-подход для отправки команд и запросов к handler-ам. Контроллер отправляет request, а mediator находит нужный handler.",
      "Плюсы: контроллеры тоньше, cross-cutting логика добавляется pipeline/decorator-ами, use case-и становятся отдельными классами.",
      "Минусы: при чрезмерном использовании flow становится менее явным. Не нужно прятать простые вызовы за mediator только ради моды."
    ],
    "code": "public sealed record GetOrder(Guid Id) : IRequest<OrderDto>;\n\npublic sealed class GetOrderHandler : IRequestHandler<GetOrder, OrderDto>\n{\n    public async Task<OrderDto> Handle(GetOrder request, CancellationToken ct)\n    {\n        return await orders.GetDtoAsync(request.Id, ct);\n    }\n}"
  },
  {
    "topic": "Паттерны проектирования",
    "level": "Middle",
    "tags": [
      "Chain of Responsibility",
      "behavioral"
    ],
    "q": "Что такое Chain of Responsibility?",
    "a": [
      "Chain of Responsibility строит цепочку обработчиков. Каждый обработчик либо обрабатывает запрос, либо передает его дальше.",
      "Паттерн полезен для middleware, validation pipeline, authorization checks, обработки ошибок, выбора правила или workflow из последовательных шагов.",
      "Он помогает добавлять новые шаги без изменения существующих, если цепочка собрана через DI или конфигурацию.",
      "Опасность - непонятный порядок и скрытые зависимости между шагами. Для цепочек нужны хорошие имена, тесты и явная регистрация порядка."
    ],
    "code": "public interface IOrderRule\n{\n    Task CheckAsync(Order order, CancellationToken ct);\n}\n\npublic sealed class OrderRulesPipeline(IEnumerable<IOrderRule> rules)\n{\n    public async Task CheckAsync(Order order, CancellationToken ct)\n    {\n        foreach (var rule in rules)\n        {\n            await rule.CheckAsync(order, ct);\n        }\n    }\n}"
  },
  {
    "topic": "Паттерны проектирования",
    "level": "Middle",
    "tags": [
      "Template Method",
      "behavioral"
    ],
    "q": "Что такое Template Method?",
    "a": [
      "Template Method задает общий алгоритм в базовом классе, а отдельные шаги переопределяются в наследниках.",
      "Паттерн удобен, когда процесс одинаковый по структуре: validate, load, execute, save, notify, но детали некоторых шагов отличаются.",
      "Главный минус - наследование жестко связывает базовый класс и наследников. Поэтому в современном коде часто предпочитают composition, Strategy или pipeline.",
      "Template Method уместен, если общий алгоритм действительно стабилен и наследников немного."
    ],
    "code": "public abstract class ImportJob\n{\n    public async Task RunAsync(CancellationToken ct)\n    {\n        var rows = await ReadRowsAsync(ct);\n        Validate(rows);\n        await SaveAsync(rows, ct);\n    }\n\n    protected abstract Task<IReadOnlyList<Row>> ReadRowsAsync(CancellationToken ct);\n    protected abstract void Validate(IReadOnlyList<Row> rows);\n    protected abstract Task SaveAsync(IReadOnlyList<Row> rows, CancellationToken ct);\n}"
  },
  {
    "topic": "Паттерны проектирования",
    "level": "Middle",
    "tags": [
      "Specification",
      "DDD",
      "query"
    ],
    "q": "Что такое Specification pattern?",
    "a": [
      "Specification выносит бизнес-условие в отдельный объект, который можно переиспользовать, комбинировать и тестировать.",
      "В доменной модели specification может отвечать на вопрос: подходит ли объект под правило. В data access она может превращаться в Expression для IQueryable.",
      "Паттерн полезен, когда условия сложные и повторяются в разных сценариях: активный клиент, доступный товар, просроченный платеж.",
      "Не стоит делать specification для каждого простого Where. Он полезен там, где условие имеет бизнес-смысл и имя."
    ],
    "code": "public sealed class ActiveCustomerSpecification\n{\n    public Expression<Func<Customer, bool>> ToExpression()\n    {\n        return customer => customer.IsActive && customer.DeletedAt == null;\n    }\n}\n\nvar spec = new ActiveCustomerSpecification();\nvar customers = await db.Customers\n    .Where(spec.ToExpression())\n    .ToListAsync(ct);"
  },
  {
    "topic": "Паттерны проектирования",
    "level": "Middle",
    "tags": [
      "Repository",
      "DDD",
      "persistence"
    ],
    "q": "Как правильно применять Repository pattern в DDD?",
    "a": [
      "В DDD repository обычно работает с aggregate root, а не с каждой таблицей. Он загружает и сохраняет aggregate целиком в рамках правил модели.",
      "Интерфейс репозитория живет ближе к application/domain layer, а реализация с EF Core, Dapper или SQL - в infrastructure.",
      "Методы должны отражать потребности модели: GetById, Add, Save, FindPendingPayments. Универсальный IRepository<T> часто не выражает бизнес-смысл.",
      "Для сложного чтения в CQRS можно не использовать repository, а делать отдельные query services/read repositories, возвращающие DTO."
    ],
    "code": "public interface IOrderRepository\n{\n    Task<Order> GetAsync(Guid id, CancellationToken ct);\n    Task AddAsync(Order order, CancellationToken ct);\n}\n\npublic sealed class EfOrderRepository(AppDbContext db) : IOrderRepository\n{\n    public async Task<Order> GetAsync(Guid id, CancellationToken ct)\n    {\n        return await db.Orders\n            .Include(o => o.Items)\n            .SingleAsync(o => o.Id == id, ct);\n    }\n\n    public Task AddAsync(Order order, CancellationToken ct)\n    {\n        db.Orders.Add(order);\n        return Task.CompletedTask;\n    }\n}"
  },
  {
    "topic": "Паттерны проектирования",
    "level": "Middle",
    "tags": [
      "Unit of Work",
      "transaction",
      "EF Core"
    ],
    "q": "Что такое Unit of Work?",
    "a": [
      "Unit of Work отслеживает изменения объектов в рамках бизнес-операции и сохраняет их одной транзакционной единицей.",
      "В EF Core DbContext уже реализует Unit of Work: он tracking-ит изменения и применяет их через SaveChanges.",
      "Паттерн полезен, когда один use case меняет несколько aggregate/таблиц и должен сохранить их атомарно.",
      "Не нужно оборачивать DbContext в бессодержательный UnitOfWork только ради названия. Но интерфейс IUnitOfWork может быть полезен, чтобы application layer не зависел от EF Core напрямую."
    ],
    "code": "public interface IUnitOfWork\n{\n    Task SaveChangesAsync(CancellationToken ct);\n}\n\npublic sealed class EfUnitOfWork(AppDbContext db) : IUnitOfWork\n{\n    public Task SaveChangesAsync(CancellationToken ct)\n    {\n        return db.SaveChangesAsync(ct);\n    }\n}"
  },
  {
    "topic": "Паттерны проектирования",
    "level": "Senior",
    "tags": [
      "Outbox",
      "reliability",
      "events"
    ],
    "q": "Почему Outbox pattern считают архитектурным паттерном надежности?",
    "a": [
      "Outbox решает проблему: нужно изменить БД и опубликовать событие, но между этими действиями процесс может упасть.",
      "Паттерн сохраняет событие в таблицу outbox в той же транзакции, что и бизнес-изменение. Потом отдельный publisher читает outbox и отправляет сообщения в брокер.",
      "Это дает атомарность между записью состояния и намерением опубликовать событие, но доставка обычно остается at-least-once. Поэтому потребители должны быть идемпотентными.",
      "Нужны housekeeping, retry policy, monitoring lag-а, уникальные идентификаторы событий и защита от бесконечно падающих сообщений."
    ],
    "code": "await using var tx = await db.Database.BeginTransactionAsync(ct);\n\norder.MarkAsPaid();\ndb.OutboxMessages.Add(new OutboxMessage\n{\n    Id = Guid.NewGuid(),\n    Type = \"OrderPaid\",\n    Payload = JsonSerializer.Serialize(new { order.Id }),\n    CreatedAtUtc = DateTime.UtcNow\n});\n\nawait db.SaveChangesAsync(ct);\nawait tx.CommitAsync(ct);"
  },
  {
    "topic": "Паттерны проектирования",
    "level": "Senior",
    "tags": [
      "Saga",
      "distributed systems"
    ],
    "q": "Что такое Saga pattern?",
    "a": [
      "Saga управляет long-running бизнес-процессом, который состоит из нескольких локальных транзакций в разных сервисах или bounded contexts.",
      "Если шаг не удался, saga выполняет компенсирующие действия: отменить бронь, вернуть деньги, освободить складской резерв.",
      "Есть orchestration-подход, где центральный orchestrator командует шагами, и choreography-подход, где сервисы реагируют на события друг друга.",
      "Saga не делает распределенную транзакцию магически простой. Нужно хранить состояние процесса, обеспечивать идемпотентность команд, обрабатывать таймауты и проектировать компенсации."
    ],
    "code": "public sealed class OrderSaga\n{\n    public async Task HandleAsync(OrderCreated evt, CancellationToken ct)\n    {\n        await payments.AuthorizeAsync(evt.OrderId, evt.Amount, ct);\n        await warehouse.ReserveAsync(evt.OrderId, evt.Items, ct);\n        await orders.ConfirmAsync(evt.OrderId, ct);\n    }\n\n    public async Task CompensateAsync(Guid orderId, CancellationToken ct)\n    {\n        await warehouse.ReleaseAsync(orderId, ct);\n        await payments.VoidAuthorizationAsync(orderId, ct);\n        await orders.CancelAsync(orderId, ct);\n    }\n}"
  },
  {
    "topic": "Паттерны проектирования",
    "level": "Senior",
    "tags": [
      "Circuit Breaker",
      "resilience"
    ],
    "q": "Что такое Circuit Breaker?",
    "a": [
      "Circuit Breaker защищает систему от постоянных вызовов к зависимости, которая уже падает или отвечает слишком медленно.",
      "В закрытом состоянии вызовы идут обычно. После серии ошибок breaker открывается и сразу отклоняет новые вызовы. Через паузу он переходит в half-open и пробует ограниченное количество запросов.",
      "Паттерн предотвращает каскадные отказы: потоки и connection pool не забиваются ожиданием мертвой зависимости.",
      "Важно сочетать circuit breaker с timeout, метриками и fallback-логикой. Без timeout breaker может слишком поздно понять, что зависимость проблемная."
    ],
    "code": "services.AddHttpClient<PaymentsClient>()\n    .AddStandardResilienceHandler(options =>\n    {\n        options.CircuitBreaker.FailureRatio = 0.5;\n        options.CircuitBreaker.MinimumThroughput = 20;\n        options.CircuitBreaker.SamplingDuration = TimeSpan.FromSeconds(30);\n        options.CircuitBreaker.BreakDuration = TimeSpan.FromSeconds(15);\n    });"
  },
  {
    "topic": "Паттерны проектирования",
    "level": "Senior",
    "tags": [
      "Proxy",
      "structural"
    ],
    "q": "Что такое Proxy pattern?",
    "a": [
      "Proxy предоставляет объект-заместитель с тем же интерфейсом, который контролирует доступ к реальному объекту.",
      "Proxy может добавлять lazy loading, кеширование, авторизацию, удаленный вызов, логирование или ограничение доступа.",
      "От Decorator он отличается намерением: decorator обычно добавляет поведение, а proxy контролирует доступ или представляет удаленный/дорогой объект.",
      "В backend proxy-подход встречается в ORM lazy loading, generated clients, AOP/interceptors и кеширующих обертках."
    ],
    "code": "public sealed class CachedProductCatalog(\n    IProductCatalog inner,\n    IMemoryCache cache) : IProductCatalog\n{\n    public Task<ProductDto> GetAsync(Guid id, CancellationToken ct)\n    {\n        return cache.GetOrCreateAsync(\n            $\"product:{id}\",\n            entry =>\n            {\n                entry.AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(5);\n                return inner.GetAsync(id, ct);\n            })!;\n    }\n}"
  }
];
