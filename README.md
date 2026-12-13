# ConfigurationST — Конфигуратор трансформаторов

Дипломный проект: веб-приложение для конфигурирования силовых трансформаторов
(таблицы параметров/правил, реестр ОВ, конструктор опций, расчёт цен).

Приложение работает **полностью офлайн**: все данные лежат в SQLite-базе рядом
с проектом (`data/configurator.db`), внешние системы не используются.

## Требования

- [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0)
- Операционная система: Windows / Linux / macOS

## Быстрый старт

```bat
run.cmd
```

Скрипт запускает два приложения и открывает браузер на `http://localhost:1100`.

Или вручную (две консоли):

```bat
dotnet run --project Svel.ConfigurationST.WebApiEndpoint   :: API, http://localhost:1101
dotnet run --project Svel.ConfigurationST.MainWebUiApp     :: UI,  http://localhost:1100
```

Или через Visual Studio: откройте `ConfigurationST.slnx` и запустите
профиль **ConfigurationST (UI + API)** (multi-start, `ConfigurationST.slnLaunch`).

## Интерфейсы

После запуска браузер открывает `http://localhost:1100` и перенаправляет
на страницу входа (см. демо-учётные записи ниже). Дальше доступны два
интерфейса (одно приложение, разные страницы):

| Интерфейс | URL | Назначение |
|---|---|---|
| **Менеджера по продажам** | `http://localhost:1100/` (то же, что `/Home/ConfiguratorIndex`) | Выбор трансформатора: адаптивные фильтры, таблица баз ОВ из реестра, сборка конфигурации, статусы и цена |
| **Конструкторский** | `http://localhost:1100/Home/ConfiguratorConstructor` | Конструктор опций: типы/наименования опций, ЗИП, материалы, совместимость, правила фильтров |

Порт `1101` — внутренний API конфигуратора, в браузере открывать не нужно.

## Демо-учётные записи

| Логин | Пароль | Роль |
|---|---|---|
| `admin` | `admin123` | Администратор |
| `executor` | `executor123` | Исполнитель |
| `reviewer` | `reviewer123` | Проверяющий |
| `distributor` | `distributor123` | Распределитель |

## Структура

```
ConfigurationST.slnx              — решение (открыть в Visual Studio)
run.cmd                           — запуск обоих приложений
Settings/settings.json            — настройки (API-адреса, CORS)
data/configurator.db              — SQLite-база данных (основные данные)
data/seed/*.json                  — выгрузки таблиц для пересоздания БД
data/OV_CT_REESTR_OIT_VIEW_*.json — реестр ОВ (2 файла, 800 записей)
data/price.xlsx                   — прайс-лист (источник данных цен)
tools/Seeder                      — инструмент пересоздания/наполнения БД
```

### Основные проекты

| Проект | Назначение |
|---|---|
| `Svel.ConfigurationST.MainWebUiApp` | Веб-интерфейс (MVC + Vue), порт 1100, авторизация |
| `Svel.ConfigurationST.WebApiEndpoint` | API конфигуратора (таблицы, ОВ, опции, цены), порт 1101 |
| `Svel.ConfigurationST.DAL` | EF Core + SQLite, миграции, сидер данных |
| `Svel.ConfigurationST.Entities` / `.Models` / `.Core` | Доменные сущности и бизнес-логика |
| `Svel.Integration.Zacazchik.Models` | Модель реестра ОВ (TransformerView) |

## Данные

База `data/configurator.db` заполнена заранее:

- 13 таблиц конфигуратора (параметры, правила, опции, конфигурации) — из выгрузки PRO_TRANS_DEV;
- реестр ОВ — 800 записей (две выгрузки Oracle-представления по 400:
  `data/OV_CT_REESTR_OIT_VIEW_*.json`, включая класс С);
- прайс-лист — 158 позиций (из `data/price.xlsx`);
- пользователи и роли (таблицы `AppUser`, `AppRole`, `AppUserRole`).

### Пересоздание БД

При первом запуске приложение само применит миграции и заполнит
пользователей, если база отсутствует или пуста.

Полное пересоздание из seed-файлов:

```bat
dotnet run --project tools/Seeder -- build
```

## Что убрано по сравнению с рабочей версией

- внешние системы: SQL Server, Oracle, ProTrans API, xml-storage, расчёт цен,
  шина SvelBus, SMTP — всё заменено локальными сервисами/данными;
- IIS Express и Windows-аутентификация (Negotiate) → cookie-аутентификация;
- приватные NuGet-пакеты → только публичные пакеты с nuget.org;
- настройки публикации и окружений (Production/Development/Local).

## Пересоздание БД из источников (для разработчика)

```bat
:: экспорт таблиц конфигуратора из SQL Server (нужен доступ к БД)
dotnet run --project tools/Seeder -- export "<connectionString>"
:: сборка data/configurator.db из data/seed/*.json + OV + price.xlsx
dotnet run --project tools/Seeder -- build
```
