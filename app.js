const API = "http://192.168.100.200:5678/webhook/dashboard";

let chart;
let grouped = {};
let items = [];

async function init(){

 const res = await fetch(API);
 const data = await res.json();

 data.forEach(r => {

  if(!grouped[r.item]){
    grouped[r.item] = [];
  }

  grouped[r.item].push({
   x: r.timestamp,
   y: r.price
  });

 });

 items = Object.keys(grouped);

 buildEfficiencyTable(data);

 setupSlider();

 drawChart(items[0]);

}

function buildEfficiencyTable(data){

 const map = {};

 data.forEach(r=>{
  map[r.item] = r.efficiency;
 });

 const body = document.querySelector("#effTable tbody");

 Object.keys(map).forEach(item => {

  body.innerHTML += `
   <tr>
    <td>${item}</td>
    <td>${map[item]}</td>
   </tr>
  `;

 });

}

function setupSlider(){

 const slider = document.getElementById("itemSlider");

 slider.min = 0;
 slider.max = items.length-1;
 slider.value = 0;

 slider.oninput = e=>{
  drawChart(items[e.target.value]);
 };

}

function drawChart(item){

 document.getElementById("chartTitle").innerText = item;

 const dataset = grouped[item];

 if(chart){
  chart.destroy();
 }

 chart = new Chart(document.getElementById("chart"),{

  type:"line",

  data:{
   datasets:[{
    label:item,
    data:dataset
   }]
  },

  options:{
   parsing:false
  }

 });

}

init();