// Загрузчик header - загружает из файла header.html
function loadHeader() {
  console.log('Загружаем header...');
  const headerContainer = document.getElementById('header-container');
  if (!headerContainer) {
    console.error('Элемент header-container не найден');
    return;
  }
  console.log('Элемент header-container найден, загружаем header.html...');

  // Загружаем header.html
  fetch('header.html')
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.text();
    })
    .then(html => {
      console.log('header.html загружен, вставляем HTML...');
      headerContainer.innerHTML = html;
      console.log('Header успешно загружен!');
    })
    .catch(error => {
      console.error('Ошибка при загрузке header.html:', error);
      // Fallback - встроенный HTML header
      const fallbackHTML = `
<nav class="navbar navbar-expand-lg py-4 fixed-top">
   
   <div class="container">
      <button class="navbar-toggler " type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Переключатель навигации">
      <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse border-bottom" id="navbarSupportedContent">
         <ul class=" me-auto navbar-nav mb-2 mb-lg-0 w-100 d-flex justify-content-between nav-fonts mt-xl-3">
            <li class="nav-item">
               <img src="images/logo/logo1.svg" class="img-loto">
            </li>
            <li class="nav-item">
               <a href="index.html" class="nav-link" aria-current="page">Главная</a>
            </li>
            <li class="nav-item">
               <a href="masters.html" class="nav-link" aria-current="page">Мастера</a>
            </li>

            <li class="nav-item">
               <img src="images/logo/logo2.svg">
            </li>
            <li class="nav-item">
               <a href="price.html" class="nav-link" aria-current="page">Цена услуг</a>
            </li>
             <li class="nav-item">
                <a href="#contacts" class="nav-link" aria-current="page">Контакты</a>
             </li>
            <button class="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasNavbar" aria-controls="offcanvasNavbar">
               <span class="navbar-toggler-icon"></span>
               </button>
         </ul> 
         </div>
      </div>
      </nav>

    
          
                  
                  <div class="offcanvas offcanvas-end text-bg-dark" tabindex="-1" id="offcanvasNavbar" aria-labelledby="offcanvasNavbarLabel">
                    <div class="offcanvas-header">
                      
                      <button type="button" class="btn-close btn-close-white" data-bs-dismiss="offcanvas" aria-label="Закрыть"></button>
                    </div>
                    <div class="offcanvas-body">
                     <div class="container">
                        <div class="row">
                           <div class="col-12 mx-2 pt-5">
                         <p class="nav-link1 active p-nav" aria-current="page" href="#">Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
                           Ipsum, adipiscing amet in egestas sem dui, arcu faucibus scelerisque. Nisl est felis id volutpat. 
                           Sed dolor fermentum amet lectus nibh quis. Tortor donec pellentesque leo ac placerat. Morbi.</p>
                           </div>
                        </div>
                     </div>
                     <div class="container">
                        <div class="row">
                           <div class="col-12 mx-2 pt-5">
                           <p class="p-footer1 nav-link1 active" aria-current="page" href="#">Контакты</p>
                           <p class="p-footer2 nav-link1 active" aria-current="page" href="#">+7 (812) 123-45-67</p>
                           <p class="p-footer2 nav-link1 active" aria-current="page" href="#">+7 (911) 123-45-67</p>
                           <p class="p-footer2 nav-link1 active" aria-current="page" href="#">Новоостровский проспект, дом 36 лит. С</p>
                        </div>
                     </div>
                  </div>
                  <div class="container">
                     <div class="row">
                        <div class="col-12 mx-2 pt-5">
                           <p class="p-footer1 nav-link1 active" aria-current="page" href="#">Режим работы</p>
                           <p class="p-footer2 nav-link1 active" aria-current="page" href="#">C 10:00 до 21:00 (Пн-Пт)</p>
                           <p class="p-footer2 nav-link1 active" aria-current="page" href="#">С 11:00 до 20:00 (Сб-Вс)</p>
                        </div>
                     </div>
                  </div>                 
                    </div>
                  </div>`;
      headerContainer.innerHTML = fallbackHTML;
      console.log('Header загружен из fallback HTML!');
    });
}

// Загружаем header после загрузки DOM
document.addEventListener('DOMContentLoaded', loadHeader);

// Альтернативная загрузка если DOMContentLoaded уже произошел
if (document.readyState === 'loading') {
  // DOM еще загружается, ждем DOMContentLoaded
} else {
  // DOM уже загружен, загружаем header сразу
  loadHeader();
}
