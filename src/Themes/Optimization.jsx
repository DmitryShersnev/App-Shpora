import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";

function Optimization() {
  const code1 = `function App({ number }) {
  const squared = useMemo(() => {
    console.log('Выполняем тяжёлый расчёт...');
    return number ** 2;
  }, [number]);

  return <p>Результат: {squared}</p>;
}`;
  const code2 = `const Child = React.memo(({ onClick }) => {
  console.log('Ререндер Child');
  return <button onClick={onClick}>Нажми</button>;
});

function App() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
  console.log('Клик!');
}, []);

  return (
    <div>
      <Child onClick={handleClick} />
      <button onClick={() => setCount(count => count + 1)}>Обновить {count}</button>
    </div>
  );
}`;
  const code3 = `const LazyComponent = lazy(() => import('./LazyComponent'))`;
  const code4 = `<Suspense fallback={заглушка}>
  {асинхронный компонент}
</Suspense>`;

  return (
    <>
      <h1>
        2.3 Оптимизация (.memo, .lazy, useMemo, useCallback, Suspense,
        Profiler…)
      </h1>
      <h2>React.memo</h2>
      <p>
        <strong>React.memo — это</strong> функция высшего порядка (HOC), которая
        используется для оптимизации функциональных компонентов. <br />
        <strong>
          Она предотвращает ненужные повторные рендеры, если пропсы компонента
          не изменились.
        </strong>
      </p>
      <strong>React.memo(Component, compareFunction)</strong>
      <ul>
        <li>
          <strong>Компонент (обязательный параметр)</strong> – функциональный
          компонент, который нужно мемоизировать.
        </li>
        <li>
          <strong>Функция сравнения пропсов (необязательный параметр) </strong>{" "}
          – кастомная функция для сравнения старых и новых пропсов.
        </li>
      </ul>
      <p>
        <strong>Возвращает:</strong> Новый мемоизированный компонент, который
        ререндерится только при изменении пропсов.
      </p>
      <h2>useMemo</h2>
      <p>
        <strong>useMemo — это</strong> хук для оптимизации производительности,
        который позволяет кэшировать результаты вычислений и избегать ненужных
        пересчётов при каждом рендере.{" "}
      </p>
      <strong>useMemo(() ={`>`} computeValue, [dependencies])</strong>
      <ul>
        <li>
          <strong>Функция</strong> – вычисляемое значение, которое нужно
          кэшировать.
        </li>
        <li>
          <strong>Массив зависимостей </strong> – список значений, при изменении
          которых вычисление будет выполняться заново.
        </li>
      </ul>
      <p>
        <strong>Возвращает:</strong> Мемоизированное (кэшированное) значение –
        результат работы переданной функции.
      </p>

      <SyntaxHighlighter language="jsx">{code1}</SyntaxHighlighter>
      <h2>useCallback</h2>
      <p>
        <strong>useCallback</strong> – мемоизирует функцию внутри компонента –
        т.е. возвращает её же саму между рендерами, если зависимости не
        изменились.
      </p>
      <strong>useCallback(callbackFunction,[dependencies])</strong>
      <ul>
        <li>
          <strong>Функция (callbackFunction) </strong> – функция, которую нужно
          мемоизировать.
        </li>
        <li>
          <strong>Массив зависимостей ([dependencies]) </strong> – сесли
          зависимости не изменились, функция остаётся той же.
        </li>
      </ul>
      <p>
        <strong>Возвращает:</strong> Ту же самую функцию между рендерами (если
        зависимости не изменились).
      </p>
      <SyntaxHighlighter language="jsx">{code2}</SyntaxHighlighter>
      <h2>React.lazy</h2>
      <p>
        В приложениях производительность и скорость загрузки играют ключевую
        роль. С ростом объема кода и количества функциональных возможностей
        приложения увеличивается и время его загрузки.{" "}
        <strong>
          Для улучшения пользовательского опыта и сокращения времени загрузки
        </strong>{" "}
        используется техника, называемая "ленивая загрузка" (lazy loading).
      </p>
      <p>
        <strong>lazy</strong> позволяет загружать компоненты только тогда, когда
        они действительно нужны. Вместо загрузки всего приложения сразу, lazy
        делит код на части и загружает их по мере необходимости.{" "}
      </p>
      <SyntaxHighlighter language="jsx">{code3}</SyntaxHighlighter>
      <h2>Suspense</h2>
      <p>
        <strong>Suspense</strong> позволяет показать "заглушку" (например,
        спиннер) вместо компонента, который ещё загружается, и делает код чище.
      </p>
      <SyntaxHighlighter language="jsx">{code4}</SyntaxHighlighter>
      <h2>Profiler</h2>
      <p>
        <strong>React.Profiler — это</strong> инструмент, встроенный в React,
        который позволяет измерять производительность компонентов приложения. Он
        помогает выявить узкие места и оптимизировать рендеринг, предоставляя
        информацию о времени рендеринга и количестве рендеров.
      </p>
      <p>
        Проп <strong>Profiler</strong> принимает два обязательных пропса:{" "}
        <strong>id и onRender</strong>.{" "}
      </p>
      <p>
        Компонент <strong>id </strong> используется для идентификации
        профилируемого компонента, а <strong>onRender</strong> это функция
        обратного вызова, которая вызывается при каждом рендеринге
        профилируемого компонента или дерева компонентов.{" "}
      </p>
      <hr />
      <h5>Ссылка на документацию:</h5>
      <a
        href="https://ru.legacy.reactjs.org/docs/react-api.html"
        target="_blank"
      >
        https://ru.legacy.reactjs.org/docs/react-api.html
      </a>
    </>
  );
}

export default Optimization;
