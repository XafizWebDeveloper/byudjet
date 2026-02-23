// --------------------
// HTML элементларини олиш
let maosh = document.querySelector("#maosh");
let chiqim = document.querySelector("#chiqim");
let narsa = document.querySelector("#narsa");
let qushish = document.querySelector("#qushish");
let ruyxat = document.querySelector("#ruyxat");
let jamiXarajat = document.querySelector("#jamiXarajat");
let qoldiq = document.querySelector("#qoldiq");

// --------------------
let total = 0;
let items = [];

// --------------------
// Format function
function formatCurrency(n){
  return n.toLocaleString("ru-RU") + " сўм";
}

// --------------------
// Input маск — ҳар 3 рақамдан кейин space
maosh.addEventListener("input", function() {
  let val = maosh.value.replace(/\D/g,''); 
  maosh.value = val.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  updateBudget();
});

chiqim.addEventListener("input", function(){
  let val = chiqim.value.replace(/\D/g,'');
  chiqim.value = val.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
});

// --------------------
// localStorage
function saveData() {
  localStorage.setItem("budgetData", JSON.stringify({
    maosh: maosh.value.replace(/\s/g,''),
    total: total,
    items: items
  }));
}

function loadData() {
  let data = localStorage.getItem("budgetData");
  if(data){
    let parsed = JSON.parse(data);
    maosh.value = parsed.maosh.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    total = parsed.total;
    items = parsed.items;

    updateBudget();
    refreshList();
  }
}

// --------------------
// List rendering
function createListItem(name, amount, date, idx){
  let li = document.createElement("li");
  li.textContent = `${name} - ${formatCurrency(amount)}     ${date}`;

  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "-";
  deleteBtn.style.marginLeft = "10px";

  deleteBtn.addEventListener("click", function(){
    total -= amount;
    items = items.filter((i,index)=> index !== idx);
    refreshList();
    saveData();
    updateBudget();
  });

  li.appendChild(deleteBtn);
  ruyxat.appendChild(li);
}

function refreshList(){
  ruyxat.innerHTML = "";
  items.forEach((item, idx)=>{
    createListItem(item.name, item.amount, item.date, idx);
  });
}

// --------------------
// Reset тугмаси
let resetBtn = document.createElement("button");
resetBtn.textContent = "Барчасини ўчириш";
resetBtn.id = "resetBtn";
ruyxat.parentNode.appendChild(resetBtn);

resetBtn.addEventListener("click", function(){
  if(confirm("Барча харажатлар ўчирилсинми?")){
    items = [];
    total = 0;
    ruyxat.innerHTML = "";
    updateBudget();
    localStorage.removeItem("budgetData");
  }
});

// --------------------
// Add expense
qushish.addEventListener("click", function(){
  let nomi = narsa.value;
  let sarf = Number(chiqim.value.replace(/\s/g,''));

  if(nomi && sarf){
    let today = new Date();
    let dd = String(today.getDate()).padStart(2,'0');
    let mm = String(today.getMonth()+1).padStart(2,'0');
    let yyyy = today.getFullYear();
    let sanaQiymat = `${dd}.${mm}.${yyyy}`;

    items.push({name: nomi, amount: sarf, date: sanaQiymat});
    total += sarf;
    refreshList();
    saveData();
    updateBudget();

    narsa.value = "";
    chiqim.value = "";
  }
});

// --------------------
// Word download
let downloadWord = document.createElement("button");
downloadWord.textContent = "Word файл юклаш";
resetBtn.after(downloadWord);

downloadWord.addEventListener("click", function(){
  let income = Number(maosh.value.replace(/\s/g,'')) || 0;
  let balance = income - total;

  // docx импортлари глобалдан
  const { Document, Packer, Paragraph } = window.docx;

  let children = [];
  children.push(new Paragraph({ text: `Ойлик: ${formatCurrency(income)}` }));
  items.forEach(item=>{
    children.push(new Paragraph({ text: `${item.name} - ${formatCurrency(item.amount)}    ${item.date}` }));
  });
  children.push(new Paragraph({ text: `Жами харажат: ${formatCurrency(total)}` }));
  children.push(new Paragraph({ text: `Қолди: ${formatCurrency(balance)}` }));

  const doc = new Document({ sections:[{ children }] });
  Packer.toBlob(doc).then(blob => saveAs(blob, "budget.docx"));
});

// --------------------
// Update budget
function updateBudget(){
  let income = Number(maosh.value.replace(/\s/g,'')) || 0;
  jamiXarajat.textContent = formatCurrency(total);
  qoldiq.textContent = formatCurrency(income - total);
}

// --------------------
// Page load
window.onload = function(){
  loadData();



  // Footer: Telegram линк
let footer = document.createElement("p");

// Оддий текст
let simpleText = document.createTextNode(" ");
footer.appendChild(simpleText);

// Линкли текст
let telegramLink = document.createElement("a");
telegramLink.href = "https://t.me/Rasulov_Xafiz/392"; // 
telegramLink.textContent = "Телеграм";
telegramLink.style.textDecoration = "none";
telegramLink.style.color = "#0000EE";
telegramLink.target = "_blank";

footer.appendChild(telegramLink);

footer.style.marginTop = "150px";
footer.style.textAlign = "center";
document.body.appendChild(footer);

};

