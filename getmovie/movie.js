const moreBtn = document.querySelector('.btn');
const divCont = document.querySelector('.js-card-container');
let perPage = 12;
let curentPage = 1;
const APIKEY = 'a97f5a48286213b4292b81d1cb5cf0d2';
moreBtn.addEventListener('click',()=>{
    movieParams(perPage, curentPage)
    .then(posts => renderMovie(posts))
    curentPage++ 
})
 function movieParams(){
    return fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${APIKEY}`)
    .then(response => response.json())
    .then(data => data.results)

 }
 function renderMovie(posts){
    const markup = posts
    .map(({ title, release_date, original_language}) => {
      return `<div>
          <h2 class="post-title">${title}</h2>
          <p><b>date</b>: ${release_date}</p>
          <p><b>original_language</b>: ${original_language}</p>
        </div>`;
    })
    .join("");
    divCont.insertAdjacentHTML("beforeend", markup);
    
 }