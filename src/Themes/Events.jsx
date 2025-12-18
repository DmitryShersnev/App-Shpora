import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";

function Events() {
  const code1 = `const handleClick = () => {
  console.log('Кликнули!');
}

const MyComponent = () => {
  return (
    <button onClick={handleClick}>Нажми меня</button>
  );
}`;
  const code2 = `const handleChange = (event) => {
  console.log('Изменилось значение:', event.target.value);
}

const MyComponent = () => {
  return (
    <input type="text" onChange={handleChange} />
    или
    <input type="text" onChange={event => handleChange(event)} />
  );
}`;
  const code3 = `const handleSubmit = (event) => {
  event.preventDefault();
  console.log('Форма отправлена!');
}

const MyComponent = () => {
  return (
    <form onSubmit={handleSubmit}>
      {/* поля формы */}
      <button type="submit">Отправить</button>
    </form>
  );`;
  const code4 = `const handleMouseOver = () => {
  console.log('Курсор наведен!');
}

const MyComponent = () => {
  return (
    <div onMouseOver={handleMouseOver}>Наведите курсор на меня</div>
  );
}`;
  const code5 = `const handleKeyDown = (event) => {
  console.log('Нажата клавиша:', event.key);
}

const MyComponent = () => {
  return (
    <input type="text" onKeyDown={handleKeyDown} />
  );
}`;

  return (
    <>
      <h1>2.1 Events</h1>
      <p>
        <strong>Events — это </strong> события, которые позволяют обрабатывать
        действия пользователя, такие как клики, наведение, отправка формы и
        другие.
      </p>
      <h2>1. onClick (Клик)</h2>
      <p>Событие onClick возникает при клике на элементе.</p>
      <SyntaxHighlighter language="jsx">{code1}</SyntaxHighlighter>
      <h2>2. onChange (Изменение)</h2>
      <p>
        Событие onChange возникает при изменении значения элемента формы, такого
        как текстовое поле (input), флажок (checkbox) или выбор элемента списка
        (radio).
      </p>
      <SyntaxHighlighter language="jsx">{code2}</SyntaxHighlighter>
      <p>
        В React, параметр <strong>event</strong> в callback-функции представляет
        объект события, который генерируется при каждом событии.
        <strong>event.target.value</strong> содержит текущее значение input
        элемента.
      </p>
      <h2>3. onSubmit (Отправка формы)</h2>
      <p>
        Событие onSubmit возникает при отправке формы. Оно позволяет выполнить
        действия, связанные с отправкой данных формы на сервер.
      </p>
      <SyntaxHighlighter language="jsx">{code3}</SyntaxHighlighter>
      <h2>4. onMouseOver (Наведение курсора)</h2>
      <p>
        Событие onMouseOver возникает, когда курсор наводится на элемент. Оно
        может использоваться для отображения дополнительной информации или
        изменения состояния компонента при наведении.
      </p>
      <SyntaxHighlighter language="jsx">{code4}</SyntaxHighlighter>
      <h2>5. onKeyDown (Нажатие клавиши)</h2>
      <p>
        Событие onKeyDown возникает при нажатии клавиши на клавиатуре. Оно
        позволяет реагировать на определенные комбинации клавиш или выполнять
        действия на основе нажатых клавиш.
      </p>
      <SyntaxHighlighter language="jsx">{code5}</SyntaxHighlighter>

      <hr />
      <h5>Ссылка на документацию:</h5>
      <a
        href="https://legacy.reactjs.org/docs/handling-events.html"
        target="_blank"
      >
        https://legacy.reactjs.org/docs/handling-events.html
      </a>
    </>
  );
}

export default Events;
