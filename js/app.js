// Точка входа для JS-логики статического этапа проекта «Личный кабинет студента».
//
// Блок 3 (JavaScript: необходимый минимум): валидация формы логина,
// работа с массивами/объектами данных.
//
// Блок 4 (DOM + события): обработка событий, ручное переключение «страниц»,
// вывод оценок из JS-массива в DOM.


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


const grades = [
  { subject: "Проектирование интерфейсов", semester: 3, grade: 5 },
  { subject: "Базы данных", semester: 3, grade: 4 },
  { subject: "Операционные системы", semester: 2, grade: 4 },
  { subject: "Веб-разработка", semester: 2, grade: 5 },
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


function getBestSubject(grades) {
  let best = grades[0]; // начнём с первого предмета

  for (let i = 1; i < grades.length; i++) {
    if (grades[i].grade > best.grade) {
      best = grades[i];
    }
  }

  return best;
}

console.log(getBestSubject(grades));