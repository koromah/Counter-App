let countEl = document.getElementById("count-el");
let saveEl = document.getElementById("save-el");
let refreshEl = document.getElementById("refresh-btn");
let countn= document.getElementById("increment-btn");
let saves = document.getElementById("save-btn");


let count = 0

function increment() {
    count = count + 1
    countEl.innerText = count
    countn.style.background ="green";
  saves.style.background = "gray";
  refreshEl.style.background = "gray";
}

function save(){
    let countStr =  count + "-" ;
     saveEl.textContent += countStr;
    countEl.textContent = 0;
     count = 0;
    saves.style.background = "green";
    countn.style.background ="gray";
    refreshEl.style.background = "gray";
}

function refresh() {
      saveEl.textContent = " Previous Entries : ";
        count = 0;
   countEl.textContent = 0;
   countn.style.background = "gray";
   refreshEl.style.background = "#007bff";
   saves.style.background = "gray";

}
window.increment = increment;
window.save = save;
window.refresh = refresh;