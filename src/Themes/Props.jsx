import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";

function Props() {
  const code1 = `function UserProfile(props) {
  return (
    <div>
      <p>Имя: {props.name}</p>
      <p>Пол: {props.isMan ? 'Мужчина' : 'Женщина'}</p>
    </div>
  );
}

<UserProfile name={'Димон'} isMan={true} />;`;
  const code2 = `function UserProfile({name, isMan}) {
  return (
    <div>
      <p>Имя: {name}</p>
      <p>Пол: {isMan ? 'Мужчина' : 'Женщина'}</p>
    </div>
  );
}

<UserProfile name={'Димон'} isMan={true} />;`;
  const code3 = `function Container(props) {
  return <div className="container">{props.children}</div>;
}

<Container>
  <h2>Заголовок, который передается как children</h2>
  <p>Абзац, который передается как children</p>
</Container>`;
  return (
    <>
      <h1>1.2 Props</h1>
      <p>
        <strong>Props — это </strong> объект, содержащий данные, которые
        передаются в компонент из его родителя.
      </p>
      <p>
        Props позволяют создавать <strong>динамичные компоненты</strong>,
        которые могут отображать разные данные. С props можно легко передавать
        данные внутрь сложной структуры компонентов.
      </p>
      <strong>Пример компонента с props:</strong>
      <SyntaxHighlighter language="jsx">{code1}</SyntaxHighlighter>
      <h2>Деструктуризация props</h2>
      <SyntaxHighlighter language="jsx">{code2}</SyntaxHighlighter>
      <h2>props.children</h2>
      <p>
        <strong>props.children — это</strong> специальное свойство, которое
        автоматически передаётся в компонент, если внутри него вложены другие
        компоненты или элементы. Это позволяет создавать гибкие и универсальные
        компоненты.
      </p>
      <strong>Пример:</strong>
      <SyntaxHighlighter language="jsx">{code3}</SyntaxHighlighter>
      <h3 style={{ textDecoration: "underline" }}>
        ! ВАЖНО: Пропсы неизменяемы, их нельзя изменять напрямую !
      </h3>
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

export default Props;
