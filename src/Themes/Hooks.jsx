import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";

function Hooks() {
  const code1 = `const [state, dispatch] = useReducer(reducer, initialState);`;
  const code2 = `const reducer = (state, action) => {
  // логика обновления состояния
}`;
  const code3 = `import React, { useId } from 'react';

function FormInput() {
  const id = useId();

  return (
    <div>
      <label htmlFor={id}>Ваше имя:</label>
      <input id={id} type="text" />
    </div>
  );
}

export default FormInput;`;
  const code4 = `const [isPending, startTransition] = useTransition();`;
  const code5 = `import React, { useState, useTransition } from 'react';

function SearchableList({ items }) {
  const [query, setQuery] = useState('');
  const [filteredItems, setFilteredItems] = useState(items);
  const [isPending, startTransition] = useTransition();

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);

    // Обновление списка выполняется как переход, чтобы UI оставался отзывчивым
    startTransition(() => {
      const result = items.filter(item =>
        item.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredItems(result);
    });
  };

  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={handleInputChange}
        placeholder="Поиск..."
      />
      {isPending && <div>Загрузка...</div>}
      <ul>
        {filteredItems.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default SearchableList;`;
  const code6 = `const [optimisticState, updateOptimisticState] = useOptimistic(initialState, optimisticReducer);`;
  const code7 = `import React from 'react';
import { useOptimistic } from 'react'; // Учти, что этот хук находится в экспериментальной версии React

function LikeButton() {
  // Инициализируем оптимистичное состояние лайков как 0
  const [likes, updateLikes] = useOptimistic(0, (state, action) => {
    switch (action.type) {
      case 'increment':
        return state + 1;
      case 'rollback':
        return action.payload; // возвращаем предыдущее значение
      default:
        return state;
    }
  });

  const handleLike = () => {
    const previousLikes = likes; // сохраняем текущее значение для возможного отката
    // Оптимистично увеличиваем лайки
    updateLikes({ type: 'increment' });

    // Имитация запроса к серверу
    fakeServerRequest()
      .then(() => {
        // Запрос успешен – оставляем обновлённое состояние
      })
      .catch(() => {
        // В случае ошибки откатываем состояние к предыдущему значению
        updateLikes({ type: 'rollback', payload: previousLikes });
      });
  };

  return (
    <div>
      <button onClick={handleLike}>👍 Like</button>
      <span> {likes} </span>
    </div>
  );
}

// Функция для имитации запроса к серверу
function fakeServerRequest() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Случайный исход: 50% шанс успеха или ошибки
      Math.random() > 0.5 ? resolve() : reject();
    }, 1000);
  });
}

export default LikeButton;`;

  return (
    <>
      <h1>3.4 ХУКИ (useId, useReducer, useTransition, useOptimistic)</h1>
      <h2>useReducer</h2>
      <p>
        <strong>useReducer – это </strong> хук, который работает похожим образом
        на Redux, но прямо внутри твоего компонента. Вместо того чтобы напрямую
        изменять состояние, ты отправляешь "действия" (actions), а специальная
        функция – редьюсер (reducer) – определяет, как состояние должно
        обновиться.
      </p>

      <SyntaxHighlighter language="jsx">{code1}</SyntaxHighlighter>
      <h4>Принимает:</h4>
      <ul>
        <li>
          <strong>Функцию-редьюсер</strong>, которая принимает текущее состояние
          и действие, а возвращает новое состояние:
        </li>
        <SyntaxHighlighter language="jsx">{code2}</SyntaxHighlighter>
        <li>
          <strong>Начальное состояние (initialState):</strong> Значение, с
          которого начинается состояние.
        </li>
      </ul>
      <h4>Возвращает:</h4>
      <ul>
        <li>
          <strong>state:</strong> Текущее состояние
        </li>
        <li>
          <strong>dispatch:</strong> Функция, которая отправляет действия
          (action) для обновления состояния.
        </li>
      </ul>
      <h2>useId</h2>
      <p>
        <strong>useId — это </strong> встроенный хук, появившийся в React 18,
        который генерирует уникальные идентификаторы. Он особенно полезен для
        создания стабильных и уникальных id для элементов, например, при
        связывании {`<label> с <input>`}.
      </p>
      <SyntaxHighlighter language="jsx">{code3}</SyntaxHighlighter>
      <h2>useTransition</h2>
      <p>
        <strong>useTransition – это </strong> хук, позволяющий помечать
        обновления состояния как «переходы» (transitions). Это значит, что не
        срочные обновления можно выполнять с меньшим приоритетом, чтобы основной
        UI оставался отзывчивым.
      </p>
      <SyntaxHighlighter language="jsx">{code4}</SyntaxHighlighter>
      <ul>
        <li>
          <strong>isPending</strong> — логическое значение, показывающее,
          выполняется ли в данный момент переход.
        </li>
        <li>
          <strong>startTransition</strong> — функция, в которую ты оборачиваешь
          обновления состояния, которые могут быть выполнены с пониженным
          приоритетом.
        </li>
      </ul>
      <SyntaxHighlighter language="jsx">{code5}</SyntaxHighlighter>
      <h2>useOptimistic</h2>
      <p>
        <strong>useOptimistic – это </strong> экспериментальный хук, который
        предоставляет возможность обновлять состояние оптимистично. Его суть в
        том, что ты сразу меняешь отображаемое состояние, а затем асинхронно
        подтверждаешь или откатываешь его, если сервер сообщает об ошибке.
      </p>
      <SyntaxHighlighter language="jsx">{code6}</SyntaxHighlighter>
      <ul>
        <li>
          <strong>optimisticState</strong> — текущее оптимистичное состояние.
        </li>
        <li>
          <strong>updateOptimisticState</strong> — функция для обновления
          состояния, которая принимает действие. Обычно это объект с типом
          обновления и, возможно, дополнительными данными.
        </li>
      </ul>
      <SyntaxHighlighter language="jsx">{code7}</SyntaxHighlighter>

      <hr />
      <h5>Ссылка на документацию:</h5>
      <a
        href="https://legacy.reactjs.org/docs/hooks-reference.html"
        target="_blank"
      >
        https://legacy.reactjs.org/docs/hooks-reference.html
      </a>
    </>
  );
}

export default Hooks;
