import { obtenerPalabraAleatoria } from './activities/silabario.js';
import { generarHTMLSilabas } from './utils/colores.js';
// ==========================================
// REFERENCIAS Y NAVEGACIÓN
// ==========================================
const menu = document.getElementById('menu');
const actGallinas = document.getElementById('actividad-gallinas');
const actMonedas = document.getElementById('actividad-monedas');
const actTiendita = document.getElementById('actividad-tiendita');
const actSilabario = document.getElementById('actividad-silabario'); // Nuevo

document.getElementById('btn-ir-gallinas').addEventListener('click', () => { mostrarPantalla(actGallinas); actualizarInterfazGallinas(); });
document.getElementById('btn-ir-monedas').addEventListener('click', () => { mostrarPantalla(actMonedas); window.cambiarNivelMonedas(1); });
document.getElementById('btn-ir-tiendita').addEventListener('click', () => { mostrarPantalla(actTiendita); window.cambiarNivelTiendita(1); });
// Botón del silabario a prueba de balas
document.getElementById('btn-ir-silabario').addEventListener('click', () => { mostrarPantalla(actSilabario); window.cambiarNivelSilabario(0); });
document.querySelectorAll('.btn-volver').forEach(btn => {
  btn.addEventListener('click', () => { mostrarPantalla(menu); });
});

function mostrarPantalla(pantalla) {
  // Ahora ocultamos las 4 pantallas antes de mostrar la que queremos
  [menu, actGallinas, actMonedas, actTiendita, actSilabario].forEach(p => p.classList.add('oculta'));
  pantalla.classList.remove('oculta');
}

// Utilidad matemática
function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function esperar(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }

// ==========================================
// LÓGICA: CONTAR GALLINAS
// ==========================================
let contadorGallinas = 0;
let enAnimacionGallinas = false;

document.getElementById('btn-ant').addEventListener('click', () => {
  if (contadorGallinas > 0 && !enAnimacionGallinas) { contadorGallinas--; actualizarInterfazGallinas(); }
});

document.getElementById('btn-sig').addEventListener('click', () => {
  if (contadorGallinas < 20 && !enAnimacionGallinas) {
    contadorGallinas++;
    if (contadorGallinas === 10) animacionDiez();
    else if (contadorGallinas === 20) animacionVeinte();
    else actualizarInterfazGallinas();
  }
});

function actualizarInterfazGallinas() {
  const ladoIzq = document.getElementById('lado-izq'); const ladoDer = document.getElementById('lado-der');
  ladoIzq.innerHTML = ''; ladoDer.innerHTML = ''; ladoIzq.classList.remove('cerca-activa'); ladoDer.classList.remove('cerca-activa');
  document.getElementById('btn-ant').disabled = contadorGallinas === 0;
  document.getElementById('btn-sig').disabled = contadorGallinas === 20;

  if (contadorGallinas < 10) {
    document.getElementById('digito-izq').textContent = '';
    document.getElementById('digito-der').textContent = contadorGallinas;
    document.getElementById('digito-der').style.color = '#E74C3C';
    for (let i = 0; i < contadorGallinas; i++) ladoIzq.innerHTML += `<div class="gallina"></div>`;
  } else if (contadorGallinas >= 10 && contadorGallinas < 20) {
    document.getElementById('digito-izq').textContent = '1'; document.getElementById('digito-izq').style.color = '#1F6AA5';
    document.getElementById('digito-der').textContent = contadorGallinas - 10; document.getElementById('digito-der').style.color = '#E74C3C';
    ladoIzq.classList.add('cerca-activa');
    for (let i = 0; i < 10; i++) ladoIzq.innerHTML += `<div class="gallina pequena"></div>`;
    for (let i = 0; i < contadorGallinas - 10; i++) ladoDer.innerHTML += `<div class="gallina pequena"></div>`;
  }
}

async function animacionDiez() {
  enAnimacionGallinas = true; document.getElementById('btn-ant').disabled = true; document.getElementById('btn-sig').disabled = true;
  document.getElementById('digito-izq').textContent = '1'; document.getElementById('digito-izq').style.color = '#E74C3C'; document.getElementById('digito-der').textContent = '0';
  document.getElementById('lado-izq').innerHTML = '';
  for (let i = 0; i < 10; i++) document.getElementById('lado-izq').innerHTML += `<div class="gallina"></div>`;
  await esperar(500);
  document.getElementById('lado-izq').querySelectorAll('.gallina').forEach(g => g.classList.add('pequena'));
  await esperar(500);
  document.getElementById('lado-izq').classList.add('cerca-activa'); document.getElementById('digito-der').style.color = '#2ECC71';
  enAnimacionGallinas = false; document.getElementById('btn-ant').disabled = false; document.getElementById('btn-sig').disabled = false;
}

async function animacionVeinte() {
  enAnimacionGallinas = true; document.getElementById('btn-ant').disabled = true; document.getElementById('btn-sig').disabled = true;
  document.getElementById('digito-izq').textContent = '2'; document.getElementById('digito-der').textContent = '0';
  document.getElementById('lado-izq').classList.add('cerca-activa');
  for (let i = 0; i < 10; i++) document.getElementById('lado-der').innerHTML += `<div class="gallina pequena"></div>`;
  await esperar(600);
  document.getElementById('lado-der').classList.add('cerca-activa'); document.getElementById('digito-der').style.color = '#2ECC71';
  enAnimacionGallinas = false; document.getElementById('btn-ant').disabled = false;
}

// ==========================================
// LÓGICA: MONEDAS (¿CUÁNTO HAY?)
// ==========================================
let nivelMonedas = 1;
let cantMonedas = { 1000: 0, 100: 0, 10: 0, 1: 0 };
const titulosCajas = { 1000: "Millares ($1000)", 100: "Centenas ($100)", 10: "Decenas ($10)", 1: "Unidades ($1)" };

window.cambiarNivelMonedas = function(nivel) {
  nivelMonedas = nivel;
  const botones = document.querySelectorAll('#actividad-monedas .selector-nivel button');
  botones.forEach((b, i) => b.classList.toggle('activo', i === nivel - 1));
  generarRetoMonedas();
};

document.getElementById('btn-salto-monedas').addEventListener('click', () => cambiarNivelMonedas(nivelMonedas));
document.getElementById('btn-revisar-monedas').addEventListener('click', revisarMonedas);

function generarRetoMonedas() {
  document.getElementById('resultado-monedas').textContent = "";
  document.getElementById('btn-revisar-monedas').disabled = false;
  
  cantMonedas[1] = randInt(1, 9);
  cantMonedas[10] = nivelMonedas >= 2 ? randInt(1, 9) : 0;
  cantMonedas[100] = nivelMonedas >= 3 ? randInt(1, 9) : 0;
  cantMonedas[1000] = nivelMonedas >= 4 ? randInt(1, 9) : 0;

  // Dibujar Dinero
  const areaDinero = document.getElementById('area-dinero');
  areaDinero.innerHTML = '';
  [1000, 100, 10, 1].forEach(val => {
    for (let i = 0; i < cantMonedas[val]; i++) {
      let clase = val >= 100 ? 'img-billete' : 'img-moneda';
      let ext = val === 100 ? 'jpg' : 'png'; // Ojo aquí muchacho
      let src = `/assets/${val >= 100 ? 'billete' : 'moneda'}${val}.${ext}`;
      areaDinero.innerHTML += `<img src="${src}" class="img-dinero ${clase}">`;
    }
  });

  // Dibujar Cajas de Input
  const areaCajas = document.getElementById('cajas-inputs');
  areaCajas.innerHTML = '';
  [1000, 100, 10, 1].forEach(val => {
    if ((val === 1000 && nivelMonedas < 4) || (val === 100 && nivelMonedas < 3) || (val === 10 && nivelMonedas < 2)) return;
    areaCajas.innerHTML += `
      <div class="caja-input">
        <label><b>${titulosCajas[val]}</b></label>
        <input type="number" id="input-moneda-${val}" min="0" max="9" placeholder="0">
      </div>
    `;
  });
}

function revisarMonedas() {
  let correcto = true;
  [1000, 100, 10, 1].forEach(val => {
    if ((val === 1000 && nivelMonedas < 4) || (val === 100 && nivelMonedas < 3) || (val === 10 && nivelMonedas < 2)) return;
    let inputVal = parseInt(document.getElementById(`input-moneda-${val}`).value) || 0;
    if (inputVal !== cantMonedas[val]) correcto = false;
  });

  const res = document.getElementById('resultado-monedas');
  if (correcto) {
    res.textContent = "¡Excelente! 🌟"; res.style.color = "#27AE60";
    document.getElementById('btn-revisar-monedas').disabled = true;
    setTimeout(() => cambiarNivelMonedas(nivelMonedas), 2000);
  } else {
    res.textContent = "Uy, vuélvelos a contar despacito 🤔"; res.style.color = "#E74C3C";
  }
}

// ==========================================
// LÓGICA: TIENDITA (¡A PAGAR!)
// ==========================================
let nivelTiendita = 1;
let objetivoTiendita = 0;
let dineroBandeja = { 1000: 0, 100: 0, 10: 0, 1: 0 };

window.cambiarNivelTiendita = function(nivel) {
  nivelTiendita = nivel;
  const botones = document.querySelectorAll('#actividad-tiendita .selector-nivel button');
  botones.forEach((b, i) => b.classList.toggle('activo', i === nivel - 1));
  generarRetoTiendita();
};

document.getElementById('btn-salto-tiendita').addEventListener('click', () => cambiarNivelTiendita(nivelTiendita));
document.getElementById('btn-limpiar').addEventListener('click', limpiarBandeja);
document.getElementById('btn-pagar').addEventListener('click', revisarTiendita);

function generarRetoTiendita() {
  limpiarBandeja();
  document.getElementById('resultado-tiendita').textContent = "";
  document.getElementById('btn-pagar').disabled = false;
  
  if (nivelTiendita === 1) objetivoTiendita = randInt(1, 9);
  else if (nivelTiendita === 2) objetivoTiendita = randInt(10, 99);
  else if (nivelTiendita === 3) objetivoTiendita = randInt(100, 999);
  else objetivoTiendita = randInt(1000, 9999);
  
  document.getElementById('lbl-objetivo').textContent = `Total: $${objetivoTiendita}`;
  
  // Mostrar u ocultar botones de cartera según nivel
  const cartera = document.getElementById('cartera');
  cartera.innerHTML = '';
  [1000, 100, 10, 1].forEach(val => {
    if ((val === 1000 && nivelTiendita < 4) || (val === 100 && nivelTiendita < 3) || (val === 10 && nivelTiendita < 2)) return;
    let clase = val >= 100 ? 'img-billete' : 'img-moneda';
    let ext = val === 100 ? 'jpg' : 'png';
    cartera.innerHTML += `<img src="/assets/${val >= 100 ? 'billete' : 'moneda'}${val}.${ext}" class="img-dinero ${clase}" onclick="agregarDinero(${val})">`;
  });
}
window.agregarDinero = function(val) {
  // Regla de excepción: El billete de 1000 no puede pasar de 9
  if (val === 1000 && dineroBandeja[1000] >= 9) {
    const res = document.getElementById('resultado-tiendita');
    res.textContent = "¡Ya no hay billetes más grandes! 🛑";
    res.style.color = "#E74C3C";
    return;
  }

  // Agregamos el dinero normalmente
  dineroBandeja[val]++;
  actualizarBandeja();

  // Ejecutamos la revisión de conversiones en cadena
  revisarConversionesDinero();
}

function revisarConversionesDinero() {
  // 10 monedas de $1 -> 1 moneda de $10
  if (dineroBandeja[1] >= 10) {
    setTimeout(() => {
      dineroBandeja[1] -= 10;
      dineroBandeja[10]++;
      actualizarBandeja();
      revisarConversionesDinero(); // Revisa si el cambio activó otra conversión
    }, 400); // 400 milisegundos para que se note el cambio visual
  }
  // 10 monedas de $10 -> 1 billete de $100
  else if (dineroBandeja[10] >= 10) {
    setTimeout(() => {
      dineroBandeja[10] -= 10;
      dineroBandeja[100]++;
      actualizarBandeja();
      revisarConversionesDinero();
    }, 400);
  }
  // 10 billetes de $100 -> 1 billete de $1000
  else if (dineroBandeja[100] >= 10) {
    // Protección por si ya hay 9 billetes de 1000, no dejamos que se acumule el décimo de 100
    if (dineroBandeja[1000] >= 9) {
      dineroBandeja[100] = 9; // Forzamos el límite máximo en 9
      actualizarBandeja();
      return;
    }
    setTimeout(() => {
      dineroBandeja[100] -= 10;
      dineroBandeja[1000]++;
      actualizarBandeja();
      revisarConversionesDinero();
    }, 400);
  }
}

window.quitarDinero = function(val) {
  if (dineroBandeja[val] > 0) {
    dineroBandeja[val]--;
    // Limpiamos advertencias si quita dinero
    document.getElementById('resultado-tiendita').textContent = "";
  }
  actualizarBandeja();
}
function limpiarBandeja() {
  dineroBandeja = { 1000: 0, 100: 0, 10: 0, 1: 0 };
  actualizarBandeja();
}

function actualizarBandeja() {
  const area = document.getElementById('area-bandeja');
  area.innerHTML = '';
  let totalLlevas = 0;
  
  [1000, 100, 10, 1].forEach(val => {
    totalLlevas += dineroBandeja[val] * val;
    for (let i = 0; i < dineroBandeja[val]; i++) {
      let ext = val === 100 ? 'jpg' : 'png';
      area.innerHTML += `<img src="/assets/${val >= 100 ? 'billete' : 'moneda'}${val}.${ext}" class="img-dinero ${val >= 100 ? 'img-billete' : 'img-moneda'}" onclick="quitarDinero(${val})" style="cursor: pointer;">`;
    }
  });
  
  document.getElementById('lbl-actual').textContent = `Llevas: $${totalLlevas}`;
}

function revisarTiendita() {
  let totalPagado = (dineroBandeja[1000] * 1000) + (dineroBandeja[100] * 100) + (dineroBandeja[10] * 10) + dineroBandeja[1];
  const res = document.getElementById('resultado-tiendita');
  
  if (totalPagado === objetivoTiendita) {
    res.textContent = "¡Pago exacto, mijo! ¡Qué bárbaro! 🌟"; res.style.color = "#27AE60";
    document.getElementById('btn-pagar').disabled = true;
    setTimeout(() => cambiarNivelTiendita(nivelTiendita), 2500);
  } else if (totalPagado < objetivoTiendita) {
    res.textContent = "Uy, te falta dinerito. ¡Síguele echando! 🧐"; res.style.color = "#E74C3C";
  } else {
    res.textContent = "¡Te pasaste de la cuenta! Dale a limpiar y vuelve a intentar. 😅"; res.style.color = "#E74C3C";
  }
}
// ==========================================
// LÓGICA: SILABARIO
// ==========================================
let nivelSilabario = 0; 
let formatoSilabario = 'minusculas'; // Estado por defecto

window.cambiarNivelSilabario = function(nivel) {
  nivelSilabario = nivel;
  const botones = document.querySelectorAll('#actividad-silabario .selector-nivel button');
  // Buscamos por el atributo personalizado para que no importe el orden
  botones.forEach((b) => {
    const dataNivel = b.getAttribute('data-nivel');
    b.classList.toggle('activo', dataNivel !== null && parseInt(dataNivel) === nivel);
  });
  mostrarNuevaPalabra();
};

window.cambiarFormatoSilabario = function(formato) {
  formatoSilabario = formato;
  const botones = document.querySelectorAll('.btn-formato');
  // Pintamos el botón seleccionado y despintamos los otros
  botones.forEach(b => {
    if (b.id === `btn-formato-${formato}`) {
      b.style.backgroundColor = '#34495e';
      b.style.color = 'white';
    } else {
      b.style.backgroundColor = '#ecf0f1';
      b.style.color = '#2c3e50';
    }
  });
  mostrarNuevaPalabra();
};

document.getElementById('btn-nueva-palabra').addEventListener('click', mostrarNuevaPalabra);

function mostrarNuevaPalabra() {
  let palabra = obtenerPalabraAleatoria(nivelSilabario);
  
  // Transformamos la palabra según el botón activo antes de enviarla a cortar en sílabas
  if (formatoSilabario === 'mayusculas') {
    palabra = palabra.toUpperCase();
  } else if (formatoSilabario === 'inicial') {
    palabra = palabra.charAt(0).toUpperCase() + palabra.slice(1).toLowerCase();
  } else {
    palabra = palabra.toLowerCase();
  }

  const areaPalabra = document.getElementById('area-palabra');
  areaPalabra.innerHTML = generarHTMLSilabas(palabra);
}