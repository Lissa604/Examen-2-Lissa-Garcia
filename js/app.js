// Dom7
var $$ = Dom7;

// Init App
var app = new Framework7({
  id: 'com.app',
  root: '#app',
  theme: 'md',

  view: {
    pushState: true
  },

  cache: false,
  cacheDuration: 0,
  modalTitle: 'Order',

  // ✅ Panel swipe, pero SOLO desde el borde para no robar el swiper
  panel: {
    swipe: true,
    swipeActiveArea: 30, // px (solo borde izquierdo)
  },

  routes: [
    {
      path: '/index/',
      url: 'index.html',
      name: 'index',
    },
    {
      path: '/Categorias/',
      url: 'Categorias.html',
      name: 'Categorias',
    },
  ],

  popup: {
    closeOnEscape: true,
    backdrop: false
  },
  sheet: {
    closeOnEscape: true,
  },
  popover: {
    closeOnEscape: true,
  },
  actions: {
    closeOnEscape: true,
  }
});

// View principal
var mainView = app.views.create('.view-main');

// ✅ Swiper Recommend: inicializar solo cuando se carga la página Home
app.on('pageInit', function (page) {
  if (page.name === 'home') {
    // Busca el swiper SOLO dentro de esta página
    var $swiperEl = page.$el.find('.recommend-swiper');

    if ($swiperEl.length) {
      // Evita inicializarlo dos veces si vuelves a entrar a Home
      if ($swiperEl[0].swiper) return;

      app.swiper.create($swiperEl, {
        slidesPerView: 'auto',
        spaceBetween: 12,

        // ✅ clave para que no se mueva toda la pantalla
        nested: true,
        touchMoveStopPropagation: true,
      });
    }
  }
});
