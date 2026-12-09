let countEl = document.getElementById("count-el")
let saveEl = document.getElementById("save-el")


let count = 0
let clear = "";

function increment() {
    count = count + 1
    countEl.innerText = count
}

function save(){
    let countStr =  count + "-" ;
     saveEl.textContent += countStr;
    countEl.textContent = 0;
     count = 0;
  clear = del;
}

function refresh() {
      saveEl.textContent = " Previous Entries : ";
        count = 0;
   countEl.textContent = 0;

}
window.increment = increment;
window.save = save;
window.refresh = refresh;
