let gastos = JSON.parse(localStorage.getItem("gastos")) || [];

const loginBox = document.getElementById("login");
const app = document.getElementById("app");

if(localStorage.getItem("logado")){
loginBox.style.display="none";
app.style.display="block";
}

function login(){
localStorage.setItem("logado",true);
loginBox.style.display="none";
app.style.display="block";
render();
}

function logout(){
localStorage.removeItem("logado");
location.reload();
}

function addGasto(){

let nome=document.getElementById("nome").value;
let valor=parseFloat(document.getElementById("valor").value);
let data=document.getElementById("data").value;

if(!nome || !valor) return;

gastos.push({nome,valor,data});

localStorage.setItem("gastos",JSON.stringify(gastos));

render();
}

function render(){

const lista=document.getElementById("lista");
lista.innerHTML="";

let total=0;

gastos.forEach(g=>{
total+=g.valor;

let li=document.createElement("li");
li.innerHTML=`${g.nome} - R$ ${g.valor}`;
lista.appendChild(li);
});

document.getElementById("total").innerText=
"R$ "+total.toFixed(2);

document.getElementById("quantidade").innerText=
gastos.length;

grafico(total);
}

let chart;

function grafico(total){

const ctx=document.getElementById("grafico");

if(chart) chart.destroy();

chart=new Chart(ctx,{
type:"doughnut",
data:{
labels:["Gastos"],
datasets:[{
data:[total],
backgroundColor:["#00e5ff"]
}]
}
});
}

render();
