const lista = document.getElementById('lista');

const agendamentos =
JSON.parse(localStorage.getItem('agendamentos')) || [];

if(agendamentos.length === 0){

lista.innerHTML = `
<div class="relatorio">
<h2>Nenhuma carga cadastrada</h2>
<p>Cadastre uma carga para visualizar o monitoramento.</p>
</div>
`;

}

agendamentos.forEach((agendamento,index)=>{

const card = document.createElement('div');

card.className = 'relatorio';

card.innerHTML = `
<h2>${agendamento.empresa}</h2>

<p><strong>Origem:</strong> ${agendamento.cidadeOrigem}</p>

<p><strong>Destino:</strong> ${agendamento.cidade}</p>

<p><strong>Data:</strong> ${agendamento.data}</p>

<p><strong>Hora:</strong> ${agendamento.hora}</p>

<p><strong>Tipo:</strong> ${agendamento.tipo}</p>

<button class="btn">
Ver GPS
</button>

<div
class="mapa"
id="mapa-${index}">
</div>
`;

lista.appendChild(card);

const botao = card.querySelector('.btn');
const mapaDiv = document.getElementById(`mapa-${index}`);

let mapaCriado = false;

botao.addEventListener('click',()=>{

if(mapaDiv.style.display === 'block'){

mapaDiv.style.display = 'none';
return;

}

mapaDiv.style.display = 'block';

if(mapaCriado) return;

mapaCriado = true;

const map =
L.map(`mapa-${index}`)
.setView([-23.96,-46.33],6);

L.tileLayer(
'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
{
attribution:'© OpenStreetMap'
}
).addTo(map);

function geocode(local){

return fetch(
`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(local)}`
)
.then(res=>res.json())
.then(data=>{

if(!data.length){
throw new Error("Cidade não encontrada");
}

return[
parseFloat(data[0].lat),
parseFloat(data[0].lon)
];

});

}

Promise.all([
geocode(agendamento.cidadeOrigem),
geocode(agendamento.cidade)
])

.then(([origem,destino])=>{

L.Routing.control({

waypoints:[
L.latLng(origem[0],origem[1]),
L.latLng(destino[0],destino[1])
],

routeWhileDragging:false,
addWaypoints:false,
show:false

}).addTo(map);

L.marker(origem)
.addTo(map)
.bindPopup('Origem');

L.marker(destino)
.addTo(map)
.bindPopup('Destino');

setTimeout(()=>{
map.invalidateSize();
},500);const lista = document.getElementById('lista');

const agendamentos =
JSON.parse(localStorage.getItem('agendamentos')) || [];

if(agendamentos.length === 0){

lista.innerHTML = `
<div class="relatorio">
<h2>Nenhuma carga cadastrada</h2>
<p>Cadastre uma carga para visualizar o monitoramento.</p>
</div>
`;

}

agendamentos.forEach((agendamento,index)=>{

const card = document.createElement('div');

card.className = 'relatorio';

card.innerHTML = `
<h2>${agendamento.empresa}</h2>

<p><strong>Origem:</strong> ${agendamento.cidadeOrigem}</p>

<p><strong>Destino:</strong> ${agendamento.cidade}</p>

<p><strong>Data:</strong> ${agendamento.data}</p>

<p><strong>Hora:</strong> ${agendamento.hora}</p>

<p><strong>Tipo:</strong> ${agendamento.tipo}</p>

<button class="btn">
Ver GPS
</button>

<div
class="mapa"
id="mapa-${index}">
</div>
`;

lista.appendChild(card);

const botao = card.querySelector('.btn');
const mapaDiv = document.getElementById(`mapa-${index}`);

let mapaCriado = false;

botao.addEventListener('click',()=>{

if(mapaDiv.style.display === 'block'){

mapaDiv.style.display = 'none';
return;

}

mapaDiv.style.display = 'block';

if(mapaCriado) return;

mapaCriado = true;

const map =
L.map(`mapa-${index}`)
.setView([-23.96,-46.33],6);

L.tileLayer(
'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
{
attribution:'© OpenStreetMap'
}
).addTo(map);

function geocode(local){

return fetch(
`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(local)}`
)
.then(res=>res.json())
.then(data=>{

if(!data.length){
throw new Error("Cidade não encontrada");
}

return[
parseFloat(data[0].lat),
parseFloat(data[0].lon)
];

});

}

Promise.all([
geocode(agendamento.cidadeOrigem),
geocode(agendamento.cidade)
])

.then(([origem,destino])=>{

L.Routing.control({

waypoints:[
L.latLng(origem[0],origem[1]),
L.latLng(destino[0],destino[1])
],

routeWhileDragging:false,
addWaypoints:false,
show:false

}).addTo(map);

L.marker(origem)
.addTo(map)
.bindPopup('Origem');

L.marker(destino)
.addTo(map)
.bindPopup('Destino');

setTimeout(()=>{
map.invalidateSize();
},500);

})

.catch(()=>{

mapaDiv.innerHTML =
'<p style="padding:20px;color:red">Não foi possível localizar as cidades.</p>';

});

});

});

})

.catch(()=>{

mapaDiv.innerHTML =
'<p style="padding:20px;color:red">Não foi possível localizar as cidades.</p>';

});

});

});