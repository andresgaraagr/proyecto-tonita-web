// src/utils/colores.js
import { separarEnSilabas } from '../activities/silabario.js';

// Paleta de colores para las sílabas
const colores = ['#E74C3C', '#3B8ED0', '#2ECC71', '#F39C12', '#9B59B6', '#E67E22'];

export function generarHTMLSilabas(palabra) {
    const silabas = separarEnSilabas(palabra);
    let html = '';
    
    silabas.forEach((silaba, index) => {
        const color = colores[index % colores.length];
        // Resaltar vocales acentuadas con la clase 'acento-brillante'
        const silabaConBrillo = silaba.replace(/([áéíóúÁÉÍÓÚ])/g, '<span class="acento-brillante">$1</span>');
        
        // Envolvemos cada sílaba en una etiqueta de HTML con su color
        html += `<span style="color: ${color}; margin: 0 2px;">${silabaConBrillo}</span>`;
    });
    
    return html;
}