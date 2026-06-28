// Labels

let labels=[];

// Temperature values

let tempData=[];

// Humidity values

let humData=[];


// Temperature Graph

const tempChart=new Chart(document.getElementById("tempChart"),{

type:"line",

data:{

labels:labels,

datasets:[{

label:"Temperature",

data:tempData,

borderColor:"red",

fill:false

}]

}

});


// Humidity Graph

const humChart=new Chart(document.getElementById("humChart"),{

type:"line",

data:{

labels:labels,

datasets:[{

label:"Humidity",

data:humData,

borderColor:"blue",

fill:false

}]

}

});


// Demo Update

setInterval(function(){

let t=Math.floor(Math.random()*8)+28;

let h=Math.floor(Math.random()*20)+55;

document.getElementById("temp").innerHTML=t+" °C";

document.getElementById("hum").innerHTML=h+" %";

let time=new Date().toLocaleTimeString();

labels.push(time);

tempData.push(t);

humData.push(h);

if(labels.length>10){

labels.shift();

tempData.shift();

humData.shift();

}

tempChart.update();

humChart.update();

},3000);