# OFF AIR / Interactive Brand Guidelines

Учебный интерактивный брендбук независимой музыкальной платформы. Слоган: Sound without boundaries. Стиль: Experimental Editorial.

**Этап 00 — общий каркас.** Четыре раздела пока содержат заготовки, а не законченные страницы. Общие файлы, навигация и механизм состояния готовы для подключения функционала. Не выдавайте каркас за завершённую лабораторную.

## Запуск
Откройте корневую папку проекта в VS Code и запустите `index.html` через Live Server. Альтернатива при установленном Python: из папки проекта выполните `python -m http.server 8000` и откройте `http://localhost:8000/`. Не запускайте HTML через `file://`: используются ES-модули. Для GitHub Pages все пути относительные.

## Участники и ветки
Заполните реальные имена перед сдачей.

| Участник | Раздел | Ветка | Файлы |
|---|---|---|---|
| Лид (имя) | Identity | `feature/identity` | `index.html`, `css/identity.css`, `js/identity.js` |
| Имя 2 | Color System | `feature/colors` | `colors.html`, `css/colors.css`, `js/colors.js` |
| Имя 3 | Typography | `feature/typography` | `typography.html`, `css/typography.css`, `js/typography.js` |
| Имя 4 | On Air | `feature/applications` | `applications.html`, `css/applications.css`, `js/applications.js` |

Общие файлы `css/common.css`, `js/state.js`, `js/storage.js`, `js/common.js`, `assets/icons/` меняются по согласованию с лидом. В HTML сохраняйте общие шапку, подвал, подключения и область уведомления о хранилище; меняйте только контент своего раздела.

## Контракт данных
Один ключ localStorage: `off-air-brandbook`. `state.js` — единый источник демоданных, палитр и шрифтов. Все страницы импортируют его, не записывают localStorage напрямую.

| Поле | Тип / допустимые значения | Раздел |
|---|---|---|
| name, slogan | строки, непустые, до 60 / 120 символов | Identity |
| audience, goal, character | строки, непустые, до 300 / 300 / 120 символов | Identity / бриф |
| paletteId | neutral-signal, night-broadcast, red-frequency | Color |
| fontId | manrope, ibm-plex-mono | Type |
| fontSize | число, 16–96 px | Type |
| fontWeight | число, 400/500/600/700, для Manrope также 800 | Type |
| previewText | строка до 240 символов, может быть пустой | Type |
| layoutId | layout-1, layout-2 | On Air |

Пример подключения в файле раздела (все JS-файлы находятся в `js/`):

```js
import { getState, updateState, subscribe, resetState, getPalette, getFont, applyPreview, PALETTES, FONTS, LIMITS } from './state.js';
const current = getState();
// updateState({ paletteId: 'night-broadcast' }); // пример, НЕ вызывать при каждом открытии
// subscribe(render); // render получает копию актуального состояния
// render(current); // первоначальный рендер
```

`updateState(patch)` обновляет только переданные поля, сохраняет настройки и уведомляет подписчиков. `resetState()` восстанавливает демоданные и сохраняет их. `applyPreview(element, state)` задаёт CSS-переменные `--preview-bg`, `--preview-text`, `--preview-accent`, `--preview-on-accent`, `--preview-font`, `--preview-size`, `--preview-weight` только для переданного блока. Для простых образцов доступны атрибуты `data-brand-preview`, `data-draft-name`, `data-draft-slogan`, `data-draft-palette`, `data-draft-font`; их обновляет `common.js`. Валидацию обязательных полей с понятными подсказками нужно реализовать на странице Identity; state защищает от пустых/невалидных значений, но не показывает ошибки формы. Для On Air нужно добавить печатную разметку и стили, а не только кнопку вызова `window.print()`.

Настройки хранятся в конкретном браузере на одном origin; между разными браузерами не передаются. При недоступном хранилище данные действуют в памяти текущей страницы, а при переходе могут потеряться. При повреждении черновика используются демоданные или корректные поля и появляется уведомление.

## Git
Лид загружает только каркас в main. Каждый принимает приглашение, клонирует общий репозиторий, создаёт свою ветку от актуальной main, добавляет файлы своего раздела, проверяет их и делает содержательные коммиты. Затем push и Pull Request в main. Другой участник проверяет PR лида. Лид объединяет проверенные запросы через merge commit, если доступно. Не загружайте архив ZIP как единственный файл — распакуйте его и скопируйте содержимое с сохранением путей.

## Источники и ограничения
- SVG-логотип и графика пластинки — оригинальные векторные заготовки для учебного проекта.
- Manrope и IBM Plex Mono подключаются через Google Fonts: https://fonts.google.com/specimen/Manrope и https://fonts.google.com/specimen/IBM+Plex+Mono (открытые шрифты; при отсутствии сети используются системные запасные шрифты). Локальные файлы шрифтов в каркас не входят.
- Фотографии пока не добавлены. При добавлении укажите источник и разрешение.
- Бренд вымышленный; сайт не является работающим онлайн-радио.
- Заполните фактические результаты проверок, источники и 2–3 реально использованных промпта с результатами перед сдачей.
