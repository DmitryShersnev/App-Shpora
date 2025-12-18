import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";

function Components() {
  const code1 = `function Greeting() {
  return <h1>Привет, Димон!</h1>;
}
<Greeting />`;
  const code2 = `import React, { Component } from 'react';

class Greeting extends Component {
  render() {
    return <h1>Привет, Димон!</h1>;
  }
}
<Greeting />;`;
  return (
    <>
      <h1>1.1 Components</h1>
      <p>
        <strong>Компоненты - это </strong>небольшие, переиспользуемые кусочки
        кода, которые управляют отображением и поведением пользовательского
        интерфейса.
      </p>
      <p>Компоненты позволяют разбить интерфейс на независимые части.</p>
      <h2>Виды компонентов:</h2>
      <strong>1. Функциональные компоненты</strong>
      <p>
        Это простые функции, которые принимают props и возвращают JSX. Они
        являются наиболее современным и популярным способом написания
        компонентов.
      </p>
      <SyntaxHighlighter language="jsx">{code1}</SyntaxHighlighter>
      <strong>2. Классовые компоненты</strong>
      <p>Это компоненты, которые создаются с использованием классов.</p>
      <SyntaxHighlighter language="jsx">{code2}</SyntaxHighlighter>
      <hr />
      <h5>Ссылка на документацию:</h5>
      <a
        href="https://ru.legacy.reactjs.org/docs/components-and-props.html"
        target="_blank"
      >
        https://ru.legacy.reactjs.org/docs/components-and-props.html
      </a>
    </>
  );
}

export default Components;
