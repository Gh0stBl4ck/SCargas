"use strict";

function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _nonIterableRest(); }

function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance"); }

function _iterableToArrayLimit(arr, i) { if (!(Symbol.iterator in Object(arr) || Object.prototype.toString.call(arr) === "[object Arguments]")) { return; } var _arr = []; var _n = true; var _d = false; var _e = undefined; try { for (var _i = arr[Symbol.iterator](), _s; !(_n = (_s = _i.next()).done); _n = true) { _arr.push(_s.value); if (i && _arr.length === i) break; } } catch (err) { _d = true; _e = err; } finally { try { if (!_n && _i["return"] != null) _i["return"](); } finally { if (_d) throw _e; } } return _arr; }

function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }

var lista = document.getElementById('lista');
var agendamentos = JSON.parse(localStorage.getItem('agendamentos')) || [];

if (agendamentos.length === 0) {
  lista.innerHTML = "\n<div class=\"relatorio\">\n<h2>Nenhuma carga cadastrada</h2>\n<p>Cadastre uma carga para visualizar o monitoramento.</p>\n</div>\n";
}

agendamentos.forEach(function (agendamento, index) {
  var card = document.createElement('div');
  card.className = 'relatorio';
  card.innerHTML = "\n<h2>".concat(agendamento.empresa, "</h2>\n\n<p><strong>Origem:</strong> ").concat(agendamento.cidadeOrigem, "</p>\n\n<p><strong>Destino:</strong> ").concat(agendamento.cidade, "</p>\n\n<p><strong>Data:</strong> ").concat(agendamento.data, "</p>\n\n<p><strong>Hora:</strong> ").concat(agendamento.hora, "</p>\n\n<p><strong>Tipo:</strong> ").concat(agendamento.tipo, "</p>\n\n<button class=\"btn\">\nVer GPS\n</button>\n\n<div\nclass=\"mapa\"\nid=\"mapa-").concat(index, "\">\n</div>\n");
  lista.appendChild(card);
  var botao = card.querySelector('.btn');
  var mapaDiv = document.getElementById("mapa-".concat(index));
  var mapaCriado = false;
  botao.addEventListener('click', function () {
    if (mapaDiv.style.display === 'block') {
      mapaDiv.style.display = 'none';
      return;
    }

    mapaDiv.style.display = 'block';
    if (mapaCriado) return;
    mapaCriado = true;
    var map = L.map("mapa-".concat(index)).setView([-23.96, -46.33], 6);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap'
    }).addTo(map);

    function geocode(local) {
      return fetch("https://nominatim.openstreetmap.org/search?format=json&q=".concat(encodeURIComponent(local))).then(function (res) {
        return res.json();
      }).then(function (data) {
        if (!data.length) {
          throw new Error("Cidade não encontrada");
        }

        return [parseFloat(data[0].lat), parseFloat(data[0].lon)];
      });
    }

    Promise.all([geocode(agendamento.cidadeOrigem), geocode(agendamento.cidade)]).then(function (_ref) {
      var _ref2 = _slicedToArray(_ref, 2),
          origem = _ref2[0],
          destino = _ref2[1];

      L.Routing.control({
        waypoints: [L.latLng(origem[0], origem[1]), L.latLng(destino[0], destino[1])],
        routeWhileDragging: false,
        addWaypoints: false,
        show: false
      }).addTo(map);
      L.marker(origem).addTo(map).bindPopup('Origem');
      L.marker(destino).addTo(map).bindPopup('Destino');
      setTimeout(function () {
        map.invalidateSize();
      }, 500);
      var lista = document.getElementById('lista');
      var agendamentos = JSON.parse(localStorage.getItem('agendamentos')) || [];

      if (agendamentos.length === 0) {
        lista.innerHTML = "\n<div class=\"relatorio\">\n<h2>Nenhuma carga cadastrada</h2>\n<p>Cadastre uma carga para visualizar o monitoramento.</p>\n</div>\n";
      }

      agendamentos.forEach(function (agendamento, index) {
        var card = document.createElement('div');
        card.className = 'relatorio';
        card.innerHTML = "\n<h2>".concat(agendamento.empresa, "</h2>\n\n<p><strong>Origem:</strong> ").concat(agendamento.cidadeOrigem, "</p>\n\n<p><strong>Destino:</strong> ").concat(agendamento.cidade, "</p>\n\n<p><strong>Data:</strong> ").concat(agendamento.data, "</p>\n\n<p><strong>Hora:</strong> ").concat(agendamento.hora, "</p>\n\n<p><strong>Tipo:</strong> ").concat(agendamento.tipo, "</p>\n\n<button class=\"btn\">\nVer GPS\n</button>\n\n<div\nclass=\"mapa\"\nid=\"mapa-").concat(index, "\">\n</div>\n");
        lista.appendChild(card);
        var botao = card.querySelector('.btn');
        var mapaDiv = document.getElementById("mapa-".concat(index));
        var mapaCriado = false;
        botao.addEventListener('click', function () {
          if (mapaDiv.style.display === 'block') {
            mapaDiv.style.display = 'none';
            return;
          }

          mapaDiv.style.display = 'block';
          if (mapaCriado) return;
          mapaCriado = true;
          var map = L.map("mapa-".concat(index)).setView([-23.96, -46.33], 6);
          L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap'
          }).addTo(map);

          function geocode(local) {
            return fetch("https://nominatim.openstreetmap.org/search?format=json&q=".concat(encodeURIComponent(local))).then(function (res) {
              return res.json();
            }).then(function (data) {
              if (!data.length) {
                throw new Error("Cidade não encontrada");
              }

              return [parseFloat(data[0].lat), parseFloat(data[0].lon)];
            });
          }

          Promise.all([geocode(agendamento.cidadeOrigem), geocode(agendamento.cidade)]).then(function (_ref3) {
            var _ref4 = _slicedToArray(_ref3, 2),
                origem = _ref4[0],
                destino = _ref4[1];

            L.Routing.control({
              waypoints: [L.latLng(origem[0], origem[1]), L.latLng(destino[0], destino[1])],
              routeWhileDragging: false,
              addWaypoints: false,
              show: false
            }).addTo(map);
            L.marker(origem).addTo(map).bindPopup('Origem');
            L.marker(destino).addTo(map).bindPopup('Destino');
            setTimeout(function () {
              map.invalidateSize();
            }, 500);
          })["catch"](function () {
            mapaDiv.innerHTML = '<p style="padding:20px;color:red">Não foi possível localizar as cidades.</p>';
          });
        });
      });
    })["catch"](function () {
      mapaDiv.innerHTML = '<p style="padding:20px;color:red">Não foi possível localizar as cidades.</p>';
    });
  });
});