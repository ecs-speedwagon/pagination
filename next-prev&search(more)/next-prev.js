
const itemsPerPage = 10
let curentPage =1
let data=[];
const dataCont = document.querySelector('#data-container')
const pagintCont = document.querySelector('#pagination')
fetch("data.json")
.then((res)=>res.json())
.then((json)=>{data = json; build()})
function build(){
    renderList(); // реалізовуємо кожну з цих функцій
    renderPager();
    // updateStatus();

}
function pageCont(){
    return Math.ceil(data.length / itemsPerPage)
}
function setPage(page){
    if(page < 1 || page > pageCont())return;
    curentPage = page;
    build()
}
function renderList(){
    pagintCont.innerHTML = "";
    const start = (curentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageData = data.slice(start, end);


    dataCont.innerHTML = pageData
    .map((it)=> `<div>${it.name}</div>`)
    .join("")
}
function renderPager(){

    for(let i = 0; i <= pageCont(); i++){
        let butt = document.createElement("button");
        butt.textContent = i + 1;
        butt.className = "number-page";
        butt.onclick = () => setPage(i);
        pagintCont.appendChild(butt)
    }


    const previous = document.createElement("button");
    previous.innerText ="< previous";
    previous.onclick = () => setPage(curentPage - 1);
    pagintCont.appendChild(previous);

    const next = document.createElement("button");
    next.innerText = "next >";
    next.onclick = () => setPage(curentPage + 1);
    pagintCont.appendChild(next)

}