const dataCont = document.querySelector('#data-container');
const moreBtn = document.querySelector('#more');
const ulList = document.querySelector('#list');
const openBtn = document.querySelector('#open');
const closeBtn = document.querySelector('#close')
const loader = document.querySelector('.loader')


const itemsPerPage = 10;
let currentPage = 1;
let data = [];

openBtn.addEventListener('click', () => {
    dataCont.style.display = 'flex';
    currentPage = 1;
    ulList.innerHTML = "";
    fetchData();
  });

  closeBtn.addEventListener('click', () => {
    dataCont.style.display = 'none';
  });
  moreBtn.addEventListener('click', () => {
    currentPage++ ;
    showLoader();
  setTimeout(() => {
    renderPost();
    hideLoader();
  }, 800);
  });
  function fetchData() {
    fetch("data.json")
      .then(res => res.json())
      .then(json => {
        data = json;
        renderPost()
      });
  }


   function renderPost(){
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageData = data.slice(start, end);
    const markup = pageData
         .map(({ id, name}) => {
           return `<li>
               <h2 class="name">${name}</h2>
               <p><b>Post id</b>: ${id}</p>
             </li>`;
         })
         .join("");
         ulList.insertAdjacentHTML("beforeend", markup);
   }


   function showLoader() {
    loader.classList.add('active');
  }
  function hideLoader() {
    loader.classList.remove('active');
  }



