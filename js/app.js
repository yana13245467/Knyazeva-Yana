// Точка входа для JS-логики статического этапа проекта «Личный кабинет студента».
//
// Блок 3 (JavaScript: необходимый минимум): валидация формы логина,
// работа с массивами/объектами данных.
//
// Блок 4 (DOM + события): обработка событий, ручное переключение «страниц»,
// вывод оценок из JS-массива в DOM.


// Точка входа для JS-логики статического этапа проекта «Личный кабинет студента».

function validateLogin(login, password) {
  if (login === "" || password === "") {
    return "Заполните оба поля";
  }

  if (login === "12345" && password === "123") {
    return "Добро пожаловать!";
  }

  return "Неверный логин или пароль";
}

console.log(validateLogin("", ""));
console.log(validateLogin("12345", "wrong"));
console.log(validateLogin("12345", "123"));


// Оценки за 1–4 семестры: пары 1–2 и 3–4 относятся к разным учебным годам.

const grades = [
  { subject: "Информатика", semester: 1, grade: 5 },
  { subject: "Математика", semester: 1, grade: 4 },
  { subject: "Операционные системы", semester: 2, grade: 4 },
  { subject: "Веб-разработка", semester: 2, grade: 4 },
  { subject: "Проектирование интерфейсов", semester: 3, grade: 5 },
  { subject: "Базы данных", semester: 3, grade: 4 },
  { subject: "Тестирование ПО", semester: 4, grade: 5 },
  { subject: "Архитектура приложений", semester: 4, grade: 5 },
];

function getGradesBySemester(grades, semester) {
  return grades.filter(function (item) {
    return item.semester === semester;
  });
}

function getAverageGrade(grades) {
  const total = grades.reduce(function (sum, item) {
    return sum + item.grade;
  }, 0);

  return total / grades.length;
}

console.log(getGradesBySemester(grades, 3));
console.log(getAverageGrade(grades));


function getAverageGradeBySemester(grades, semester) {
  const semesterGrades = getGradesBySemester(grades, semester);
  return getAverageGrade(semesterGrades);
}

console.log(getAverageGradeBySemester(grades, 3));


// Итог за пару семестров одного учебного года (1–2 или 3–4).
function getYearAverage(grades, semesterA, semesterB) {
  const yearGrades = grades.filter(function (item) {
    return item.semester === semesterA || item.semester === semesterB;
  });

  return getAverageGrade(yearGrades);
}

const year12 = getYearAverage(grades, 1, 2);
const year34 = getYearAverage(grades, 3, 4);

console.log(`Семестры 1–2: итог ${year12}`);
console.log(`Семестры 3–4: итог ${year34}`);


function getBestSubject(grades) {
  let best = grades[0];

  for (let i = 1; i < grades.length; i++) {
    if (grades[i].grade > best.grade) {
      best = grades[i];
    }
  }

  return best;
}

console.log(getBestSubject(grades));



const loginForm = document.querySelector(".login-form");

if (loginForm) {
  const message = document.querySelector("#login-message");
  const loginInput = document.querySelector("#login");
  const pwdInput = document.querySelector("#pwd");

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const login = loginInput.value.trim();
    const password = pwdInput.value.trim();

    // Подсветка пустых полей (проверка в JS, а не через required).
    loginInput.classList.toggle("input--error", login === "");
    pwdInput.classList.toggle("input--error", password === "");

    if (login === "" || password === "") {
      message.textContent = "Заполните оба поля";
      message.classList.remove("message--success");
      message.classList.add("message--error");
      return;
    }

    message.textContent = validateLogin(login, password);

    const isSuccess = login === "12345" && password === "123";
    message.classList.toggle("message--success", isSuccess);
    message.classList.toggle("message--error", !isSuccess);
  });

  // Снимаем красную рамку, как только в поле появилось значение.
  [loginInput, pwdInput].forEach((input) => {
    input.addEventListener("input", () => {
      if (input.value.trim() !== "") {
        input.classList.remove("input--error");
      }
    });
  });
}

const tabButtons = document.querySelectorAll(".tab-button");
const tabPanels = document.querySelectorAll(".tab-panel");

if (tabButtons.length > 0) {
  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabButtons.forEach((b) => b.classList.remove("is-active"));
      tabPanels.forEach((p) => p.classList.add("is-hidden"));

      btn.classList.add("is-active");

      const target = document.querySelector(btn.dataset.target);
      if (target) {
        target.classList.remove("is-hidden");
      }
    });
  });
}

const gradesList = document.querySelector("#grades-list");

if (gradesList) {
  grades.forEach((g) => {
    const item = document.createElement("li");
    item.textContent = `${g.subject} — ${g.grade} (${g.semester} семестр)`;
    gradesList.appendChild(item);
  });
}