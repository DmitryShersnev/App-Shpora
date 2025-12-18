import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";

function Dop() {
  const code1 = `function App() {
  return (
    <React.Fragment>
      <h1>Hello Child Component</h1>
	    <h1>Hello Child Component</h1>
    </React.Fragment>
  );
}`;
  const code2 = `import React, { Fragment } from 'react';

//так хорошо
const ChildComponent = () => <>
    <h1>Hello Child Component</h1>
    <h1>Hello Child Component</h1>
</>`;
  const code3 = `const inputRef = useRef();

function focusInput() {
  inputRef.current.focus();
}

return (
  <div>
    <input ref={inputRef} type="text" />
    <button onClick={focusInput}>Фокус</button>
  </div>
);`;
  const code4 = `import { useRef, useState, useEffect } from "react";

function PreviousStateExample() {
  const [count, setCount] = useState(0);
  const prevCount = useRef(null);

  useEffect(() => {
    prevCount.current = count; // Запоминаем предыдущее значение после рендера
  }, [count]);

  return (
    <div>
      <p>Текущее значение: {count}</p>
      <p>Предыдущее значение: {prevCount.current}</p>
      <button onClick={() => setCount(count => count + 1)}>Увеличить</button>
    </div>
  );
}`;
  const code5 = `import React from 'react';
import MyComponent from './MyComponent';

const App = () => {
  return (
    <React.StrictMode>
      <div>
        <h1>Strict Mode Example</h1>
        <MyComponent />
      </div>
    </React.StrictMode>
  );
};

export default App;`;

  return (
    <>
      <h1>2.2 Дополнения (key, Fragment, refs, StrictMode)</h1>
      <h2>key</h2>
      <p>
        <strong>key — это</strong> уникальный идентификатор, который React
        использует для определения, какие элементы списка изменились, добавились
        или удалились.
        <br />
        Без key React перерисовывает элементы списка неэффективно, что может
        привести к неожиданному поведению и падению производительности.
      </p>
      <h3>Основные правила использования key:</h3>
      <h4>1. Используй уникальные значения</h4>
      <p>
        key должен быть уникальным для каждого элемента. Лучше всего
        использовать стабильные идентификаторы, такие как ID из данных
      </p>
      <h4>2. Не используй индекс массива</h4>
      <p>
        Использование индекса как key может вызвать баги, особенно при изменении
        порядка элементов в списке.
      </p>
      <h4>3. Сохраняй стабильность ключей</h4>
      <p>
        Убедись, что значение key не меняется между рендерами, иначе React будет
        считать элемент новым и удалять старый.
      </p>
      <h2>Fragment</h2>
      <p>
        <strong>Fragment — это</strong> вспомогательный компонент, который
        позволяет оборачивать несколько дочерних элементов без добавления
        лишнего элемента в DOM.
        <br /> Это полезно, если тебе нужно вернуть несколько элементов, но ты
        не хочешь создавать дополнительный {`<div>`} или другой контейнер.
      </p>
      <h3>Фрагмент можно использовать двумя способами:</h3>
      <h4>1. С помощью тега {`<React.Fragment>`}:</h4>

      <SyntaxHighlighter language="jsx">{code1}</SyntaxHighlighter>
      <h4>2. С помощью короткого синтаксиса ({`<>`}):</h4>
      <SyntaxHighlighter language="jsx">{code2}</SyntaxHighlighter>
      <h2>Refs</h2>
      <p>
        <strong>Refs</strong> позволяют получить доступ к DOM-элементам или
        компонентам напрямую.
        <br />
        Это своего рода «обходной путь», который даёт тебе возможность
        взаимодействовать с элементами вне обычного React-потока данных.
      </p>
      <SyntaxHighlighter language="jsx">{code3}</SyntaxHighlighter>
      <h3>ref для хранения значений между рендерами</h3>
      <p>
        <strong>useRef</strong> в React можно использовать не только для работы
        с DOM, но и для хранения данных между рендерами без их повторного
        вызова.
      </p>
      <SyntaxHighlighter language="jsx">{code4}</SyntaxHighlighter>
      <h2>React.StrictMode</h2>
      <p>
        <strong>React.StrictMode – это</strong> инструмент, встроенный в React,
        который помогает разработчикам выявлять потенциальные проблемы в
        приложениях. Он добавляет дополнительные проверки и предупреждения как
        для компонентов, так и для методов жизненного цикла, что позволяет более
        надежно разрабатывать и поддерживать кодовую базу.
      </p>
      <h3>Основные преимущества React.StrictMode:</h3>
      <ul>
        <li>
          <strong>Выявление небезопасных методов жизненного цикла:</strong>{" "}
          Уведомляет о методах, которые могут вызвать проблемы в будущем.
        </li>
        <li>
          <strong>Предупреждения об использовании устаревших API:</strong>{" "}
          Помогает обнаружить и устранить использование устаревших и
          небезопасных API.
        </li>
        <li>
          <strong>Обнаружение побочных эффектов:</strong> Помогает находить и
          устранять ошибки, связанные с побочными эффектами в методах жизненного
          цикла.
        </li>
        <li>
          <strong>Улучшение производительности:</strong> Помогает оптимизировать
          приложение, выявляя потенциальные проблемы с производительностью.
        </li>
      </ul>
      <p>
        Использование React.StrictMode в приложении достаточно простое. Его
        можно обернуть вокруг всего приложения или вокруг отдельных компонентов.
      </p>
      <SyntaxHighlighter language="jsx">{code5}</SyntaxHighlighter>

      <hr />
      <h5>Ссылки на документацию:</h5>
      <a
        href="https://ru.legacy.reactjs.org/docs/lists-and-keys.html"
        target="_blank"
      >
        https://ru.legacy.reactjs.org/docs/lists-and-keys.html
      </a>
      <br />
      <a
        href="https://ru.legacy.reactjs.org/docs/fragments.html"
        target="_blank"
      >
        https://ru.legacy.reactjs.org/docs/fragments.html
      </a>
      <br />
      <a
        href="https://legacy.reactjs.org/docs/refs-and-the-dom.html"
        target="_blank"
      >
        https://legacy.reactjs.org/docs/refs-and-the-dom.html
      </a>
      <br />
      <a
        href="https://ru.legacy.reactjs.org/docs/strict-mode.html"
        target="_blank"
      >
        https://ru.legacy.reactjs.org/docs/strict-mode.html
      </a>
    </>
  );
}

export default Dop;
