document.addEventListener('DOMContentLoaded', function() {
    console.log('Сайт загружен!');
    
    // Простая интерактивность: alert при клике на заголовок
    document.querySelector('h1').addEventListener('click', function() {
        alert('Привет из простейшего сайта!');
    });
});
