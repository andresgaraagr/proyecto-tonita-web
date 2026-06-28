// src/activities/silabario.js

const nivel0 = ["a", "e", "i", "o", "u", "m", "p", "s", "l", "t", "n", "d", "f"];
const nivel1 = ["el", "la", "de", "que", "y", "a", "en", "un", "ser", "se", "no", "por", "con", "su", "para", "como", "estar", "tener", "le", "lo"];
const nivel2 = [...nivel1, "todo", "pero", "más", "hacer", "o", "poder", "decir", "este", "ir", "otro", "ese", "si", "me", "ya", "ver", "porque", "dar", "cuando", "él", "muy", "sin", "vez", "mucho", "saber", "qué", "sobre", "mi", "alguno", "mismo", "yo"];
const nivel3 = [...nivel2, "también", "hasta", "año", "dos", "querer", "entre", "así", "primero", "desde", "grande", "eso", "ni", "nosotros", "llegar", "pasar", "tiempo", "ella", "sí", "día", "uno", "bien", "poco", "deber", "entonces", "poner", "cosa", "tanto", "hombre", "parecer", "nuestro", "tan", "donde", "ahora", "parte", "después", "vida", "quedar", "siempre", "creer", "hablar", "llevar", "dejar", "nada", "cada", "seguir", "menos", "nuevo", "algo", "sólo"];
const nivel4 = [...nivel3, "pues", "llamar", "venir", "pensar", "aquel", "momento", "sino", "esto", "salir", "volver", "forma", "antes", "bueno", "casa", "aunque", "mundo", "tres", "caso", "estado", "mayor", "mejor", "escribir", "país", "lugar", "persona", "ahí", "sentir", "según", "mirar", "conocer", "nadie", "nunca", "trabajo", "mujer", "historia", "ejemplo", "mientras", "ciudad", "tarde", "ley", "importante", "guerra", "padre", "cambio", "cara", "familia", "idea", "agua", "noche", "juego", "luz", "verdad", "mes", "niño", "madre", "palabra", "libro", "ojo", "hora", "cabeza", "amigo", "sentido", "lado", "centro", "razón", "grupo", "cuerpo", "amor", "final", "pueblo", "fin", "problema", "mano", "dios", "tipo", "voz", "hijo", "arte", "sistema", "política", "sociedad", "fuerza", "partido", "realidad", "obra", "gobierno", "acción", "punto", "programa", "empresa", "número", "derecho", "estudio"];

const listas = { 0: nivel0, 1: nivel1, 2: nivel2, 3: nivel3, 4: nivel4 };

export function separarEnSilabas(palabra) {
    let silabas = palabra.match(/(?:[bcdfghjklmnñpqrstvwxyz]*[aeiouáéíóúü]+(?:[bcdfghjklmnñpqrstvwxyz](?![aeiouáéíóúü]))*)/gi);
    return silabas || [palabra];
}

export function obtenerPalabraAleatoria(nivel) {
    const palabras = listas[nivel] || listas[0];
    let pesoTotal = 0;
    
    const opciones = palabras.map(palabra => {
        let peso = 1;
        if (nivel === 0) {
            if (/^[aeiou]$/i.test(palabra)) peso = 3;
        } else {
            const numSilabas = separarEnSilabas(palabra).length;
            peso = 1 / numSilabas; 
        }
        pesoTotal += peso;
        return { palabra, peso };
    });

    let aleatorio = Math.random() * pesoTotal;
    for (let op of opciones) {
        if (aleatorio < op.peso) return op.palabra;
        aleatorio -= op.peso;
    }
    return palabras[0];
}