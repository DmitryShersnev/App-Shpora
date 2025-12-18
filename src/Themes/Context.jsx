import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";

function Context() {
  const code1 = `import React from 'react';

const MyContext = React.createContext();

export default MyContext;`;
  const code2 = `import React from 'react';
import MyContext from './MyContext';
import ComponentA from './ComponentA';

const App = () => {
  const value = 'Hello, Context!';

  return (
    <MyContext.Provider value={value}>
      <ComponentA />
    </MyContext.Provider>
  );
}

export default App;`;
  const code3 = `import React, { useContext } from 'react';
import MyContext from './MyContext';
import ComponentB from './ComponentB';

function ComponentA() {
  const value = useContext(MyContext);

  return (
    <div>
      <h2>Component A</h2>
      <p>Received value from Context: {value}</p>
      <ComponentB />
    </div>
  );
}

export default ComponentA;`;

  return (
    <>
      <h1>2.4 Context</h1>
      <p>
        <strong>Context — это </strong> cпособ передачи данных через дерево
        компонентов без явной передачи пропсов от родительских компонентов к
        дочерним.
      </p>
      <h3>Шаг 1: Создание контекста</h3>
      <p>
        Cоздать контекст с помощью функции{" "}
        <strong>createContext() из модуля react</strong>.{" "}
      </p>

      <SyntaxHighlighter language="jsx">{code1}</SyntaxHighlighter>
      <h3>Шаг 2: Предоставление значения контекста</h3>
      <p>
        Затем нужно предоставить значение контекста внутри
        компонента-провайдера. Компонент-провайдер обертывает дерево
        компонентов, которым нужен доступ к контексту.
      </p>

      <SyntaxHighlighter language="jsx">{code2}</SyntaxHighlighter>
      <h3>Шаг 3: Использование хука useContext</h3>
      <p>
        Теперь можно использовать хук <strong>useContext</strong> внутри
        функционального компонента, чтобы получить доступ к значению контекста.
      </p>

      <SyntaxHighlighter language="jsx">{code3}</SyntaxHighlighter>

      <hr />
      <h5>Ссылка на документацию:</h5>
      <a href="https://legacy.reactjs.org/docs/context.html" target="_blank">
        https://legacy.reactjs.org/docs/context.html
      </a>
    </>
  );
}

export default Context;
