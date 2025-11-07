// Загрузчик footer - встроенный HTML
function loadFooter() {
  console.log('Загружаем footer...');
  const footerContainer = document.getElementById('footer-container');
  if (!footerContainer) {
    console.error('Элемент footer-container не найден');
    return;
  }
  console.log('Элемент footer-container найден, вставляем HTML...');

  // Встроенный HTML footer
  const footerHTML = `
<footer class="pt-5">
  <div class="container">
  <div class="container pt-5" id="contacts">
                    <h5 class="h5-work">Контакты</h5>
                    </div>
    <div class="col-12 text-center pb-5">
      <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1994.4333277759738!2d30.244429077114283!3d60.00788997495004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4696343220070617%3A0x7f3610a6a589a7ae!2z0KHRgtCw0YDQvtC00LXRgNC10LLQtdC90YHQutCw0Y8g0YPQuy4sIDM2INC70LjRgi4g0JAsINCh0LDQvdC60YIt0J_QtdGC0LXRgNCx0YPRgNCzLCAxOTczNzI!5e0!3m2!1sru!2sru!4v1687270695331!5m2!1sru!2sru" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
    </div>
  </div>
  <div class="container border-bottom">
    <div class="row">
      <div class="col-sm-12 col-md-6 col-lg-3 text-center">
        <img src="images/logo/logo2.svg" alt="">
      </div>
      <div class="col-sm-12 col-md-6 col-lg-3 text-center">
        <p class="p-footer1">Контакты</p>
        <p class="p-footer2">+7 (812) 123-45-67</p>
        <p class="p-footer2">+7 (911) 123-45-67</p>
        <p class="p-footer2">Новоостровский проспект, дом 36 лит. С</p>
      </div>
      <div class="col-sm-12 col-md-6 col-lg-3 text-center">
        <p class="p-footer1">Режим работы</p>
        <p class="p-footer2">C 10:00 до 21:00 (Пн-Пт)</p>
        <p class="p-footer2">С 11:00 до 20:00 (Сб-Вс)</p>
      </div>
      <div class="col-sm-12 col-md-6 col-lg-3 text-center">
        <p class="p-footer1">Мы в Instagram</p>
        <img src="images/logo/logo1.svg" class="logo-footer text-end">
      </div>
    </div>
  </div>
  <div class="container pt-3">
    <div class="row">
      <div class="col-12 text-center">
        <p class="p-footer3">Copyright © 2017 - 2022</p>
      </div>
    </div>
  </div>
</footer>`;

  // Вставляем HTML
  footerContainer.innerHTML = footerHTML;
  console.log('Footer успешно загружен!');
}

// Загружаем footer после загрузки DOM
document.addEventListener('DOMContentLoaded', loadFooter);

// Альтернативная загрузка если DOMContentLoaded уже произошел
if (document.readyState === 'loading') {
  // DOM еще загружается, ждем DOMContentLoaded
} else {
  // DOM уже загружен, загружаем footer сразу
  loadFooter();
}
