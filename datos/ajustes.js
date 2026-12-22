/* ajustes.js — OPCIONAL. Guárdalo dentro de la carpeta "datos/" junto a los demás archivos.
   Sirve para corregir nombres de rasgos, subclases, dotes, razas, trasfondos, equipo y hechizos
   sin modificar los archivos base extraídos del manual.

   Estructura:
   - renombrar:            diccionario plano "Nombre actual": "Nombre correcto" (compatible con 1.0.8).
   - renombrarPorContexto: claves compuestas para los 14 rasgos con título duplicado en el PDF:
                           "Clase|Nivel|Nombre" o "Clase|Subclase|Nivel|Nombre".
   - resolver(nombre, clase, nivel, subclase): resuelve primero por contexto y luego por nombre plano.
*/
window.DND_AJUSTES = {
  renombrar: {
    // === 1. RASGOS BASE DE CLASE (Traducciones no oficiales y erratas) ===
    "Multiataque": "Ataque Adicional",
    "Multiataque (2)": "Ataque Adicional (2)",
    "Multiataque (3)": "Ataque Adicional (3)",
    "Lanzamiento de Hechizos": "Lanzamiento de Conjuros",
    "Lanzamiento de Hechizo": "Lanzamiento de Conjuros",
    "Defensa Sin Armadura": "Defensa sin Armadura",
    "Movimiento Sin Armadura": "Movimiento sin Armadura",
    "Arreglo Mágico": "Chapuza Mágica",
    "La Herramienta Precisa Para el Trabajo": "La Herramienta Adecuada para el Trabajo",
    "La Herramienta Precisa para el Trabajo": "La Herramienta Adecuada para el Trabajo",
    "Mente Brillante": "Destello de Genio",
    "Almacenamiento de Hechizos en Objetos": "Objeto Almacenador de Conjuros",
    "Senda Primaria": "Senda Primitiva",
    "Critico Brutal": "Crítico Brutal",
    "Campeón Primario": "Campeón Primigenio",
    "Inspiración de Bardo": "Inspiración Bárdica",
    "Polivalente": "Aprendiz de Mucho",
    "Experto": "Pericia",
    "Contraoda": "Contraencantamiento",
    "Contraencanto": "Contraencantamiento",
    "Don de Pacto": "Don del Pacto",
    "Arcanum Místico": "Arcano Místico",
    "Maestro Arcano": "Maestro Sobrenatural",
    "Destruir No Muertos": "Destruir Muertos Vivientes",
    "Lengua Druídica": "Druídico",
    "Circulo Druídico": "Círculo Druídico",
    "Cuerpo Eterno": "Cuerpo Atemporal",
    "Conjuros Bestiales": "Conjuros de Bestia",
    "Explorador de lo Natural": "Explorador Natural",
    "Conciencia Primitiva": "Conciencia Primigenia",
    "Zancada de la Tierra": "Zancada Forestal",
    "Ocultarse a Plena Vista": "Esconderse a Plena Vista",
    "Esfumarte": "Desvanecerse",
    "Sentidos Salvajes": "Sentidos Ferales",
    "Asesino de Enemigos": "Azote de Enemigos",
    "Nuevas Energías": "Tomar Aliento",
    "Restablecimiento de Hechicero": "Restauración Hechicera",
    "Restauración Mágica": "Restauración Hechicera",
    "Maestría de Hechizos": "Maestría de Conjuros",
    "Hechizo de Signatura": "Conjuros Distintivos",
    "Golpes Potenciados por Ki": "Golpes Potenciados con Ki",
    "Quietud de la Mente": "Mente Tranquila",
    "Pureza del Cuerpo": "Pureza Corporal",
    "Alma Diamantina": "Alma de Diamante",
    "Cuerpo Imperecedero": "Cuerpo Atemporal",
    "Perfección de Uno Mismo": "Ser Perfecto",
    "Imposición de Manos": "Imponer las Manos",
    "Toque de Purificación": "Toque Purificador",

    // === 2. RASGOS CON TEXTO RESIDUAL DEL PDF (Encabezados mal cortados) ===
    "Sabiduría Arquetipo de Explorador": "Arquetipo de Explorador",
    "Pasamiento Armadura Arcana": "Armadura Arcana",
    "Bardo Habilidad Incomparable": "Habilidad Incomparable",
    "Similitud Presencia Feérica": "Presencia Feérica",
    "Sacralizar Bendición del Oscuro": "Bendición del Oscuro",
    "Telequinesia Mente Despierta": "Mente Despierta",
    "Contagio Entre los Muertos": "Entre los Muertos",
    "Caparazón Antivida Forma Aterradora": "Forma Aterradora",
    "Marid Agua Lista de Hechizos Expandida": "Lista de Conjuros Expandida",
    "Escudriñamiento Dominio del Conocimiento": "Bendiciones del Conocimiento",
    "Escudriñamiento Truco Adicional": "Truco Adicional",
    "CA Golpe Divino": "Golpe Divino",
    "Deidad del Orden Panteón Aureon Eberron Bane Reinos Olvidados Majere Dragon Lance Pholtus Greyhawk Tyr Reinos Olvidados Wee Jas Greyhawk Hechizos del Dominio de la Orden": "Conjuros del Dominio del Orden",
    "Gnomish Paladine Dragonlance Rao Greyhawk Hechizos del Dominio de la Paz": "Conjuros del Dominio de la Paz",
    "Rary Elemento de Paz": "Implemento de Paz",
    "Orden Panteón Boldrei Eberron Celestian Greyhawk Doi Arrah Eberron Helm Reinos Olvidados IImater Reinos Olvidados Mishakal Dragonlance Selune Reinos Olvidados Yondalla Halfling Hechizos del Dominio del Crepúsculo": "Conjuros del Dominio del Crepúsculo",
    "Contagio Halo de Esporas": "Halo de Esporas",
    "Similitud Emboscador de la Penumbra": "Emboscador de la Penumbra",
    "Inteligencia Ligadura de Arma": "Vínculo con Arma",
    "Dragon Tipo de Daño Azul Eléctrico Blanco Frío Bronce Eléctrico Cobre Ácido Latón Fuego Negro Ácido Oro Fuego Rojo Fuego Plata Frío Verde Veneno Ancestro Dragon": "Ancestro Dracónico",
    "Dioses": "Favorecido por los Dioses",
    "Telequinesia Habla Telepática": "Habla Telepática",
    "Ligadura Telepática de Rary Inmovilizar Monstruo Doble Engañoso Fuego Lunar": "Fuego Lunar",
    "Mariposa Mano Sanadora": "Mano Sanadora",
    "Escudriñamiento Canalizar Divinidad": "Canalizar Divinidad",
    "Contagio Canalizar Divinidad": "Canalizar Divinidad",
    "Geas Canalizar Divinidad": "Canalizar Divinidad",
    "Comunión Aura de Presteza": "Aura de Presteza",

    // === 3. RASGOS DE SUBCLASE (Traducciones no oficiales, anglicismos y erratas) ===
    "Cañón de Eldritch": "Cañón Sobrenatural",
    "Choque Arcano": "Sacudida Arcana",
    "Caminata Espiritual": "Caminante Espiritual",
    "Ademan de la Cuchilla": "Floritura de Espada",
    "Ademán Maestro": "Floritura Maestra",
    "Cuentos del Mas Allá": "Relatos del Más Allá",
    "Maldicion del Hexblade": "Maldición del Filo Maldito",
    "Tentáculo Guardian": "Tentáculo Guardián",
    "Tentáculo Atrapadores": "Tentáculos Atrapadores",
    "Sumergida Insondable": "Inmersión Insondable",
    "Lanzamiento de Hechizo Potente": "Lanzamiento de Conjuros Potente",
    "Lanzamiento de Hechizos Potentes": "Lanzamiento de Conjuros Potente",
    "Acolito de la Naturaleza": "Acólito de la Naturaleza",
    "Sanador Suprema": "Sanación Suprema",
    "Iniciativa Arcana": "Iniciado Arcano",
    "Vinculo Inspirador": "Vínculo Inspirador",
    "Vinculo Protector": "Vínculo Protector",
    "Vinculo Mejorado": "Vínculo Mejorado",
    "Pasos Nocturno": "Pasos de la Noche",
    "Hechizos del Circulo": "Conjuros del Círculo",
    "Formas del Circulo": "Formas del Círculo",
    "Espíritu Guardian": "Espíritu Guardián",
    "Magia del Guardian del Enjambre": "Magia del Guardián del Enjambre",
    "Don Draconido": "Don Dracónico",
    "Vinculo del Colmillo y la Escama": "Vínculo del Colmillo y la Escama",
    "Vinculo Perfecto": "Vínculo Perfecto",
    "Critico Mejorado": "Crítico Mejorado",
    "Critico Superior": "Crítico Superior",
    "Estilo de Lucha Adicional": "Estilo de Combate Adicional",
    "Nacido Para la Silla": "Nacido para la Silla",
    "Alas de Dragon": "Alas de Dragón",
    "Esculpir Hechizo": "Esculpir Conjuros",
    "Resistencia a Hechizos": "Resistencia a Conjuros",
    "Cancion de Defensa": "Canción de Defensa",
    "Cancion de Victoria": "Canción de Victoria",
    "Libro de Hechizos Despierto": "Libro de Conjuros Despierto",
    "Toque Medico": "Toque Médico",
    "Rafaga Hiriente y Sanadora": "Ráfaga Hiriente y Sanadora",
    "Aliento del Dragon": "Aliento del Dragón",
    "Aura del Guardian": "Aura del Guardián",
    "Trabajo en el Segundo Piso": "Allanar Moradas",
    "Oído Para el Engaño": "Oído para el Engaño",
    "Ojo Para los Detalles": "Ojo para los Detalles",
    "Ojo Para la Debilidad": "Ojo para la Debilidad",
    "Ladrón de Hechizos": "Ladrón de Conjuros",
    "Estilo": "Panache",

    // === 4. NOMBRES DE SUBCLASES (Erratas y anglicismos) ===
    "El Archi Feérico": "El Archihada",
    "El Hexblade": "El Filo Maldito",
    "Dominio de Luz": "Dominio de la Luz",
    "Guardian del Enjambre": "Guardián del Enjambre",
    "Caballero del Dragon Purpura": "Caballero del Dragón Púrpura",
    "Cuchilla Espiritual o Soulknife": "Cuchilla Espiritual",

    // === 5. DOTES, RAZAS, TRASFONDOS Y EQUIPO (Traducciones no oficiales y erratas) ===
    "Tocado por lo Desconocido": "Tocado por las Hadas",
    "Elasticidad a Gachas": "Agilidad de Chaparro",
    "Alborotador de Taberna": "Peleón de Taberna",
    "Gran Experto en Armas": "Maestro de Armas Grandes",
    "Experto en Armas de Asta": "Maestro de Armas de Asta",
    "Luchador con Dos Armas": "Combatiente con Dos Armas",
    "Experto en Varias Habilidades": "Experto en Habilidades",
    "Telepatía": "Telépata",
    "Linaje Customizado": "Linaje Personalizado",
    "Búhonido o Owlin": "Búhonido",
    "Conéjido o Harengon (Legado)": "Harengon (Legado)",
    "Hada o Fairy (Legado)": "Hada (Legado)",
    "Cambiaformas o Shifter": "Cambiaformas",
    "Cambiante o Changeling": "Cambiante",
    "Lizardfolk (Legado)": "Hombre Lagarto (Legado)",
    "Lizardfolk u Hombres Lagarto": "Hombre Lagarto",
    "Sangre Maldita o Hexblood": "Sangre Maldita",
    "Tortuga (Legado)": "Tortle (Legado)",
    "Tortuga": "Tortle",
    "Héroe de Pueblo": "Héroe del Pueblo",
    "Miembro de Una Tribu Uthgardt": "Miembro de una Tribu Uthgardt",
    "Noble de Waterdeep": "Noble de Aguas Profundas",
    "Ojo de Guardian": "Ojo de Guardián",
    "Atendido Como Corresponde": "Atendido como Corresponde",
    "Equipo para Dungeons": "Equipo de Explorador de Mazmorras",

    // === 6. HECHIZOS (Erratas de tildes, mayúsculas o traducciones literales) ===
    "Garrote/Shillelagh": "Garrote Mágico (Shillelagh)",
    "Conjurar ser Feérico": "Conjurar Ser Feérico",
    "Magnifica Mansión de Mordenkainen": "Magnífica Mansión de Mordenkainen",
    "Aura sagrada": "Aura Sagrada",
    "Abrasador de Aganazzar": "Calcinador de Aganazzar",
    "Agarre de Tierra de Maximiliano": "Agarre Terrestre de Maximilian",
    "Siestecita": "Sueño Reparador",
    "Muñequera": "Bolsillo de Muñeca",
    "Tocar a los Muertos": "Doblar por los Muertos",
    "Llamada Infernal": "Invocación Infernal",
    "Empoderar Habilidades": "Potenciar Habilidad"
  },

  // === 7. RASGOS CON TÍTULO DUPLICADO EN EL PDF ORIGINAL (14 correcciones por contexto) ===
  renombrarPorContexto: {
    "Paladín|10|Aura de Protección": "Aura de Coraje",
    "Bárbaro|Senda del Guardián Ancestral|10|Escudo Espiritual": "Consultar a los Espíritus",
    "Bárbaro|Senda del Guardián Ancestral|14|Escudo Espiritual": "Ancestros Vengativos",
    "Bárbaro|Senda del Fanático|14|Presencia Fanática": "Furia Más Allá de la Muerte",
    "Brujo|El Infernal|14|Resistencia Infernal": "Arrojar al Infierno",
    "Clérigo|Dominio de la Tumba|17|Lanzamiento de Hechizos Potentes": "Guardián de Almas",
    "Explorador|Señor de las Bestias|15|Furia Bestial": "Compartir Conjuros",
    "Explorador|Asesino de Monstruos|11|Defensa Sobrenatural": "Némesis del Conjurador",
    "Mago|Escuela de Ilusión|10|Ilusiones Maleables": "Yo Ilusorio",
    "Paladín|Juramento de la Venganza|15|Vengador Implacable": "Alma de Venganza",
    "Paladín|Juramento de Conquista|7|Canalizar Divinidad": "Aura de Conquista",
    "Paladín|Juramento de los Vigilantes|20|Represión Vigilante": "Baluarte Mortal",
    "Pícaro|Espadachín|17|Maniobra Elegante": "Maestro Duelista",
    "Pícaro|Fantasma|17|Ficha de los Difuntos": "Amigo de la Muerte"
  },

  // Helper listo para usar desde fixName() o nucleo.js (100% retrocompatible)
  resolver: function(nombre, clase, nivel, subclase) {
    const raw = (nombre || "").trim();
    if (!raw) return raw;
    const ctx = this.renombrarPorContexto || {};
    const flat = this.renombrar || {};
    if (clase && nivel != null) {
      if (subclase) {
        const kSub = `${clase}|${subclase}|${nivel}|${raw}`;
        if (ctx[kSub]) return ctx[kSub];
      }
      const kBase = `${clase}|${nivel}|${raw}`;
      if (ctx[kBase]) return ctx[kBase];
    }
    return flat[raw] || raw;
  }
};
