# Herramientas de Mesa — D&D 5e (`v1.5.0`)

Colección de herramientas web **100% offline / sin servidor** para crear fichas imprimibles de D&D 5ª Edición y consultar reglas, conjuros, razas, clases, subclases, dotes y equipo en mesa.

## Módulos incluidos

| Archivo | Descripción |
| :--- | :--- |
| `index.html` | Portada principal con acceso directo a las 4 herramientas. |
| `Creador_Oficial.html` | Creador completo con clases oficiales, 73 razas, trasfondos, dotes, grimorio con conjuros automáticos y hoja imprimible en tamaño Carta (Hoja 1, Hoja 2, Hoja 3 automática y Hoja de Conjuros). |
| `Creador_Homebrew.html` | Creador con clases personalizadas de mesa (*Samurái, Defensor, El Luchador, Hoja Espiritual* y *Vexilario*). |
| `Creador_RO.html` | Creador del módulo **Ragnarok Online** (subclases RO, hechizos/armas especiales y clase *Novice / Super Novice*). |
| `Compendio_DnD5e.html` | Compendio de consulta rápida en mesa con buscador global (`Ctrl+K` o `/`) que indexa reglas de mesa, hechizos con alias, rasgos de clase y subclase, razas, dotes, trasfondos y equipo. |

## Estructura de carpetas requerida

GitHub Pages distingue entre mayúsculas y minúsculas, por lo que conviene mantener exactamente esta estructura:

```text
/
├── index.html
├── README.md
├── Creador_Oficial.html
├── Creador_Homebrew.html
├── Creador_RO.html
├── Compendio_DnD5e.html
├── app/
│   ├── estilos.css
│   └── nucleo.js
└── datos/
    ├── ajustes.js
    ├── clases.js
    ├── dotes.js
    ├── equipo.js
    ├── hechizos.js
    ├── multiclase.js
    ├── razas.js
    ├── trasfondos.js
    ├── homebrew/
    │   ├── clases_homebrew.js
    │   ├── equipo_homebrew.js
    │   ├── hechizos_hoja_espiritual.js
    │   └── multiclase_homebrew.js
    └── ro/
        ├── clases_ro.js
        ├── equipo_ro.js
        ├── hechizos_ro.js
        ├── reglas_ro.js
        └── subclases_ro.js
```

## Uso rápido para jugadores

1. **Guardado automático privado:** cada jugador guarda sus fichas en su propio navegador (`localStorage`), así que nadie sobrescribe los personajes de los demás.
2. **Múltiples personajes:** usa la barra superior *Mis Personajes* para crear, duplicar o alternar entre fichas.
3. **Respaldo y traspaso de fichas:** usa **Guardar .json** para descargar tu personaje y enviárselo al DM o cargarlo en otro dispositivo con **Cargar .json**.
4. **Impresión en tamaño Carta:** desde la pestaña *8. Hoja D&D 5e*, pulsa **Imprimir / Guardar PDF (Carta)**. Si la Hoja 2 supera el tamaño cómodo de lectura, la progresión de clase se traslada automáticamente a una **Hoja 3** a doble columna.
5. **Ver última actualización:** comprueba que la etiqueta en pantalla muestre **`v1.5.0`**. Si ves una versión anterior tras una actualización, recarga con **`Ctrl + F5`**.
