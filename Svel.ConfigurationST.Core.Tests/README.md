# Svel.ConfigurationST.Core.Tests

Юнит-тесты ядра конфигуратора (xUnit, .NET 10). Тесты работают в памяти — БД, API и UI не нужны.

## Что здесь лежит

| Файл | Тестируемый модуль |
|---|---|
| `Configurator/PriceTypeResolverTests.cs` | `PriceTypeResolver` — определение типа прайса (1–5), границы мощности, классы, материалы, диагностика некорректных данных |
| `Configurator/ConfiguratorActionTests.cs` | `ConfiguratorAction` — серверная валидация: полнота конфигурации по опциям ОВ, правила добавления/исключения |

## Запуск

```powershell
# всё решение (включая тесты)
dotnet test C:\test\school\Diplom\ConfigurationST.slnx

# только проект тестов
dotnet test C:\test\school\Diplom\Svel.ConfigurationST.Core.Tests\Svel.ConfigurationST.Core.Tests.csproj

# только определение прайса, подробный список каждого теста
dotnet test C:\test\school\Diplom\ConfigurationST.slnx --filter "FullyQualifiedName~PriceTypeResolverTests" --logger "console;verbosity=detailed"

# один тест по имени метода
dotnet test C:\test\school\Diplom\ConfigurationST.slnx --filter "FullyQualifiedName~EmptyPower_ReturnsMinusOne_WithDiagnostic"
```

Итог в конце консоли: `Passed! - Failed: 0, Passed: 23, ...` — упавший тест показывает текст Assert'а (ожидалось/получено) и стек вызова.

В Visual Studio: открыть `ConfigurationST.slnx` → меню **Тест → Запустить все тесты** (Test Explorer, фильтр по проекту/классу).

Требуется .NET SDK 10 (`net10.0`). Пакеты xunit восстанавливаются автоматически при первом запуске.

## Как создать новый тест

1. **Выбрать папку** — класть в папку тестируемого модуля (`Configurator/` и т. п.).
2. **Файл/класс** — если модуль новый: создать `<ИмяМодуля>Tests.cs`; если класс уже есть — добавить метод в него:

```csharp
using Svel.ConfigurationST.Core.Configurator;
using Svel.ConfigurationST.Entities.Configurator.OptionsConstructor;
using Xunit;

namespace Svel.ConfigurationST.Core.Tests.Configurator;

public class PriceTypeResolverTests
{
    [Fact]
    public void MyNewScenario_ReturnsExpectedPrice()
    {
        var r = Create(); // хелпер-конструктор (см. ниже)
        var result = r.DeterminePriceType(Cfg(power: "500"));

        Assert.Equal(3, result); // ожидаемый результат
    }
}
```

3. **Хелперы, а не дублирование** — используйте уже готовые фабрики:
   - `Create()` — новый `PriceTypeResolver` с тестовым справочником прайсов1–5;
   - `Cfg(cls:, material:, voltage:, power:, typeReg:, regulation:, phases:)` — сборка `Configuration` (по умолчанию валидная: Класс С, Cu,10 кВ,1000 кВт, ПБВ, Регулятор2x2,5,3 фазы);
   - `ConfigWithOption(typeName, addOrExclude)` / `EmptyConfig()` — конфигурации для `ConfiguratorAction`.
4. **Название метода** — по схеме `Условие_ОжидаемыйРезультат`, например `NonNumericPower_ReturnsMinusOne_WithDiagnostic`. Название = документация, читается в списке тестов.
5. **Проверять и значение, и диагностику** — для отказов возвращайте `Assert.Equal(-1, n)` **плюс** `Assert.Contains(..., r.GetErrorsMessage())`, чтобы тест ловил и неправильный код, и потерю сообщения об ошибке.
6. **Границы значений** — для условий с границей (например, мощность160) писать два теста: ровно на границе и рядом с ней с другой стороны (`160` / `160,1` / `159`).

## Локальные правила проекта

- `[Fact]` — обычный тест; если понадобятся варианты одного теста с разными данными — `[Theory]` + `[InlineData("10",3)]`.
- Новый тест = новый зелёный прогон `dotnet test` перед сдачей; красный тест чинить сразу, не коммитить.
- Ссылки на тестируемую логику — только через public API проекта `Svel.ConfigurationST.Core`; внутренности через рефлексию не тестировать.
