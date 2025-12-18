import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";

function Routing() {
  const code1 = `npm install react-router`;
  const code2 = `import { BrowserRouter } from 'react-router';`;
  const code3 = `import React from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter } from 'react-router';
import App from './App';

ReactDOM.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
  document.getElementById('root')
);';`;
  const code4 = `import { Routes, Route } from 'react-router';

// ...

<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/about" element={<About />} />
  <Route path="/contact" element={<Contact />} />
</Routes>`;
  const code5 = `import { Link } from 'react-router';

// ..

<Link to="/">Главная</Link>
<Link to="/about">О нас</Link>
<Link to="/contact">Контакты</Link>`;
  const code6 = `import { NavLink } from 'react-router';

// ...

<NavLink
  to="/faq"
  className={isActive =>
    "nav-link" + (!isActive ? " unselected" : "")
  }>
  FAQs
</NavLink>

<NavLink
to="/messages"
className={({ isActive }) =>
isActive ? "text-red-500" : "text-black"
	}>
Messages
</NavLink>`;
  const code7 = `import { useNavigate } from 'react-router';

// ...

const Home = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/about');
  };

  return (
    <div>
      <h1>Домашняя страница</h1>
      <button onClick={handleClick}>Перейти к странице О нас</button>
    </div>
  );
};`;
  const code8 = `import { useParams } from 'react-router';

// ...

const UserProfile = () => {
  const params = useParams();

  return (
    <div>
      <h1>Профиль пользователя: {params.username}</h1>
    </div>
  );
};`;
  const code9 = `import { useLocation } from 'react-router';

// ...

const Page = () => {
  const location = useLocation();

  return (
    <div>
      <h1>Текущий URL: {location.pathname}</h1>
    </div>
  );
};`;
  const code10 = `import { Outlet } from 'react-router';

// ...

const App = () => {
  return (
    <div>
      <h1>Мое приложение</h1>
      <nav>
        {/* Навигационные ссылки */}
      </nav>
      <div>
        <Outlet />
      </div>
    </div>
  );
};`;

  return (
    <>
      <h1>3.1 Роутинг</h1>
      <p>
        Роутинг обеспечивает плавную навигацию между разделами приложения, не
        перезагружая страницу. Он позволяет обновлять только необходимые
        компоненты или данные, улучшая пользовательский опыт
      </p>
      <h2>React Router</h2>
      <p>
        React Router упрощает определение маршрутов и вводит новые возможности
        для вложенных маршрутов и переходов.{" "}
      </p>
      <h3>Установка и настройка React Router</h3>

      <SyntaxHighlighter language="jsx">{code1}</SyntaxHighlighter>
      <h3>Импорт и использование BrowserRouter</h3>
      <p>
        1. В файле, где вы хотите использовать React Router, добавьте следующий
        импорт:
      </p>
      <SyntaxHighlighter language="jsx">{code2}</SyntaxHighlighter>
      <p>
        2. Затем оберни приложение в компонент BrowserRouter. Это можно сделать
        в корневом файле проекта
      </p>
      <SyntaxHighlighter language="jsx">{code3}</SyntaxHighlighter>
      <h3>Основные компоненты React Router</h3>
      <h4>1. Routes</h4>
      <p>
        <strong>Routes - это</strong> компонент-контейнер, в котором определяют
        все маршруты в приложении.{" "}
      </p>
      <h4>2. Route</h4>
      <p>
        <strong>Route - это</strong> компонент, который определяет отдельный
        маршрут внутри Routes. Каждый Route имеет свой путь{" "}
        <strong>(path)</strong> и элемент <strong>(element)</strong>, который
        будет отображаться, когда маршрут совпадает.
      </p>
      <SyntaxHighlighter language="jsx">{code4}</SyntaxHighlighter>
      <h4>3. Link</h4>
      <p>
        <strong>Link</strong> используется для создания ссылок для навигации
        между маршрутами в приложении.
      </p>
      <SyntaxHighlighter language="jsx">{code5}</SyntaxHighlighter>
      <h4>4. NavLink</h4>
      <p>
        <strong>NavLink</strong> позволяет создавать активные ссылки по текущему
        активному маршруту.
      </p>
      <SyntaxHighlighter language="jsx">{code6}</SyntaxHighlighter>
      <h4>5. useNavigate</h4>
      <p>
        <strong>useNavigate - это</strong> хук, который позволяет перенаправлять
        пользователя на другие маршруты в React Router.
      </p>
      <SyntaxHighlighter language="jsx">{code7}</SyntaxHighlighter>
      <h4>6. useParams</h4>
      <p>
        <strong>useParams - это</strong> хук, который позволяет получать
        параметры из маршрута в React Router.
      </p>
      <SyntaxHighlighter language="jsx">{code8}</SyntaxHighlighter>
      <h4>7. useLocation</h4>
      <p>
        <strong>useLocation - это</strong> хук, который позволяет получать
        информацию о текущем URL и его параметрах в React Router.
      </p>
      <SyntaxHighlighter language="jsx">{code9}</SyntaxHighlighter>
      <h4>8. Outlet</h4>
      <p>
        <strong>Outlet </strong> играет ключевую роль в отображении компонентов,
        соответствующих текущему маршруту. Когда ты используешь Outlet, он
        служит контейнером для отображения компонентов, которые соответствуют
        маршрутам в твоем приложении.
      </p>
      <SyntaxHighlighter language="jsx">{code10}</SyntaxHighlighter>

      <hr />
      <h5>Ссылка на документацию:</h5>
      <a href="https://reactrouter.com/start/framework/routing" target="_blank">
        https://reactrouter.com/start/framework/routing
      </a>
    </>
  );
}

export default Routing;
