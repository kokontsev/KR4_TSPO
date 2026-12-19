const projects = {
    housing: {
        title: "Прогноз стоимости квартир",
        category: "Машинное обучение",
        stack: "Python · Pandas · Scikit-learn",
        description: "Оценить стоимость квартиры по площади, количеству комнат и расположению.",
        data: "Планируется использовать объявления о продаже квартир с характеристиками жилья и ценами.",
        steps: [
            "Проверить данные и обработать пропуски.",
            "Изучить связь характеристик со стоимостью.",
            "Разделить данные на обучающую и тестовую выборки.",
            "Обучить модель и оценить ошибку прогноза."
        ]
    },

    sales: {
        title: "Анализ продаж магазина",
        category: "Анализ данных",
        stack: "Python · Pandas · Matplotlib",
        description: "Изучить динамику выручки и определить популярные категории товаров.",
        data: "Планируется использовать таблицу покупок с датами, товарами, количеством и ценами.",
        steps: [
            "Проверить таблицу покупок.",
            "Рассчитать выручку по месяцам.",
            "Сравнить категории товаров.",
            "Построить графики и сформулировать выводы."
        ]
    },

    reviews: {
        title: "Классификация отзывов",
        category: "Обработка текста",
        stack: "Python · Scikit-learn · NLP",
        description: "Определять положительную или отрицательную тональность отзывов.",
        data: "Планируется использовать отзывы с заранее указанной тональностью.",
        steps: [
            "Очистить тексты отзывов.",
            "Разделить данные на обучающую и тестовую выборки.",
            "Преобразовать тексты в числовые признаки.",
            "Обучить классификатор и оценить качество."
        ]
    }
};

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const project = Object.hasOwn(projects, id) ? projects[id] : null;

if (project) {
    document.title = project.title + " — Data Science";

    document.getElementById("project-title").textContent = project.title;
    document.getElementById("project-category").textContent = project.category;
    document.getElementById("project-stack").textContent = project.stack;
    document.getElementById("project-description").textContent = project.description;
    document.getElementById("project-data").textContent = project.data;

    const stepsList = document.getElementById("project-steps");
    stepsList.replaceChildren();

    for (const step of project.steps) {
        const item = document.createElement("li");
        item.textContent = step;
        stepsList.append(item);
    }
} else {
    document.title = "Проект не найден — Data Science";

    const details = document.querySelector(".project-details");
    const heading = document.createElement("h1");
    heading.textContent = "Проект не найден";

    const message = document.createElement("p");
    message.textContent = "Вернитесь в каталог и выберите существующий проект.";

    details.replaceChildren(heading, message);
}