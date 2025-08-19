/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
var __webpack_exports__ = {};

;// CONCATENATED MODULE: ./src/js/modules/functions.js
// Провірка піддержки webp формата
function isWebp() {
  function testWebp(calback) {
    let webP = new Image();
    webP.onload = webP.onerror = function () {
      calback(webP.height == 2);
    }
    webP.src = "data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA";
  }
  testWebp(function (support) {
    let className = support === true ? 'webp' : 'no-webp';
    document.documentElement.classList.add(className);
  });
}
;// CONCATENATED MODULE: ./src/js/DynamicAdapt.js
/*====Dynamic Adapt v.1================================================================================================*/
function DynamicAdapt(type) {
  this.type = type;
}
DynamicAdapt.prototype.init = function () {
  const _this = this;
  // массив объектов
  this.оbjects = [];
  this.daClassname = "_dynamic_adapt_";
  // массив DOM-элементов
  this.nodes = document.querySelectorAll("[data-da]");

  // наполнение оbjects объктами
  for (let i = 0; i < this.nodes.length; i++) {
    const node = this.nodes[i];
    const data = node.dataset.da.trim();
    const dataArray = data.split(",");
    const оbject = {};
    оbject.element = node;
    оbject.parent = node.parentNode;
    оbject.destination = document.querySelector(dataArray[0].trim());
    оbject.breakpoint = dataArray[1] ? dataArray[1].trim() : "767";
    оbject.place = dataArray[2] ? dataArray[2].trim() : "last";
    оbject.index = this.indexInParent(оbject.parent, оbject.element);
    this.оbjects.push(оbject);
  }

  this.arraySort(this.оbjects);

  // массив уникальных медиа-запросов
  this.mediaQueries = Array.prototype.map.call(
    this.оbjects,
    function (item) {
      return (
        "(" +
        this.type +
        "-width: " +
        item.breakpoint +
        "px)," +
        item.breakpoint
      );
    },
    this
  );
  this.mediaQueries = Array.prototype.filter.call(
    this.mediaQueries,
    function (item, index, self) {
      return Array.prototype.indexOf.call(self, item) === index;
    }
  );

  // навешивание слушателя на медиа-запрос
  // и вызов обработчика при первом запуске
  for (let i = 0; i < this.mediaQueries.length; i++) {
    const media = this.mediaQueries[i];
    const mediaSplit = String.prototype.split.call(media, ",");
    const matchMedia = window.matchMedia(mediaSplit[0]);
    const mediaBreakpoint = mediaSplit[1];

    // массив объектов с подходящим брейкпоинтом
    const оbjectsFilter = Array.prototype.filter.call(
      this.оbjects,
      function (item) {
        return item.breakpoint === mediaBreakpoint;
      }
    );
    matchMedia.addListener(function () {
      _this.mediaHandler(matchMedia, оbjectsFilter);
    });
    this.mediaHandler(matchMedia, оbjectsFilter);
  }
};
DynamicAdapt.prototype.mediaHandler = function (matchMedia, оbjects) {
  if (matchMedia.matches) {
    for (let i = 0; i < оbjects.length; i++) {
      const оbject = оbjects[i];
      оbject.index = this.indexInParent(оbject.parent, оbject.element);
      this.moveTo(оbject.place, оbject.element, оbject.destination);
    }
  } else {
    for (let i = 0; i < оbjects.length; i++) {
      const оbject = оbjects[i];
      if (оbject.element.classList.contains(this.daClassname)) {
        this.moveBack(оbject.parent, оbject.element, оbject.index);
      }
    }
  }
};
// Функция перемещения
DynamicAdapt.prototype.moveTo = function (place, element, destination) {
  element.classList.add(this.daClassname);
  if (place === "last" || place >= destination.children.length) {
    destination.insertAdjacentElement("beforeend", element);
    return;
  }
  if (place === "first") {
    destination.insertAdjacentElement("afterbegin", element);
    return;
  }
  destination.children[place].insertAdjacentElement("beforebegin", element);
};
// Функция возврата
DynamicAdapt.prototype.moveBack = function (parent, element, index) {
  element.classList.remove(this.daClassname);
  if (parent.children[index] !== undefined) {
    parent.children[index].insertAdjacentElement("beforebegin", element);
  } else {
    parent.insertAdjacentElement("beforeend", element);
  }
};
// Функция получения индекса внутри родителя
DynamicAdapt.prototype.indexInParent = function (parent, element) {
  const array = Array.prototype.slice.call(parent.children);
  return Array.prototype.indexOf.call(array, element);
};
// Функция сортировки массива по breakpoint и place
// по возрастанию для this.type = min
// по убыванию для this.type = max
DynamicAdapt.prototype.arraySort = function (arr) {
  if (this.type === "min") {
    Array.prototype.sort.call(arr, function (a, b) {
      if (a.breakpoint === b.breakpoint) {
        if (a.place === b.place) {
          return 0;
        }

        if (a.place === "first" || b.place === "last") {
          return -1;
        }

        if (a.place === "last" || b.place === "first") {
          return 1;
        }

        return a.place - b.place;
      }

      return a.breakpoint - b.breakpoint;
    });
  } else {
    Array.prototype.sort.call(arr, function (a, b) {
      if (a.breakpoint === b.breakpoint) {
        if (a.place === b.place) {
          return 0;
        }

        if (a.place === "first" || b.place === "last") {
          return 1;
        }

        if (a.place === "last" || b.place === "first") {
          return -1;
        }

        return b.place - a.place;
      }

      return b.breakpoint - a.breakpoint;
    });
    return;
  }
};
const da = new DynamicAdapt("max");
da.init();

;// CONCATENATED MODULE: ./src/js/langvich.js

const langArr = {
  h1: {
    en: 'Text',
    ru: 'Teкст',
    ua: 'тeкст',
  },

  btn: {
    ua: 'Дізнатись більше',
    en: 'Learn more',
    ru: 'Узнать больше',
  },
};

document
  .querySelectorAll('.lang button')
  .forEach((b) => b.addEventListener('click', setLang));

function setLang() {
  for (let key in langArr) {
    let elem = document.querySelector('.lng-' + key);
    if (elem) {
      elem.innerHTML = langArr[key][this.value];
    }
  }
}

;// CONCATENATED MODULE: ./src/js/spoller.js

const spollersArray = document.querySelectorAll('[data-spollers]');
if (spollersArray.length > 0) {
  // получение обычнык слайдеров
  const spollersRegular = Array.from(spollersArray).filter(function (item, index, self) {
    return !item.dataset.spollers.split(",")[0];
  });
  // Инициализация обычных слайдеров
  if (spollersRegular.length > 0) {
     initSpollers(spollersRegular);
  }

  // получерие сполеров с медиазапросов
  const spollersMedia = Array.from(spollersArray).filter(function (item, index, self) {
    return item.dataset.spollers.split(",")[0];
  });

  // инициализация сполеров с медиазапросов 
  if (spollersMedia.length > 0) {
    const breakpointsArray = [];
    spollersMedia.forEach(item => {
      const params = item.dataset.spollers;
      const breakpoint = {};
      const paramsArray = params.split(",");
      breakpoint.value = paramsArray[0];
      breakpoint.type = paramsArray[1] ? paramsArray[1].trim() : "max";
      breakpoint.item = item;
      breakpointsArray.push(breakpoint);
    });

    // получаем уникальные брекпоинты
    let mediaQueries = breakpointsArray.map(function (item) {
      return '(' + item.type + "-width: " + item.value + "px)," + item.value + ',' + item.type;
    });
    mediaQueries = mediaQueries.filter(function (item, index, self) {
      return self.indexOf(item) === index;
    });

    // работа с каждым брейтпоинтом
    mediaQueries.forEach(breakpoint => {
      const paramsArray = breakpoint.split(",");
      const mediaBreakpoint = paramsArray[1];
      const mediaType = paramsArray[2];
      const matchMedia = window.matchMedia(paramsArray[0]);

      // объекты с нужным условием
      const spollersArray = breakpointsArray.filter(function (item) {
        if (item.value === mediaBreakpoint && item.type === mediaType) {
          return true;
        }
      });
      // событие
      matchMedia.addListener(function () {
        initSpollers(spollersArray, matchMedia);
      });
      initSpollers(spollersArray, matchMedia);
    });
  }
  // инициализация
  function initSpollers(spollersArray, matchMedia = false) {
    spollersArray.forEach(spollersBlock => {
      spollersBlock = matchMedia ? spollersBlock.item : spollersBlock;
      if (matchMedia.matches || !matchMedia) {
        spollersBlock.classList.add('_init');
        initSpollerBody(spollersBlock);
        spollersBlock.addEventListener("click", setSpollerAction);
      } else {
        spollersBlock.classList.remove('_init');
        initSpollerBody(spollersBlock, false);
        spollersBlock.removeEventListener("click", setSpollerAction);
      }
    });
  }
  // работа с контентом
  function initSpollerBody(spollersBlock, hideSpollerBody = true) {
    const spollerTitles = spollersBlock.querySelectorAll('[data-spoller]');
    if (spollerTitles.length > 0) {
      spollerTitles.forEach(spollerTitle => {
        if (hideSpollerBody) {
          spollerTitle.removeAttribute('tabindex');
          if (!spollerTitle.classList.contains('_active')) {
            spollerTitle.nextElementSibling.hidden = true;
          }
        } else {
          spollerTitle.setAttribute('tabindex', '-1');
          spollerTitle.nextElementSibling.hidden = false;
        }
      });
    }
  }
  function setSpollerAction(e) {
    const el = e.target;
    if (el.hasAttribute('data-spoller') || el.closest('[data-spoller]')) {
       const spollerTitle = el.hasAttribute('data-spoller') ? el : el.closest('[data-spoller]');
       const spollersBlock = spollerTitle.closest('[data-spollers]');
       const oneSpoller = spollersBlock.hasAttribute('data-one-spoller') ? true : false;
       if (!spollersBlock.querySelectorAll('._slide').length) {
         if (oneSpoller && !spollerTitle.classList.contains('_active')) {
           hideSpollersBody(spollersBlock);
         }
         spollerTitle.classList.toggle('_active');
         _slideToggle(spollerTitle.nextElementSibling, 500);
       }
       e.preventDefault();
    }
  }
  function hideSpollersBody(spollersBlock) {
    const spollerActiveTitle = spollersBlock.querySelector('[data-spoller]._active');
    if (spollerActiveTitle) {
      spollerActiveTitle.classList.remove('_active');
      _slideToggle(spollerActiveTitle.nextElementSibling, 500);
    }
  }
}

// function _slide
let _slide = (target, duration = 500) => {
  if (!target.classList.contains('_slide')) {
    target.classList.add('_slide');
    target.style.transitionProperty = 'height, margin, padding';
    target.style.transitionDuration = duration + 'ms';
    target.style.height = target.offsetHeight + 'px';
    target.offsetHeight;
    target.style.overflow = 'hidden';
    target.style.height = 0;
    target.style.paddingTop = 0;
    target.style.paddingBotton = 0;
    target.style.marginTop = 0;
    target.style.marginBotton = 0;
    window.setTimeout(() => {
      target.hidden = true;
      target.style.removeProperty('height');
      target.style.removeProperty('padding-top');
      target.style.removeProperty('padding-botton');
      target.style.removeProperty('margin-top');
      target.style.removeProperty('margin-botton');
      target.style.removeProperty('overflow');
      target.style.removeProperty('translition-duration');
      target.style.removeProperty('translition-property');
      target.classList.remove('_slide');
    }, duration);
  }
}

let _slideDown = (target, duration = 500) => {
  if (!target.classList.contains('_slide')) {
    target.classList.add('_slide');
    if (target.hidden) {
      target.hidden = false;
    }
    let height = target.offsetHeight;
    target.style.overflow = "hidden";
    target.style.height = 0;
    target.style.paddingTop = 0;
    target.style.paddingBotton = 0;
    target.style.marginTop = 0;
    target.style.marginBotton = 0;
    target.offsetHeight;
    target.style.transitionProperty = "height, margin, padding";
    target.style.transitionDuration = duration + "ms";
    target.style.height = target.offsetHeight + "px";
    target.style.removeProperty('padding-top');
    target.style.removeProperty('padding-botton');
    target.style.removeProperty('margin-top');
    target.style.removeProperty('margin-top');
    window.setTimeout(() => {
      target.style.removeProperty("height");
      target.style.removeProperty("overflow");
      target.style.removeProperty("translition-duration");
      target.style.removeProperty("translition-property");
      target.classList.remove("_slide");
    }, duration);
  }
}
let _slideToggle = (target, duration = 500) => {
  if (target.hidden) {
    return _slideDown(target, duration);
  } else {
    return _slide(target, duration);
 }
}
;// CONCATENATED MODULE: ./src/js/uchetSapisVH.js
window.addEventListener("load", ()=>{
  document.documentElement.classList.add('loaded');
})
;// CONCATENATED MODULE: ./src/js/script.js


/**/

;
isWebp()
// alert("Hello");

/*Кнопка при натисканні*/
// import './knopkaPrunatusku.js';
/*мультимова*/
;




// бургер
// Меню бургер
const iconMenu = document.querySelector('.icon-menu')
if (iconMenu) {
  const menuBody = document.querySelector('.menu-body')
  iconMenu.addEventListener('click', function (e) {
    iconMenu.classList.toggle('menu-open')
    menuBody.classList.toggle('menu-open')
  })
}

let scrollpos = window.scrollY

const header = document.querySelector('header')
const scrollChange = 1

const add_class_on_scroll = () => header.classList.add('scroll')
const remove_class_on_scroll = () => header.classList.remove('scroll')

window.addEventListener('scroll', function () {
  scrollpos = window.scrollY

  if (scrollpos >= scrollChange) {
    add_class_on_scroll()
  } else {
    remove_class_on_scroll()
  }
})

const swiper = new Swiper('.swiper', {
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  autoplay: true,
  speed: 500,
  // бесконечность слайда
  loop: true,
  // адаптивный слайдер свайп
  breakpoints: {
    320: {
      slidesPerView: 1,
    },
    480: {
      slidesPerView: 2,
    },
    650: {
      slidesPerView: 3,
    },
    992: {
      slidesPerView: 5,
    },
  },
})

/*---------------------------------------------------------*/
// sliderParallax
window.addEventListener('load', windowLoaded)

function windowLoaded() {
  if (document.querySelector('.product-slider')) {
    new Swiper('.product-slider', {
      loop: true,
      speed: 1000,
      parallax: true,
      mousewheel: true,
      Keyboard: true,
      on: {
        init: function () {
          document.documentElement.classList.add('loaded')
        },
      },
    })
  }
}
const cart = document.querySelector('.header-shop__cart')
const cartValue = document.querySelector('.header-shop__cart span')
const speedAnimation = 1000

document.addEventListener('click', function (e) {
  const targetElement = e.target
  if (targetElement.closest('.product-btn')) {
    const productSlide = targetElement.closest('.product-slide')
    const productImage = productSlide.querySelector('.product-picture')
    const productImageFly = productImage.cloneNode(true)

    const cartPos = {
      left: cart.getBoundingClientRect().left,
      top: cart.getBoundingClientRect().top,
    }

    productImageFly.style.cssText = `
      position:fixed;
      left: ${productImage.getBoundingClientRect().left}px;
      top: ${productImage.getBoundingClientRect().top}px;
      width: ${productImage.offsetWidth}px;
      height: ${productImage.offsetHeight}px;
      transition:all ${speedAnimation}ms ease;      
    `;
    document.body.append(productImageFly);

    setTimeout(() => {
      productImageFly.style.left = `${cartPos.left}px`;
      productImageFly.style.top = `${cartPos.top}px`;
      productImageFly.style.width = `0px`;
      productImageFly.style.height = `0px`;
      productImageFly.style.opacity = `0.5`;
    }, 0);

    setTimeout(() => {
      cartValue.innerHTML = ++cartValue.innerHTML;
      productImageFly.remove();
    }, speedAnimation);

  }
})

/******/ })()
;