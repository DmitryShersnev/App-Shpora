import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";

function LifeCycle() {
  const code1 = `class MyComponent extends React.Component {
  constructor (props) {
    super(props)
    this.state = { count: 0 }
    this.increment = this.increment.bind(this)
  }

  increment () {
    this.setState({ count: this.state.count + 1 })
  }

  componentDidMount () {
    // Здесь можно выполнять запросы к серверу.
    console.log('Компонент был смонтирован!')
  }

  render () {
    return (
      <div>
        <p>Количество: {this.state.count}</p>
        <button onClick={this.increment}>Увеличить</button>
      </div>
    )
  }
}`;
  const code2 = `class MyComponent extends React.Component {
  shouldComponentUpdate (nextProps, nextState) {
    // В этом примере компонент будет обновляться только при изменении свойства name.
    return nextProps.name !== this.props.name
  }

  componentDidUpdate (prevProps, prevState) {
    // Здесь можно выполнять действия после обновления компонента.
    console.log('Компонент был обновлен!')
  }

  render () {
    return <div>Hello, {this.props.name}!</div>
  }
}`;
  const code3 = `import React from 'react'

class WillUnmountExample extends React.Component {
  constructor (props) {
    super(props)
    this.state = {
      time: 0
    }
  }

  componentDidMount () {
    this.timerID = setInterval(() => {
      this.setState(prevState => ({
        time: prevState.time + 1
      }))
    }, 1000)
  }

  componentWillUnmount () {
    clearInterval(this.timerID)
    alert('Компонент удален из DOM')
  }

  render () {
    return (
      <div>
        <p>Время: {this.state.time} секунд</p>
      </div>
    )
  }
}`;
  const code4 = `import React, { useState, useEffect } from 'react';

const Example = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log('Компонент был монтирован');
    return () => {
      console.log('Компонент будет размонтирован');
    };
  }, []); // Пустой массив зависимостей и возвращает функцию, 
					// а значит выполнится только при монтировании и размонтировании

  return (
    <div>
      <p>Счетчик: {count}</p>
      <button onClick={() => setCount((count) => count + 1)}>Увеличить</button>
    </div>
  );
}

export default Example;`;
  const code5 = `import React, { useState, useEffect } from "react";

const Example = () => {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setMessage('Счётчик изменён на {count}');
  }, [count]); // Зависимость [count] - выполнится при изменении состояния count

  return (
    <div>
      <p>{message}</p>
      <p>Счетчик: {count}</p>
      <button onClick={() => setCount((count) => count + 1)}>Увеличить</button>
    </div>
  );
};

export default Example;`;

  return (
    <>
      <h1>1.4 Life Cycle</h1>
      <p>
        <strong>Life Cycle</strong> (жизненный цикл) - это этапы, через которые
        проходит компонент в процессе работы.
      </p>
      <h2>Основные этапы жизненного цикла компонента:</h2>
      <ul>
        <li>
          <strong>Монтирование (Mounting) - это</strong> этап, когда компонент
          создаётся и вставляется в DOM.
        </li>
        <li>
          <strong>Обновление (Updating) - это</strong> этап, когда компонент
          обновляется в результате изменения его props или state.
        </li>
        <li>
          <strong>Размонтирование (Unmounting) - это</strong> этап, когда
          компонент удаляется из DOM.
        </li>
      </ul>
      <h2>Жизненный цикл классовых компонентов:</h2>
      <h3>1. Mounting (Монтирование):</h3>
      <ul>
        <li>
          <strong>constructor():</strong> Вызывается при создании экземпляра
          компонента. Используется для инициализации состояния и привязки
          методов.
        </li>
        <li>
          <strong>render(): </strong> Отрисовывает компонент и возвращает React
          элементы.
        </li>
        <li>
          <strong>componentDidMount(): </strong> Вызывается после рендеринга
          компонента и его добавления в DOM. Используется для выполнения
          запросов к серверу, подписки на события и других побочных эффектов.
        </li>
      </ul>
      <SyntaxHighlighter language="jsx">{code1}</SyntaxHighlighter>
      <h3>2. Updating (Обновление):</h3>
      <ul>
        <li>
          <strong>shouldComponentUpdate(nextProps, nextState):</strong>{" "}
          Вызывается перед обновлением компонента. Используется для оптимизации
          перерисовки компонента путем возврата false, если обновление не
          требуется.
        </li>
        <li>
          <strong>render(): </strong> Отрисовывает компонент и возвращает React
          элементы.
        </li>
        <li>
          <strong>componentDidUpdate(prevProps, prevState):</strong> Вызывается
          после обновления компонента и его рендеринга. Используется для
          выполнения дополнительных действий после обновления компонента,
          например, для выполнения запросов к серверу на основе новых пропсов.
        </li>
      </ul>

      <SyntaxHighlighter language="jsx">{code2}</SyntaxHighlighter>
      <h3>3. Unmounting (Размонтирование):</h3>
      <ul>
        <li>
          <strong>componentWillUnmount():</strong>
          Вызывается перед удалением компонента из DOM. Используется для
          выполнения необходимых очисток, отписки от событий и освобождения
          ресурсов.
        </li>
      </ul>

      <SyntaxHighlighter language="jsx">{code3}</SyntaxHighlighter>
      <h2>Жизненный цикл функциональных компонентов:</h2>
      <p>
        Вместо классовых методов жизненного цикла здесь применяется хук{" "}
        <strong>useEffect</strong>.<br />
        Первым параметром он принимает <strong>функцию</strong>, которая должна
        выполниться при монтировании компонента и при каждом обновлении.
        <br />
        Вторым параметром принимает <strong>массив зависимостей</strong>,
        который определяет, на что конкретно должен реагировать useEffect. Если
        массив пуст, useEffect выполняется только при монтировании и
        размонтировании. Если в массиве указаны определенные значения, то
        useEffect будет выполняться только тогда, когда эти значения изменяются.
      </p>
      <h3>1. Mounting (Монтирование):</h3>
      <ul>
        <li>
          <strong>
            useEffect(() ={`>`} {`{}`}, []) :
          </strong>{" "}
          Заменяет <strong>componentDidMount()</strong>. Выполняет побочные
          эффекты только один раз после монтирования. Передавая пустой массив
          зависимостей [], можно сделать хук useEffect аналогом
          componentDidMount.
        </li>
      </ul>
      <h3>2. Updating (Обновление):</h3>
      <ul>
        <li>
          <strong>
            useEffect(() ={`>`} {`{}`}, [dependency]) :{" "}
          </strong>{" "}
          Заменяет <strong>componentDidUpdate()</strong>. Позволяет указать
          зависимость для выполнения функции только при изменении определенных
          props или state.
        </li>
        <li>
          <strong>
            useEffect(() ={`>`} {`{}`}) :
          </strong>{" "}
          Выполняет функцию после каждого рендеринга компонента. Отрабатывает
          как <strong>componentDidMount() и componentDidUpdate()</strong>.
        </li>
      </ul>

      <h3>3. Unmounting (Размонтирование):</h3>
      <ul>
        <li>
          <strong>
            useEffect(() ={`>`} () ={`>`} {`{}`}) :{" "}
          </strong>
          Заменяет <strong>componentWillUnmount()</strong>. Выполняет очистку и
          отписку от побочных эффектов при размонтировании (удалении из DOM)
          компонента.
        </li>
      </ul>
      <h3>Примеры:</h3>

      <SyntaxHighlighter language="jsx">{code4}</SyntaxHighlighter>
      <hr />
      <SyntaxHighlighter language="jsx">{code5}</SyntaxHighlighter>

      <hr />
      <h5>Ссылка на документацию:</h5>
      <a
        href="https://ru.legacy.reactjs.org/docs/state-and-lifecycle.html"
        target="_blank"
      >
        https://ru.legacy.reactjs.org/docs/state-and-lifecycle.html
      </a>
    </>
  );
}

export default LifeCycle;
