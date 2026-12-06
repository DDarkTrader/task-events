/**
 * 1. Кнопка "Удали меня"
 */
export function createButton() {
    const button = document.createElement('button');
    button.textContent = 'Удали меня';

    // При клике удаляем кнопку со страницы
    button.addEventListener('click', () => {
        button.remove();
    });

    document.body.append(button);
}

/**
 * 2. Маркированный список с title
 */
export function createArrList(arr) {
    const ul = document.createElement('ul');

    arr.forEach((text) => {
        const li = document.createElement('li');
        li.textContent = text;

        // При наведении мыши добавляем атрибут title
        li.addEventListener('mouseover', () => {
            li.title = text;
        });

        ul.append(li);
    });

    document.body.append(ul);
}

/**
 * 3. Ссылка с добавлением href при первом клике
 */
export function createLink() {
    const a = document.createElement('a');
    a.href = 'https://tensor.ru/';
    a.textContent = 'tensor';

    let isFirstClick = true;

    a.addEventListener('click', (event) => {
        if (isFirstClick) {
            event.preventDefault(); // Отменяем переход по ссылке
            a.textContent += ' ' + a.href; // Дописываем href
            isFirstClick = false;
        }
        // При втором клике ничего не делаем — переход произойдет по умолчанию
    });

    document.body.append(a);
}

/**
 * 4. Список с добавлением пунктов и восклицательных знаков
 */
export function createList() {
    const ul = document.createElement('ul');
    const firstLi = document.createElement('li');
    firstLi.textContent = 'Пункт';
    ul.append(firstLi);

    const button = document.createElement('button');
    button.textContent = 'Добавить пункт';

    // Функция для навешивания обработчика на li
    const attachLiHandler = (li) => {
        li.addEventListener('click', () => {
            li.textContent += '!';
        });
    };

    // Навешиваем обработчик на первый li
    attachLiHandler(firstLi);

    // Обработчик для кнопки
    button.addEventListener('click', () => {
        const newLi = document.createElement('li');
        newLi.textContent = 'Пункт';
        attachLiHandler(newLi); // Навешиваем обработчик на новый li
        ul.append(newLi);
    });

    document.body.append(ul);
    document.body.append(button);
}
