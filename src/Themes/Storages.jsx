import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";

function Storages() {
  const code1 = `localStorage.setItem('userName', 'Димон');`;
  const code2 = `const userName = localStorage.getItem('userName');
console.log(userName); // Выведет: Димон`;
  const code3 = `localStorage.removeItem('userName');`;
  const code4 = `localStorage.clear();`;
  const code5 = `sessionStorage.setItem('tempData', 'Временное значение');`;
  const code6 = `const tempData = sessionStorage.getItem('tempData');
console.log(tempData); // Выведет: Временное значение`;
  const code7 = `sessionStorage.removeItem('tempData');`;
  const code8 = `sessionStorage.clear();`;
  const code9 = `// Устанавливаем cookie с именем "username" и значением "Димон"
// Задаём дату истечения срока действия cookie и путь, по которому оно действительно
document.cookie = "username=Димон; expires=Tue, 19 Jan 2038 03:14:07 GMT; path=/";`;
  const code10 = `console.log(document.cookie);
// Может вывести: "username=Димон"`;

  const code11 = `document.cookie = "username=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";`;

  return (
    <>
      <h1>3.3 Storages (Local Storage, Session Storage, cookies)</h1>
      <h2>Local Storage</h2>
      <p>
        <strong>Local Storage — это </strong> встроенная возможность браузера
        хранить данные на стороне клиента. Главное его отличие от обычных
        переменных в коде в том, что сохранённые данные остаются на устройстве
        даже после закрытия браузера.
      </p>
      <strong>Особенности:</strong>
      <ul>
        <li>
          <strong>Постоянство</strong>: Данные не удаляются при закрытии вкладки
          или браузера.
        </li>
        <li>
          <strong>Формат "ключ-значение"</strong>: Каждое значение хранится под
          уникальным ключом.
        </li>
        <li>
          <strong>Строковый формат</strong>: Все данные сохраняются как строки,
          поэтому для хранения объектов или массивов приходится преобразовывать
          их в строку через JSON.stringify.
        </li>
      </ul>
      <h3>Основные методы работы с Local Storage:</h3>
      <h4>1. Сохранение данных</h4>
      <p>
        Метод <strong>setItem(key, value)</strong> позволяет сохранить значение
        под определённым ключом
      </p>

      <SyntaxHighlighter language="jsx">{code1}</SyntaxHighlighter>
      <h4>2. Получение данных</h4>
      <p>
        Метод <strong>getItem(key)</strong> возвращает значение, сохранённое под
        данным ключом.
      </p>

      <SyntaxHighlighter language="jsx">{code2}</SyntaxHighlighter>
      <h4>3. Удаление данных</h4>
      <p>
        Метод <strong>removeItem(key)</strong> удаляет конкретный элемент по
        ключу.
      </p>

      <SyntaxHighlighter language="jsx">{code3}</SyntaxHighlighter>
      <h4>4. Очистка всего хранилища</h4>
      <p>
        Метод <strong>clear()</strong> полностью очищает Local Storage.
      </p>

      <SyntaxHighlighter language="jsx">{code4}</SyntaxHighlighter>
      <h2>Session Storage</h2>
      <p>
        <strong>Session Storage — это </strong> встроенная возможность браузера
        хранить данные на стороне клиента, но с одним важным отличием от Local
        Storage:{" "}
        <strong>
          данные в Session Storage живут только в рамках текущей сессии браузера
        </strong>
        . Это значит, что как только ты закроешь вкладку или окно, все
        сохранённые данные автоматически удаляются.
      </p>
      <h3>Основные методы работы с Session Storage:</h3>
      <h4>1. Сохранение данных</h4>
      <p>
        Метод <strong>setItem(key, value)</strong> сохраняет значение под
        определённым ключом.
      </p>

      <SyntaxHighlighter language="jsx">{code5}</SyntaxHighlighter>
      <h4>2. Получение данных</h4>
      <p>
        Метод <strong>getItem(key)</strong> возвращает значение, сохранённое под
        данным ключом.
      </p>

      <SyntaxHighlighter language="jsx">{code6}</SyntaxHighlighter>
      <h4>3. Удаление данных</h4>
      <p>
        Метод <strong>removeItem(key)</strong> удаляет конкретный элемент по
        ключу.
      </p>

      <SyntaxHighlighter language="jsx">{code7}</SyntaxHighlighter>
      <h4>4. Очистка всего хранилища</h4>
      <p>
        Метод <strong>clear()</strong> полностью очищает Session Storage.
      </p>

      <SyntaxHighlighter language="jsx">{code8}</SyntaxHighlighter>
      <h2>Cookies</h2>
      <p>
        <strong>Cookies — это </strong> небольшие текстовые файлы, которые
        веб-сервер отправляет браузеру. Браузер сохраняет их и при последующих
        запросах автоматически отправляет серверу.
      </p>
      <h4>1. Установка Cookies</h4>
      <p>
        Чтобы установить cookie, нужно присвоить значение свойству{" "}
        <strong>document.cookie</strong>.{" "}
      </p>
      <SyntaxHighlighter language="jsx">{code9}</SyntaxHighlighter>
      <h4>2. Чтение Cookies</h4>
      <p>
        Для получения всех cookies достаточно вывести значение document.cookie.
        Это вернёт строку, где все cookies разделены точкой с запятой:
      </p>
      <SyntaxHighlighter language="jsx">{code10}</SyntaxHighlighter>
      <h4>3. Удаление Cookies</h4>
      <p>Удалить cookie можно, установив для него дату истечения в прошлом:</p>
      <SyntaxHighlighter language="jsx">{code11}</SyntaxHighlighter>
      <h3>Преимущества Cookies</h3>
      <ul>
        <li>
          <strong>Автоматическая передача</strong>: Cookies отправляются серверу
          с каждым запросом, что удобно для аутентификации и отслеживания
          сессий.
        </li>
        <li>
          <strong>Широкая поддержка</strong>: Практически все браузеры работают
          с cookies, и многие серверные технологии их используют.
        </li>
      </ul>
      <h3>Недостатки Cookies</h3>
      <ul>
        <li>
          <strong>Ограничение по размеру</strong>: Обычно один cookie может
          содержать не более 4КБ данных, а их общее количество на домен тоже
          ограничено.
        </li>
        <li>
          <strong>Скорость запросов</strong>: Поскольку cookies отправляются с
          каждым HTTP-запросом, их избыточное использование может замедлить
          работу сайта.
        </li>
        <li>
          <strong>Безопасность</strong>: Если cookie не защищены (например, не
          отмечены как HttpOnly или Secure), злоумышленники могут попытаться их
          перехватить или изменить.
        </li>
      </ul>

      <hr />
      <h5>Ссылка на документацию:</h5>
      <a href="https://learn.javascript.ru/localstorage" target="_blank">
        https://learn.javascript.ru/localstorage
      </a>
    </>
  );
}

export default Storages;
