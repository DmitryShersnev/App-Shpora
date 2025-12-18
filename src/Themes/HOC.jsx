import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";

function HOC() {
  const code1 = `import React from 'react';

// HOC, который логирует каждый рендер
function withLogger(WrappedComponent) {
  return (props) => {
    console.log('Рендер компонента:', WrappedComponent.name);
    return <WrappedComponent {...props} />;
  };
}

// Пример использования HOC
function MyComponent({ name }) {
  return <p>Привет, {name}!</p>;
}

const MyComponentWithLogger = withLogger(MyComponent);

export default function App() {
  return <MyComponentWithLogger name="Павел" />;
}`;

  return (
    <>
      <h1>2.5 HOС (Higher-Order Components)</h1>
      <p>
        <strong>HOC (Higher-Order Component) — это </strong> функции высшего
        порядка, которые принимают компонент и возвращают новый компонент с
        расширенным функционалом.
      </p>
      <p>
        Они помогают избежать дублирования кода, управлять состоянием,
        обеспечивают абстракцию поведения и позволяют добавлять функциональность
        к компонентам без изменения их кода.
      </p>

      <SyntaxHighlighter language="jsx">{code1}</SyntaxHighlighter>
      <h3>Недостатки HOC:</h3>
      <ul>
        <li>
          <strong>Повышение сложности:</strong> Если HOC вложены друг в друга,
          это может привести к так называемому «адскому дереву компонентов».
        </li>
        <li>
          <strong>Проблемы с производительностью:</strong> Каждый HOC
          оборачивает компонент, что увеличивает глубину дерева компонентов.
        </li>
        <li>
          <strong>Проблемы с именованием:</strong> HOC возвращает новый
          компонент, что может запутать отладку и отображение имени компонента в
          инструментах разработки.
        </li>
      </ul>

      <hr />
      <h5>Ссылка на документацию:</h5>
      <a
        href="https://legacy.reactjs.org/docs/higher-order-components.html"
        target="_blank"
      >
        https://legacy.reactjs.org/docs/higher-order-components.html
      </a>
    </>
  );
}

export default HOC;
