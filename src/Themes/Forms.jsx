import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";

function Forms() {
  const code1 = `npm install react-hook-form`;
  const code2 = `import { useForm } from 'react-hook-form'`;
  const code3 = `const { register, handleSubmit, formState: { errors } } = useForm()`;
  const code4 = `<form onSubmit={handleSubmit(onSubmit)}>
  {/* Поля формы */}
</form>`;
  const code5 = `<input {...register('name')} />`;
  const code6 = `<input
  type='number'
  {...register('age', {
    required: 'Обязательное поле',
    min: {
     value: 18,
     message: 'Вам должно быть 18 лет или больше'
    }
   })}
 />
<p>{errors.age?.message}</p>`;
  const code7 = `const onSubmit = (data) => {
  console.log(data);
};`;
  const code8 = `<button type="submit">Отправить</button>`;
  const code9 = `npm install formik`;
  const code10 = `import { Formik, Form, Field, ErrorMessage } from 'formik';`;
  const code11 = `<Formik
  initialValues={{ username: '', email: '' }}
  onSubmit={(values) => {
    console.log(values);
  }}
>
	<Form>
  {/* Элементы формы будут здесь */}
	</Form>
</Formik>`;
  const code12 = `<Field type="text" name="username" placeholder="Имя пользователя" />
<ErrorMessage name="username" component="div" />`;
  const code13 = `<Field
  type="email"
  name="email"
  placeholder="Электронная почта"
  validate={(value) => {
    let error;
    if (!value) {
      error = 'Поле обязательно';
    } else if (!/\S+@\S+\.\S+/.test(value)) {
      error = 'Некорректный адрес';
    }
    return error;
  }}
/>
<ErrorMessage name="email" component="div" /`;
  const code14 = `<button type="submit">Отправить</button>`;

  return (
    <>
      <h1>Формы. react-hook-form. formik</h1>

      <h2>React Hook Form</h2>
      <p>
        <strong> React Hook Form - это</strong> библиотека, которая значительно
        упрощает процесс работы с формами в React приложениях. Она позволяет
        создавать интерактивные и дружественные формы с минимумом лишнего кода.
      </p>
      <h3>Установка</h3>

      <SyntaxHighlighter language="jsx">{code1}</SyntaxHighlighter>
      <h3>Использование</h3>
      <h4>1. Импорт библиотеки</h4>
      <p>
        В начале файла, где ты хочешь использовать React Hook Form, импортируй
        необходимые функции:
      </p>
      <SyntaxHighlighter language="jsx">{code2}</SyntaxHighlighter>
      <h4>2. Инициализация Хука</h4>
      <p>
        Внутри функциональной компоненты, вызови хук useForm() для
        инициализации:
      </p>
      <SyntaxHighlighter language="jsx">{code3}</SyntaxHighlighter>
      <h4>3. Создание Формы</h4>

      <SyntaxHighlighter language="jsx">{code4}</SyntaxHighlighter>
      <h4>4. Добавление Полей</h4>
      <p>Начинай описывать поля формы используя register:</p>
      <SyntaxHighlighter language="jsx">{code5}</SyntaxHighlighter>
      <h4>5. Валидация</h4>

      <SyntaxHighlighter language="jsx">{code6}</SyntaxHighlighter>
      <h4>6. Обработка отправки</h4>
      <p>
        Создайте функцию onSubmit, которая будет вызвана при отправке формы:
      </p>
      <SyntaxHighlighter language="jsx">{code7}</SyntaxHighlighter>
      <h4>7. Кнопка отправки</h4>
      <p>Добавьте кнопку отправки, связанную с handleSubmit:</p>
      <SyntaxHighlighter language="jsx">{code8}</SyntaxHighlighter>
      <h2>Formik</h2>
      <p>
        <strong>Formik - это</strong> еще одна библиотека для управления формами
        в приложениях на React. Её основная цель - упростить и облегчить процесс
        работы с формами, сбора данных от пользователя и их валидации.{" "}
      </p>
      <h3>Установка</h3>
      <SyntaxHighlighter language="jsx">{code9}</SyntaxHighlighter>
      <h3>Использование</h3>
      <h4>1. Импорт библиотеки</h4>
      <p>
        В начале файла, где ты хочешь использовать Formik, импортируй
        компоненеты
      </p>
      <SyntaxHighlighter language="jsx">{code10}</SyntaxHighlighter>
      <h4>2. Cоздание Компонента Формы</h4>
      <p>
        Оберни форму в компонент <strong>Formik</strong>, передавая начальные
        значения (initialValues) и функцию обработки отправки (onSubmit):
      </p>
      <SyntaxHighlighter language="jsx">{code11}</SyntaxHighlighter>
      <h4>3. Добавление Полей</h4>
      <p>
        Для каждого поля ввода, используй компонент <strong>Field</strong>,
        передавая ему имя поля:
      </p>
      <SyntaxHighlighter language="jsx">{code12}</SyntaxHighlighter>
      <h4>4. Валидация</h4>
      <p>
        Ты можешь добавить правила валидации прямо в Field, используя атрибут{" "}
        <strong>validate</strong>:
      </p>
      <SyntaxHighlighter language="jsx">{code13}</SyntaxHighlighter>
      <h4>5. Обработка Отправки</h4>
      <p>
        Formik автоматически обрабатывает отправку формы. Вызов функции onSubmit
        будет происходить только если все поля прошли валидацию.
      </p>
      <h4>6. Кнопка Отправки</h4>
      <p>
        Добавь кнопку отправки внутри компонента <strong>Form</strong>:
      </p>
      <SyntaxHighlighter language="jsx">{code14}</SyntaxHighlighter>

      <hr />
      <h5>Ссылка на документацию:</h5>
      <a href="https://legacy.reactjs.org/docs/forms.html" target="_blank">
        https://legacy.reactjs.org/docs/forms.html
      </a>
    </>
  );
}

export default Forms;
