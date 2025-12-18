import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";

function State() {
  const code1 = `import React, { useState } from 'react';

const [state, setState] = useState(initialState);`;
  const code2 = `import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Значение счётчика: {count}</p>
      <button onClick={() => setCount((prevCount) => prevCount + 1)}>Увеличить</button>
    </div>
  );
}`;
  const code3 = `setState((prevState) => prevState + 1);`;
  return (
    <>
      <h1>1.3 State</h1>
      <p>
        <strong>State — это </strong> место, где компонент хранит свои
        динамические данные.
      </p>
      <h2>Создание и использование state</h2>
      <p>
        В функциональных компонентах для работы с state используется хук
        <strong> useState</strong>. Он возвращает <strong>массив</strong> из
        двух элементов:
      </p>
      <ul>
        <li>
          <strong>state</strong>: текущее значение состояния
        </li>
        <li>
          <strong>setState</strong>: функцию для его обновления.{" "}
        </li>
      </ul>
      <p>
        Принимает <strong>initialState</strong>: начальное значение состояния.
      </p>
      <SyntaxHighlighter language="jsx">{code1}</SyntaxHighlighter>
      <SyntaxHighlighter language="jsx">{code2}</SyntaxHighlighter>
      <ul>
        <li>
          <strong>useState(0)</strong> устанавливает начальное значение
          счётчика.
        </li>
        <li>
          <strong>setCount </strong> обновляет значение.
        </li>
      </ul>
      <h2>Изменение state</h2>
      <p>
        State неизменяем напрямую. Для изменения используем{" "}
        <strong>setState</strong>
      </p>
      <h4 style={{ textDecoration: "underline" }}>
        ! setState — асинхронный !
      </h4>
      <p>
        Обновление state происходит асинхронно. Если нужно обновить состояние на
        основе его текущего значения, используй функцию:
      </p>
      <SyntaxHighlighter language="jsx">{code3}</SyntaxHighlighter>
      <h2>Перерисовка</h2>
      <p>
        Когда state обновляется, React автоматически перерисовывает компонент.
        Это делает работу с интерфейсом более удобной, но может привести к
        лишним обновлениям, если state изменяется слишком часто.
      </p>
      <hr />
      <h5>Ссылка на документацию:</h5>
      <a
        href="https://ru.legacy.reactjs.org/docs/faq-state.html"
        target="_blank"
      >
        https://ru.legacy.reactjs.org/docs/faq-state.html
      </a>
    </>
  );
}

export default State;
