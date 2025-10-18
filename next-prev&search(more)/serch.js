const input = document.querySelector('#input');
const searchBtn = document.querySelector('#search');
const ul = document.querySelector('#ul')
let template = null;
const ARTICLES = [
    {
    url: "https://example.com/posts/js-performance",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Лаптоп, код та чашка кави",
    title: "Оптимізація продуктивності JavaScript",
    author: "Iryna Dev",
    summary: "Практичні поради та патерни для швидших веб-додатків.",
    },
    {
    url: "https://example.com/posts/css-tricks",
    imageUrl: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Кольорові панелі та дизайн-сітка",
    title: "10 CSS трюків для щоденної роботи",
    author: "Andrii Front",
    summary: "Колекція невеликих, але корисних прийомів, що економлять час.",
    },
    {
    url: "https://example.com/posts/handlebars-guide",
    imageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Код на екрані ноутбука",
    title: "Шаблонізатор Handlebars: короткий гайд",
    author: "Oleksii Mark",
    summary: "Як організувати компоненти інтерфейсу за допомогою часткових шаблонів.",
    },
    ];


    function renderArticle(it){
        ul.innerHTML = it.map(el => renderItem(el)).join('');
        
    }
    fetch('example.hbs')
    .then(response=>response.text())
    .then(template => {renderItem = Handlebars.compile(template); renderArticle(ARTICLES)})
    
    input.addEventListener('input', (event)=>{
        event.preventDefault();
        renderArticle(filterArticles(event.target.value))
    })
    searchBtn.addEventListener('click',(event)=>{
        event.preventDefault()
        renderArticle(filterArticles(event.value))
    })
    function filterArticles(query) {
        const q = (query || '').trim().toLowerCase();
        if (!q) return ARTICLES; // якщо хочеш ПРИ ПУСТОМУ запиті показувати нічого — поверни []
        return ARTICLES.filter(a =>
          [a.title, a.author, a.summary]
            .filter(Boolean)
            .some(v => v.toLowerCase().includes(q))
        );
      }





// const more = document.querySelector('#more')
//  const loadUsers = document.querySelector('#users')
// let page = 1;
// let perPage = 10;

// more.addEventListener('click', ()=>{
//     fetchParams(page, perPage)
//     .then(posts => renderTS(posts))
//     page++
// })
 
//  function fetchParams(page, perPage) {
//    const params = new URLSearchParams({
//      _limit: perPage,
//      _page: page
//    }
//    )
//    const url = new URL('https://jsonplaceholder.typicode.com/posts')
//    url.search = params.toString()

//    return fetch(url)
//    .then(response => response.json());}
//    function renderTS(posts){
//     const markup = posts
//          .map(({ userId,id, title, body}) => {
//            return `<li>
//                <h2 class="post-title">${title}</h2>
//                <p><b>Post id</b>: ${id}</p>
//                <p><b>Author id</b>: ${userId}</p>
//                <p class="post-body">${body}</p>
//              </li>`;
//          })
//          .join("");
//          loadUsers.insertAdjacentHTML("beforeend", markup);
//    }
