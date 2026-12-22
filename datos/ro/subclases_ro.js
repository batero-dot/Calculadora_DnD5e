window.DND_DATA = window.DND_DATA || {};
window.DND_DATA.subclases_ro = [
  {
    "id": 1,
    "nombre": "El Creador (Alquimista)",
    "clase_base": "Artificiero",
    "clase_base_id": 1,
    "arquetipo_ro": "Creator / Alchemist",
    "nivel_subclase": 3,
    "fuente": "Homebrew RO — El Creador (Alquimista)",
    "homebrew": true,
    "tematica": "Ragnarok Online",
    "descripcion": "Los Creadores combinan la alquimia de combate con la biotecnología prohibida. En el campo de batalla alternan entre bombardear líneas enemigas con frascos incendiarios y corrosivos, lanzar pociones restauradoras a distancia y coordinar los ataques de un Homúnculo diseñado a medida.\n\nConjuros del Creador (Obligatorios)\n\nSiempre tienes preparados los siguientes conjuros al alcanzar los niveles indicados; cuentan como conjuros de Artificiero para ti y no ocupan tu límite de conjuros preparados:\n\nNivel de Artificiero | Conjuros del Creador\n3.º | Identificar, Enmarañar\n5.º | Esfera Flamígera, Crecimiento de Espinas\n9.º | Crecimiento Vegetal, Palabra de Curación en Masa\n13.º | Esfera Vitriólica, Escudo de Fuego\n17.º | Nube Aniquiladora, Restablecimiento Mayor\n\nNivel 3: Farmacia\n\nObtienes competencia con los suministros de alquimista (si ya eras competente, obtienes competencia con otro tipo de herramientas de artesano o con el kit de herborista). Además, cuando elaboras pociones o suministros alquímicos no mágicos (o pociones de curación comunes y poco comunes), tardas la mitad de tiempo y gastas la mitad del coste en oro.\n\nNivel 3: Frascos Alquímicos\n\nDurante un descanso largo sintetizas una reserva de Frascos Alquímicos igual a tu bonificador de competencia. Recuperas todos los frascos gastados tras un descanso largo, y puedes gastar un espacio de conjuro (como acción adicional) para sintetizar frascos adicionales iguales al nivel del espacio gastado (sin superar tu máximo). Puedes gastar 1 Frasco Alquímico como acción para lanzar una de dos fórmulas (alcance 30 pies, usando tu CD y ataque de conjuros de Artificiero):\n\nDemostración (Fuego): Arrojas un frasco incendiario a un punto dentro del alcance. Cada criatura en un radio de 5 pies realiza una tirada de salvación de Destreza, sufriendo 2d6 de daño de fuego si falla o la mitad si tiene éxito. El área queda ardiendo hasta el inicio de tu siguiente turno: la primera vez que una criatura entre en la zona o inicie su turno allí sufre 1d6 de daño de fuego.\n\nTerror Ácido (Ácido): Realizas un ataque de conjuro a distancia contra una criatura. Si impactas, sufre 2d6 de daño de ácido y su CA se reduce en -1 hasta el inicio de tu siguiente turno (este efecto no se acumula consigo mismo).\n\nEl daño base de Demostración y Terror Ácido escala con tu nivel de Artificiero: 3d6 en nivel 5, 4d6 en nivel 11 y 5d6 en nivel 17.\n\nNivel 3: Bioética — Homúnculo\n\nAl finalizar un descanso largo, das vida a un Homúnculo fiel que obedece tus órdenes y comparte tu iniciativa, actuando inmediatamente después de tu turno. Puede moverse y usar su reacción por cuenta propia, pero en su turno solo realiza la acción de Esquivar a menos que uses tu acción adicional para ordenarle atacar o activar su habilidad de variante. Si cae a 0 PG, puedes reconstituirlo tras un descanso largo (o gastando un espacio de conjuro de nivel 1+ durante 1 minuto).\n\nEstadísticas base del Homúnculo:\n\nTamaño: Pequeño (Constructo / Monstruosidad bioalquímica) · Velocidad: 30 pies.\n\nCA: 12 + tu bonificador de competencia · PG: 2 + tu modificador de Inteligencia + (5 × tu nivel de Artificiero).\n\nInmunidades: Daño de veneno y estado Envenenado.\n\nAtaque — Golpe Bioalquímico: Ataque cuerpo a cuerpo usando tu modificador de ataque de conjuro; si impacta, inflige 1d8 + tu bonificador de competencia de daño contundente o cortante (cuenta como mágico a partir del nivel 6).\n\nAl crear tu Homúnculo, eliges una variante (puedes cambiarla al recrearlo en un descanso largo):\n\nAmistr (Guardián): Obtiene +2 a su CA. Como reacción, cuando una criatura ataca a un objetivo distinto de él situado a 5 pies, impone desventaja a la tirada de ataque.\n\nLif (Soporte): Usando tu acción adicional para ordenarlo, toca a una criatura aliada a 5 pies para restaurarle 1d6 + tu modificador de Inteligencia puntos de golpe (usos iguales a tu bonificador de competencia por descanso largo).\n\nFilir (Veloz): Obtiene una velocidad de vuelo de 40 pies y el rasgo Vuelo Rasante (no provoca ataques de oportunidad al salir volando del alcance de un enemigo).\n\nVanilmirth (Elemental): Obtiene el ataque a distancia Capricho Elemental (alcance 30 pies, usando tu ataque de conjuro), que inflige 1d8 + tu bonificador de competencia de daño de ácido, frío, fuego o relámpago (eliges el tipo en cada ataque).\n\nNivel 5: Aprendizaje de Pociones y Lanzador de Pociones\n\nAprendizaje de Pociones: Siempre que lances un conjuro de Artificiero o utilices un Frasco Alquímico que inflija daño de ácido, fuego o veneno, o que restaure puntos de golpe, añades tu modificador de Inteligencia a una de sus tiradas de daño o curación.\n\nLanzador de Pociones (Potion Pitcher): Como acción adicional, gastas 1 Frasco Alquímico para arrojar un elixir instantáneo a ti o a un aliado situado a 30 pies o menos. El objetivo recupera 2d6 + tu modificador de Inteligencia puntos de golpe (3d6 + INT en nivel 11 y 4d6 + INT en nivel 17) o elimina una de las siguientes condiciones: Cegado, Ensordecido, Envenenado o Paralizado.\n\nNivel 9: Demostración Ácida y Protección Química Total\n\nDemostración Ácida (Acid Bomb): Como acción, consumes 2 Frascos Alquímicos (o 1 Frasco Alquímico y 1 espacio de conjuro de nivel 2 o superior) para lanzar una mezcla explosiva contra una criatura a 30 pies o menos. Realizas un ataque de conjuro a distancia:\n\nSi impactas, infliges 3d6 de daño de fuego + 3d6 de daño de ácido + tu modificador de Inteligencia (escala a 4d6 de fuego + 4d6 de ácido + INT en el nivel 15).\n\nCorrosión de Coraza: Si el objetivo posee CA 17 o superior, lleva armadura pesada o posee armadura natural, la reacción corrosiva se intensifica: sufre +2d6 de daño de ácido adicional (+3d6 en el nivel 15) y su CA se reduce en -2 hasta el inicio de tu siguiente turno.\n\nProtección Química Total (Full Chemical Protection): Al finalizar un descanso largo (o como acción gastando 1 Frasco Alquímico), recubres el equipo tuyo y de hasta tu modificador de Inteligencia aliados durante 8 horas: obtenéis resistencia al daño de ácido, inmunidad a ser desarmados contra vuestra voluntad, y vuestras armas y armaduras no pueden ser dañadas, oxidadas ni corroídas por efectos no mágicos ni monstruos (como cienos o monstruos oxidadores).\n\nNivel 15: Alquimia Crepuscular y Evolución del Homúnculo\n\nAlquimia Crepuscular: Al tirar Iniciativa, sintetizas automáticamente 2 Frascos Alquímicos (sin superar tu reserva máxima). Además, cuando utilizas Lanzador de Pociones, puedes arrojar la poción hasta a 2 aliados simultáneamente gastando un único frasco.\n\nEvolución del Homúnculo: Tu Homúnculo alcanza su forma madura y obtiene las siguientes mejoras:\n\nGana resistencia al daño de ácido y de fuego.\n\nEl daño base de su Golpe Bioalquímico (y del Capricho Elemental de Vanilmirth) aumenta a 2d8 + tu bonificador de competencia.\n\nLa curación de Lif aumenta a 2d6 + tu modificador de Inteligencia, Amistr obtiene resistencia al daño contundente, perforante y cortante no mágico, y la velocidad de vuelo de Filir aumenta a 50 pies.",
    "rasgos_por_nivel": [
      {
        "nivel": 3,
        "nombre": "Farmacia",
        "descripcion": "Obtienes competencia con los suministros de alquimista (si ya eras competente, obtienes competencia con otro tipo de herramientas de artesano o con el kit de herborista). Además, cuando elaboras pociones o suministros alquímicos no mágicos (o pociones de curación comunes y poco comunes), tardas la mitad de tiempo y gastas la mitad del coste en oro."
      },
      {
        "nivel": 3,
        "nombre": "Frascos Alquímicos",
        "descripcion": "Durante un descanso largo sintetizas una reserva de Frascos Alquímicos igual a tu bonificador de competencia. Recuperas todos los frascos gastados tras un descanso largo, y puedes gastar un espacio de conjuro (como acción adicional) para sintetizar frascos adicionales iguales al nivel del espacio gastado (sin superar tu máximo). Puedes gastar 1 Frasco Alquímico como acción para lanzar una de dos fórmulas (alcance 30 pies, usando tu CD y ataque de conjuros de Artificiero):\n\nDemostración (Fuego): Arrojas un frasco incendiario a un punto dentro del alcance. Cada criatura en un radio de 5 pies realiza una tirada de salvación de Destreza, sufriendo 2d6 de daño de fuego si falla o la mitad si tiene éxito. El área queda ardiendo hasta el inicio de tu siguiente turno: la primera vez que una criatura entre en la zona o inicie su turno allí sufre 1d6 de daño de fuego.\n\nTerror Ácido (Ácido): Realizas un ataque de conjuro a distancia contra una criatura. Si impactas, sufre 2d6 de daño de ácido y su CA se reduce en -1 hasta el inicio de tu siguiente turno (este efecto no se acumula consigo mismo).\n\nEl daño base de Demostración y Terror Ácido escala con tu nivel de Artificiero: 3d6 en nivel 5, 4d6 en nivel 11 y 5d6 en nivel 17."
      },
      {
        "nivel": 3,
        "nombre": "Bioética — Homúnculo",
        "descripcion": "Al finalizar un descanso largo, das vida a un Homúnculo fiel que obedece tus órdenes y comparte tu iniciativa, actuando inmediatamente después de tu turno. Puede moverse y usar su reacción por cuenta propia, pero en su turno solo realiza la acción de Esquivar a menos que uses tu acción adicional para ordenarle atacar o activar su habilidad de variante. Si cae a 0 PG, puedes reconstituirlo tras un descanso largo (o gastando un espacio de conjuro de nivel 1+ durante 1 minuto).\n\nEstadísticas base del Homúnculo:\n\nTamaño: Pequeño (Constructo / Monstruosidad bioalquímica) · Velocidad: 30 pies.\n\nCA: 12 + tu bonificador de competencia · PG: 2 + tu modificador de Inteligencia + (5 × tu nivel de Artificiero).\n\nInmunidades: Daño de veneno y estado Envenenado.\n\nAtaque — Golpe Bioalquímico: Ataque cuerpo a cuerpo usando tu modificador de ataque de conjuro; si impacta, inflige 1d8 + tu bonificador de competencia de daño contundente o cortante (cuenta como mágico a partir del nivel 6).\n\nAl crear tu Homúnculo, eliges una variante (puedes cambiarla al recrearlo en un descanso largo):\n\nAmistr (Guardián): Obtiene +2 a su CA. Como reacción, cuando una criatura ataca a un objetivo distinto de él situado a 5 pies, impone desventaja a la tirada de ataque.\n\nLif (Soporte): Usando tu acción adicional para ordenarlo, toca a una criatura aliada a 5 pies para restaurarle 1d6 + tu modificador de Inteligencia puntos de golpe (usos iguales a tu bonificador de competencia por descanso largo).\n\nFilir (Veloz): Obtiene una velocidad de vuelo de 40 pies y el rasgo Vuelo Rasante (no provoca ataques de oportunidad al salir volando del alcance de un enemigo).\n\nVanilmirth (Elemental): Obtiene el ataque a distancia Capricho Elemental (alcance 30 pies, usando tu ataque de conjuro), que inflige 1d8 + tu bonificador de competencia de daño de ácido, frío, fuego o relámpago (eliges el tipo en cada ataque)."
      },
      {
        "nivel": 5,
        "nombre": "Aprendizaje de Pociones y Lanzador de Pociones",
        "descripcion": "Aprendizaje de Pociones: Siempre que lances un conjuro de Artificiero o utilices un Frasco Alquímico que inflija daño de ácido, fuego o veneno, o que restaure puntos de golpe, añades tu modificador de Inteligencia a una de sus tiradas de daño o curación.\n\nLanzador de Pociones (Potion Pitcher): Como acción adicional, gastas 1 Frasco Alquímico para arrojar un elixir instantáneo a ti o a un aliado situado a 30 pies o menos. El objetivo recupera 2d6 + tu modificador de Inteligencia puntos de golpe (3d6 + INT en nivel 11 y 4d6 + INT en nivel 17) o elimina una de las siguientes condiciones: Cegado, Ensordecido, Envenenado o Paralizado."
      },
      {
        "nivel": 9,
        "nombre": "Demostración Ácida y Protección Química Total",
        "descripcion": "Demostración Ácida (Acid Bomb): Como acción, consumes 2 Frascos Alquímicos (o 1 Frasco Alquímico y 1 espacio de conjuro de nivel 2 o superior) para lanzar una mezcla explosiva contra una criatura a 30 pies o menos. Realizas un ataque de conjuro a distancia:\n\nSi impactas, infliges 3d6 de daño de fuego + 3d6 de daño de ácido + tu modificador de Inteligencia (escala a 4d6 de fuego + 4d6 de ácido + INT en el nivel 15).\n\nCorrosión de Coraza: Si el objetivo posee CA 17 o superior, lleva armadura pesada o posee armadura natural, la reacción corrosiva se intensifica: sufre +2d6 de daño de ácido adicional (+3d6 en el nivel 15) y su CA se reduce en -2 hasta el inicio de tu siguiente turno.\n\nProtección Química Total (Full Chemical Protection): Al finalizar un descanso largo (o como acción gastando 1 Frasco Alquímico), recubres el equipo tuyo y de hasta tu modificador de Inteligencia aliados durante 8 horas: obtenéis resistencia al daño de ácido, inmunidad a ser desarmados contra vuestra voluntad, y vuestras armas y armaduras no pueden ser dañadas, oxidadas ni corroídas por efectos no mágicos ni monstruos (como cienos o monstruos oxidadores)."
      },
      {
        "nivel": 15,
        "nombre": "Alquimia Crepuscular y Evolución del Homúnculo",
        "descripcion": "Alquimia Crepuscular: Al tirar Iniciativa, sintetizas automáticamente 2 Frascos Alquímicos (sin superar tu reserva máxima). Además, cuando utilizas Lanzador de Pociones, puedes arrojar la poción hasta a 2 aliados simultáneamente gastando un único frasco.\n\nEvolución del Homúnculo: Tu Homúnculo alcanza su forma madura y obtiene las siguientes mejoras:\n\nGana resistencia al daño de ácido y de fuego.\n\nEl daño base de su Golpe Bioalquímico (y del Capricho Elemental de Vanilmirth) aumenta a 2d8 + tu bonificador de competencia.\n\nLa curación de Lif aumenta a 2d6 + tu modificador de Inteligencia, Amistr obtiene resistencia al daño contundente, perforante y cortante no mágico, y la velocidad de vuelo de Filir aumenta a 50 pies."
      }
    ],
    "conjuros_subclase": {
      "tipo_regla": "siempre_preparados_sin_ocupar_limite",
      "lista": [
        {
          "nivel_clase": 3,
          "hechizos": [
            {
              "hechizo_id": 60,
              "nombre": "Identificar",
              "nivel_hechizo": 1,
              "exclusivo_ro": false
            },
            {
              "hechizo_id": 49,
              "nombre": "Enmarañar",
              "nivel_hechizo": 1,
              "exclusivo_ro": false
            }
          ]
        },
        {
          "nivel_clase": 5,
          "hechizos": [
            {
              "hechizo_id": 115,
              "nombre": "Esfera Flamígera",
              "nivel_hechizo": 2,
              "exclusivo_ro": false
            },
            {
              "hechizo_id": 101,
              "nombre": "Brote de Espinas",
              "nivel_hechizo": 2,
              "exclusivo_ro": false
            }
          ]
        },
        {
          "nivel_clase": 9,
          "hechizos": [
            {
              "hechizo_id": 162,
              "nombre": "Crecimiento Vegetal",
              "nivel_hechizo": 3,
              "exclusivo_ro": false
            },
            {
              "hechizo_id": 185,
              "nombre": "Palabra Curativa en Masa",
              "nivel_hechizo": 3,
              "exclusivo_ro": false
            }
          ]
        },
        {
          "nivel_clase": 13,
          "hechizos": [
            {
              "hechizo_id": 410,
              "nombre": "Esfera Vitriólica",
              "nivel_hechizo": 4,
              "exclusivo_ro": false
            },
            {
              "hechizo_id": 214,
              "nombre": "Escudo de Fuego",
              "nivel_hechizo": 4,
              "exclusivo_ro": false
            }
          ]
        },
        {
          "nivel_clase": 17,
          "hechizos": [
            {
              "hechizo_id": 265,
              "nombre": "Nube Aniquiladora",
              "nivel_hechizo": 5,
              "exclusivo_ro": false
            },
            {
              "hechizo_id": 270,
              "nombre": "Restablecimiento Mayor",
              "nivel_hechizo": 5,
              "exclusivo_ro": false
            }
          ]
        }
      ]
    },
    "companero_homunculo": {
      "tamano": "Pequeño",
      "tipo": "Constructo / Monstruosidad bioalquímica",
      "velocidad": "30 pies",
      "ca": "12 + bonificador de competencia",
      "puntos_golpe": "2 + mod. Inteligencia + (5 × nivel de Artificiero)",
      "inmunidades": [
        "Daño de veneno",
        "Estado Envenenado"
      ],
      "ataque_base": "Golpe Bioalquímico (ataque cuerpo a cuerpo con mod. ataque de conjuro, 1d8 + BC contundente o cortante; mágico desde nv. 6; 2d8 + BC desde nv. 15)",
      "variantes": [
        {
          "id": 1,
          "nombre": "Amistr",
          "rol": "Guardián",
          "efecto": "+2 CA; reacción para imponer desventaja a un ataque contra un aliado a 5 pies. En nv. 15: resistencia a contundente, perforante y cortante no mágico."
        },
        {
          "id": 2,
          "nombre": "Lif",
          "rol": "Soporte",
          "efecto": "Con tu acción adicional, toca a un aliado a 5 pies y cura 1d6 + mod. INT PG (2d6 + INT en nv. 15), usos = BC por descanso largo."
        },
        {
          "id": 3,
          "nombre": "Filir",
          "rol": "Veloz",
          "efecto": "Velocidad de vuelo 40 pies (50 pies en nv. 15) y Vuelo Rasante (no provoca ataques de oportunidad al salir volando)."
        },
        {
          "id": 4,
          "nombre": "Vanilmirth",
          "rol": "Elemental",
          "efecto": "Capricho Elemental (distancia 30 pies, ataque de conjuro, 1d8 + BC de ácido, frío, fuego o relámpago; 2d8 + BC en nv. 15)."
        }
      ],
      "evolucion_nivel_15": "Resistencia al daño de ácido y de fuego; Golpe Bioalquímico y Capricho Elemental suben a 2d8 + BC; mejoras específicas por variante."
    }
  },
  {
    "id": 2,
    "nombre": "Senda de la Forja Incandescente",
    "clase_base": "Bárbaro",
    "clase_base_id": 2,
    "arquetipo_ro": "Whitesmith",
    "nivel_subclase": 3,
    "fuente": "Homebrew RO — Senda de la Forja Incandescente",
    "homebrew": true,
    "tematica": "Ragnarok Online",
    "descripcion": "Los bárbaros que siguen la Senda de la Forja Incandescente no canalizan su furia como un estallido salvaje, sino como una presión constante forjada entre yunques, fuego y metal quebrado. Cada golpe busca debilitar, deformar y colapsar tanto al enemigo como a su equipamiento hasta que sus defensas cedan por completo.\n\nNivel 3: Templado de Acero (Iron Tempering)\n\nHas aprendido a forjar y destruir el metal con la misma precisión:\n\nObtienes competencia con herramientas de herrero.\n\nGanas pericia con herramientas de herrero, duplicando tu bonificador de competencia en cualquier prueba de característica que realices con ellas.\n\nNivel 3: Subidón de Adrenalina (Adrenaline Rush)\n\nCuando entras en Furia, tu cuerpo entra en un estado de sobrecarga física. Mientras permanezcas en Furia, obtienes los siguientes beneficios:\n\nTu velocidad de movimiento aumenta en 10 pies.\n\nIgnoras el terreno difícil no mágico.\n\nTienes ventaja en las pruebas de Fuerza (Atletismo) realizadas para resistir ser empujado.\n\nNivel 3: Colapso de Equipo (Melt Down)\n\nHas desarrollado técnicas para quebrar el equipamiento enemigo en pleno combate. Cuando impactas a una criatura con un arma pesada cuerpo a cuerpo mientras estás en Furia, puedes aplicarle un Colapso de Equipo.\n\nPuedes usar este rasgo un número de veces igual a tu bonificador de competencia, y recuperas todos los usos al finalizar un descanso corto o largo. Solo puedes aplicarlo una vez por turno, una criatura solo puede verse afectada por un tipo de Colapso de Equipo a la vez y el efecto dura hasta el inicio de tu siguiente turno. Al activarlo, eliges uno de los siguientes efectos:\n\nColapso de Equipo – Arma: El daño de un ataque realizado con el arma afectada se reduce en 1d6. Esta reducción aumenta a 1d8 en el nivel 5, a 1d10 en el nivel 10 y a 1d12 en el nivel 14.\n\nColapso de Equipo – Armadura: El objetivo tiene desventaja en las tiradas de salvación de Destreza. A partir del nivel 10 también sufre desventaja en las tiradas de salvación de Fuerza, y a partir del nivel 14 también en las tiradas de salvación de Constitución.\n\nNivel 3: Maximizar Poder (Maximize Power)\n\nUna vez por turno, cuando golpeas con un arma pesada cuerpo a cuerpo a una criatura afectada por tu Colapso de Equipo (incluyendo el ataque con el que aplicas el efecto), el golpe inflige 1d4 de daño contundente adicional. Este daño aumenta a 1d6 en el nivel 6 y a 1d8 en el nivel 10.\n\nNivel 6: Refinamiento de Arma (Weapon Refine)\n\nAl finalizar un descanso largo, puedes refinar un arma no mágica usando tus herramientas de herrero. El arma se convierte en un arma mágica +1 (ganando +1 a sus tiradas de ataque y de daño). Este bonificador aumenta a +2 en el nivel 10 y a +3 en el nivel 14.\n\nEl beneficio dura hasta tu próximo descanso largo y no puede aplicarse a armas que ya sean mágicas. Solo puedes mantener un arma refinada a la vez.\n\nNivel 6: Sobrecarga (Over Thrust)\n\nTus técnicas dejan daños visibles y afectan incluso a criaturas sin equipo manufacturado. Los efectos de Colapso de Equipo mejoran de la siguiente manera:\n\nArma: El objetivo sufre un penalizador de -2 a su próxima tirada de ataque. Este efecto también aplica a armas naturales.\n\nArmadura: La Clase de Armadura (CA) del objetivo se reduce en -1. Esta reducción aumenta a -2 en el nivel 14. Este efecto también aplica a armaduras naturales.\n\nNivel 10: Templado de Piel (Skin Tempering)\n\nEl calor constante de la forja ha endurecido tu cuerpo y tu voluntad. Mientras estés en Furia, obtienes los siguientes beneficios:\n\nObtienes resistencia al daño de fuego (si ya posees resistencia al fuego, obtienes inmunidad).\n\nTienes ventaja en las pruebas de característica y tiradas de salvación para evitar o escapar de los estados Derribado (Prone), Agarrado (Grappled), Hechizado (Charmed) o Asustado (Frightened).\n\nNivel 14: Revolución Pesada (Cart Revolution)\n\nUna vez por turno, cuando impactas a una criatura con un arma pesada cuerpo a cuerpo, el ataque inflige 1d8 de daño contundente adicional. Si el arma con la que realizas el ataque es un arma mágica, este daño adicional aumenta a 1d12.\n\nNivel 14: Sobrecarga Definitiva (Maximum Over Thrust)\n\nA partir de este nivel, se elimina el límite de una vez por turno de Colapso de Equipo, permitiéndote aplicarlo en cada uno de los ataques que impactes durante tu turno.\n\nCuando aplicas el mismo tipo de Colapso de Equipo tres veces a la misma criatura durante un mismo combate, su equipo sufre una Sobrecarga Definitiva, cuyo efecto persiste hasta que el objetivo termine un descanso corto o largo. Una criatura solo puede sufrir una Sobrecarga Definitiva por combate:\n\nSobrecarga Definitiva – Arma: El objetivo tiene desventaja en sus tiradas de ataque y el daño realizado con el arma afectada se reduce en 2d12 en lugar de 1d12.\n\nSobrecarga Definitiva – Armadura: La CA del objetivo se reduce en -2, tus ataques con armas contra él ignoran la resistencia al daño contundente, perforante y cortante, y el objetivo sufre desventaja en sus tiradas de salvación de Fuerza, Destreza y Constitución mientras persista el efecto.",
    "rasgos_por_nivel": [
      {
        "nivel": 3,
        "nombre": "Templado de Acero (Iron Tempering)",
        "descripcion": "Has aprendido a forjar y destruir el metal con la misma precisión:\n\nObtienes competencia con herramientas de herrero.\n\nGanas pericia con herramientas de herrero, duplicando tu bonificador de competencia en cualquier prueba de característica que realices con ellas."
      },
      {
        "nivel": 3,
        "nombre": "Subidón de Adrenalina (Adrenaline Rush)",
        "descripcion": "Cuando entras en Furia, tu cuerpo entra en un estado de sobrecarga física. Mientras permanezcas en Furia, obtienes los siguientes beneficios:\n\nTu velocidad de movimiento aumenta en 10 pies.\n\nIgnoras el terreno difícil no mágico.\n\nTienes ventaja en las pruebas de Fuerza (Atletismo) realizadas para resistir ser empujado."
      },
      {
        "nivel": 3,
        "nombre": "Colapso de Equipo (Melt Down)",
        "descripcion": "Has desarrollado técnicas para quebrar el equipamiento enemigo en pleno combate. Cuando impactas a una criatura con un arma pesada cuerpo a cuerpo mientras estás en Furia, puedes aplicarle un Colapso de Equipo.\n\nPuedes usar este rasgo un número de veces igual a tu bonificador de competencia, y recuperas todos los usos al finalizar un descanso corto o largo. Solo puedes aplicarlo una vez por turno, una criatura solo puede verse afectada por un tipo de Colapso de Equipo a la vez y el efecto dura hasta el inicio de tu siguiente turno. Al activarlo, eliges uno de los siguientes efectos:\n\nColapso de Equipo – Arma: El daño de un ataque realizado con el arma afectada se reduce en 1d6. Esta reducción aumenta a 1d8 en el nivel 5, a 1d10 en el nivel 10 y a 1d12 en el nivel 14.\n\nColapso de Equipo – Armadura: El objetivo tiene desventaja en las tiradas de salvación de Destreza. A partir del nivel 10 también sufre desventaja en las tiradas de salvación de Fuerza, y a partir del nivel 14 también en las tiradas de salvación de Constitución."
      },
      {
        "nivel": 3,
        "nombre": "Maximizar Poder (Maximize Power)",
        "descripcion": "Una vez por turno, cuando golpeas con un arma pesada cuerpo a cuerpo a una criatura afectada por tu Colapso de Equipo (incluyendo el ataque con el que aplicas el efecto), el golpe inflige 1d4 de daño contundente adicional. Este daño aumenta a 1d6 en el nivel 6 y a 1d8 en el nivel 10."
      },
      {
        "nivel": 6,
        "nombre": "Refinamiento de Arma (Weapon Refine)",
        "descripcion": "Al finalizar un descanso largo, puedes refinar un arma no mágica usando tus herramientas de herrero. El arma se convierte en un arma mágica +1 (ganando +1 a sus tiradas de ataque y de daño). Este bonificador aumenta a +2 en el nivel 10 y a +3 en el nivel 14.\n\nEl beneficio dura hasta tu próximo descanso largo y no puede aplicarse a armas que ya sean mágicas. Solo puedes mantener un arma refinada a la vez."
      },
      {
        "nivel": 6,
        "nombre": "Sobrecarga (Over Thrust)",
        "descripcion": "Tus técnicas dejan daños visibles y afectan incluso a criaturas sin equipo manufacturado. Los efectos de Colapso de Equipo mejoran de la siguiente manera:\n\nArma: El objetivo sufre un penalizador de -2 a su próxima tirada de ataque. Este efecto también aplica a armas naturales.\n\nArmadura: La Clase de Armadura (CA) del objetivo se reduce en -1. Esta reducción aumenta a -2 en el nivel 14. Este efecto también aplica a armaduras naturales."
      },
      {
        "nivel": 10,
        "nombre": "Templado de Piel (Skin Tempering)",
        "descripcion": "El calor constante de la forja ha endurecido tu cuerpo y tu voluntad. Mientras estés en Furia, obtienes los siguientes beneficios:\n\nObtienes resistencia al daño de fuego (si ya posees resistencia al fuego, obtienes inmunidad).\n\nTienes ventaja en las pruebas de característica y tiradas de salvación para evitar o escapar de los estados Derribado (Prone), Agarrado (Grappled), Hechizado (Charmed) o Asustado (Frightened)."
      },
      {
        "nivel": 14,
        "nombre": "Revolución Pesada (Cart Revolution)",
        "descripcion": "Una vez por turno, cuando impactas a una criatura con un arma pesada cuerpo a cuerpo, el ataque inflige 1d8 de daño contundente adicional. Si el arma con la que realizas el ataque es un arma mágica, este daño adicional aumenta a 1d12."
      },
      {
        "nivel": 14,
        "nombre": "Sobrecarga Definitiva (Maximum Over Thrust)",
        "descripcion": "A partir de este nivel, se elimina el límite de una vez por turno de Colapso de Equipo, permitiéndote aplicarlo en cada uno de los ataques que impactes durante tu turno.\n\nCuando aplicas el mismo tipo de Colapso de Equipo tres veces a la misma criatura durante un mismo combate, su equipo sufre una Sobrecarga Definitiva, cuyo efecto persiste hasta que el objetivo termine un descanso corto o largo. Una criatura solo puede sufrir una Sobrecarga Definitiva por combate:\n\nSobrecarga Definitiva – Arma: El objetivo tiene desventaja en sus tiradas de ataque y el daño realizado con el arma afectada se reduce en 2d12 en lugar de 1d12.\n\nSobrecarga Definitiva – Armadura: La CA del objetivo se reduce en -2, tus ataques con armas contra él ignoran la resistencia al daño contundente, perforante y cortante, y el objetivo sufre desventaja en sus tiradas de salvación de Fuerza, Destreza y Constitución mientras persista el efecto."
      }
    ],
    "conjuros_subclase": null
  },
  {
    "id": 3,
    "nombre": "Colegio de la Danza",
    "clase_base": "Bardo",
    "clase_base_id": 3,
    "arquetipo_ro": "Gypsy",
    "nivel_subclase": 3,
    "fuente": "Homebrew RO — Colegio de la Danza",
    "homebrew": true,
    "tematica": "Ragnarok Online",
    "descripcion": "Los bardos del Colegio de la Danza no necesitan partituras ni palabras para dominar una batalla: su propio cuerpo es el instrumento. Con movimientos fluidos capaces de inspirar a sus aliados incluso en medio del silencio absoluto, emplean el látigo como una extensión de su coreografía para marcar el ritmo, interceptar a los agresores y deslizarse fuera de cualquier cerco enemigo.\n\nNivel 3: Lección de Baile (Dancing Lesson)\n\nAl unirte a este colegio en el nivel 3, tu disciplina corporal redefine tu manera de inspirar y combatir:\n\nInspiración Danzante: Puedes otorgar tu Inspiración Bárdica mediante tu danza a cualquier criatura que pueda verte u oírte a 60 pies o menos (funcionando incluso en áreas de silencio mágico o sin emitir sonido).\n\nDominio del Látigo: Ganas competencia con látigos y puedes utilizar cualquier látigo como foco de lanzamiento para tus conjuros de bardo. Cuando atacas con un látigo (alcance inicial de 10 pies), utilizas tu modificador de Destreza para las tiradas de ataque y de daño, y el daño de cada impacto es igual a 1d4 + tu dado de Inspiración Bárdica + tu modificador de Destreza (daño cortante mágico).\n\nPaso Escurridizo: Puedes realizar la acción de Destrabarse (Disengage) como acción adicional en tu turno. Además, tienes ventaja en las pruebas de característica realizadas para escapar del estado Agarrado (Grappled).\n\nNivel 3: Flecha Lanzada (Slinging Arrow)\n\nAprendes a aprovechar el chasquido del látigo como una honda sónica:\n\nCuando atacas con tu látigo, puedes realizar el ataque cuerpo a cuerpo dentro de su alcance o chasquearlo para disparar una flecha de energía mágica como ataque a distancia (alcance 30/60 pies, daño perforante mágico, utilizando tu modificador de Destreza y el mismo daño de tu látigo).\n\nUna vez por turno, cuando impactas a una criatura con tu látigo (cuerpo a cuerpo o mediante disparo de honda), puedes gastar un uso de tu Inspiración Bárdica para desatar un impacto adicional contra el mismo objetivo:\n\nEl impacto adicional acierta automáticamente sin necesidad de una nueva tirada de ataque e inflige únicamente tu dado de Inspiración Bárdica de daño del mismo tipo que el ataque original (no añade tu modificador de Destreza ni bonificadores de daño de dotes como Tirador de Primera).\n\nSi la criatura es de tamaño Mediano o menor (Grande o menor a partir del nivel 14), el latigazo descompone su paso y reduce su velocidad de movimiento en 10 pies hasta el inicio de tu siguiente turno.\n\nNivel 6: Otra Vez (Encore)\n\nPuedes atacar dos veces, en lugar de una, siempre que realices la acción de Atacar en tu turno.\n\nNivel 6: No Me Olvides (Please Don't Forget Me)\n\nTu control sobre el látigo y el espacio de combate se amplía:\n\nEl alcance cuerpo a cuerpo de tus ataques con látigo aumenta en 5 pies (alcanzando 15 pies).\n\nCuando una criatura hostil de tamaño Grande o menor que puedas ver se mueve dentro del alcance cuerpo a cuerpo de tu látigo (15 pies) o declara un ataque contra una criatura aliada situada dentro de ese alcance (antes de resolver la tirada de ataque), puedes usar tu reacción para realizar un ataque cuerpo a cuerpo con tu látigo contra ella. Este ataque no puede activar Flecha Lanzada.\n\nSi impactas, el objetivo debe superar una tirada de salvación de Fuerza contra tu CD de salvación de conjuros o eliges uno de los siguientes efectos: jalarlo hasta 10 pies en línea recta hacia ti (si el ataque enemigo era cuerpo a cuerpo y el tirón saca al aliado de su alcance, el ataque falla automáticamente) o hacerlo caer Derribado (Prone).\n\nNivel 14: Volcán de Flechas (Arrow Vulcan)\n\nAlcanzas la cúspide de la danza marcial, fusionando ofensiva y apoyo grupal en un mismo movimiento:\n\nUna vez por turno, puedes activar Flecha Lanzada sin gastar usos de Inspiración Bárdica.\n\nSe elimina el límite de una vez por turno de Flecha Lanzada, permitiéndote activarla en cada ataque que realices con tu látigo durante tu turno.\n\nPuedes realizar un ataque con tu látigo como acción adicional en tu turno, y dicho ataque también puede activar Flecha Lanzada.\n\nServicio para Ti (Service for You): Durante cualquier turno en el que actives Flecha Lanzada, el ritmo de tu baile impulsa a quienes combaten cerca de ti: cada criatura aliada que elijas a 15 pies o menos de ti obtiene +10 pies de velocidad y ventaja en las tiradas de salvación de Destreza hasta el inicio de tu siguiente turno.\n\nRegla Especial Compartida: Tambor en el Campo de Batalla (Ensemble)\n\n(Disponible cuando un bardo del Colegio del Arlequín y un bardo del Colegio de la Danza de nivel 6 o superior combaten en el mismo grupo)\n\nCuando ambos bardos se encuentran a 30 pies o menos uno del otro y pueden verse u oírse, pueden sincronizar música y danza en un Dueto para encender el ánimo de toda la compañía:\n\nActivación: Uno de los bardos utiliza su acción adicional y gasta 1 uso de Inspiración Bárdica, mientras que el otro utiliza su reacción y gasta 1 uso de Inspiración Bárdica.\n\nEfecto: Hasta 6 criaturas aliadas a elección de los bardos (pudiendo incluirse mutuamente, de modo que cada bardo inspira al otro) que se encuentren a 30 pies o menos de cualquiera de los dos y puedan ver u oír al menos a uno de ellos reciben inmediatamente un dado de Inspiración Bárdica (utilizando el dado de mayor tamaño entre ambos bardos). Se aplican las reglas habituales de Inspiración Bárdica (dura 10 minutos y una criatura solo puede tener un dado a la vez).\n\nFrecuencia: Una pareja de bardos puede ejecutar este Dueto una vez por descanso corto o largo.",
    "rasgos_por_nivel": [
      {
        "nivel": 3,
        "nombre": "Lección de Baile (Dancing Lesson)",
        "descripcion": "Al unirte a este colegio en el nivel 3, tu disciplina corporal redefine tu manera de inspirar y combatir:\n\nInspiración Danzante: Puedes otorgar tu Inspiración Bárdica mediante tu danza a cualquier criatura que pueda verte u oírte a 60 pies o menos (funcionando incluso en áreas de silencio mágico o sin emitir sonido).\n\nDominio del Látigo: Ganas competencia con látigos y puedes utilizar cualquier látigo como foco de lanzamiento para tus conjuros de bardo. Cuando atacas con un látigo (alcance inicial de 10 pies), utilizas tu modificador de Destreza para las tiradas de ataque y de daño, y el daño de cada impacto es igual a 1d4 + tu dado de Inspiración Bárdica + tu modificador de Destreza (daño cortante mágico).\n\nPaso Escurridizo: Puedes realizar la acción de Destrabarse (Disengage) como acción adicional en tu turno. Además, tienes ventaja en las pruebas de característica realizadas para escapar del estado Agarrado (Grappled)."
      },
      {
        "nivel": 3,
        "nombre": "Flecha Lanzada (Slinging Arrow)",
        "descripcion": "Aprendes a aprovechar el chasquido del látigo como una honda sónica:\n\nCuando atacas con tu látigo, puedes realizar el ataque cuerpo a cuerpo dentro de su alcance o chasquearlo para disparar una flecha de energía mágica como ataque a distancia (alcance 30/60 pies, daño perforante mágico, utilizando tu modificador de Destreza y el mismo daño de tu látigo).\n\nUna vez por turno, cuando impactas a una criatura con tu látigo (cuerpo a cuerpo o mediante disparo de honda), puedes gastar un uso de tu Inspiración Bárdica para desatar un impacto adicional contra el mismo objetivo:\n\nEl impacto adicional acierta automáticamente sin necesidad de una nueva tirada de ataque e inflige únicamente tu dado de Inspiración Bárdica de daño del mismo tipo que el ataque original (no añade tu modificador de Destreza ni bonificadores de daño de dotes como Tirador de Primera).\n\nSi la criatura es de tamaño Mediano o menor (Grande o menor a partir del nivel 14), el latigazo descompone su paso y reduce su velocidad de movimiento en 10 pies hasta el inicio de tu siguiente turno."
      },
      {
        "nivel": 6,
        "nombre": "Otra Vez (Encore)",
        "descripcion": "Puedes atacar dos veces, en lugar de una, siempre que realices la acción de Atacar en tu turno."
      },
      {
        "nivel": 6,
        "nombre": "No Me Olvides (Please Don't Forget Me)",
        "descripcion": "Tu control sobre el látigo y el espacio de combate se amplía:\n\nEl alcance cuerpo a cuerpo de tus ataques con látigo aumenta en 5 pies (alcanzando 15 pies).\n\nCuando una criatura hostil de tamaño Grande o menor que puedas ver se mueve dentro del alcance cuerpo a cuerpo de tu látigo (15 pies) o declara un ataque contra una criatura aliada situada dentro de ese alcance (antes de resolver la tirada de ataque), puedes usar tu reacción para realizar un ataque cuerpo a cuerpo con tu látigo contra ella. Este ataque no puede activar Flecha Lanzada.\n\nSi impactas, el objetivo debe superar una tirada de salvación de Fuerza contra tu CD de salvación de conjuros o eliges uno de los siguientes efectos: jalarlo hasta 10 pies en línea recta hacia ti (si el ataque enemigo era cuerpo a cuerpo y el tirón saca al aliado de su alcance, el ataque falla automáticamente) o hacerlo caer Derribado (Prone)."
      },
      {
        "nivel": 14,
        "nombre": "Volcán de Flechas (Arrow Vulcan)",
        "descripcion": "Alcanzas la cúspide de la danza marcial, fusionando ofensiva y apoyo grupal en un mismo movimiento:\n\nUna vez por turno, puedes activar Flecha Lanzada sin gastar usos de Inspiración Bárdica.\n\nSe elimina el límite de una vez por turno de Flecha Lanzada, permitiéndote activarla en cada ataque que realices con tu látigo durante tu turno.\n\nPuedes realizar un ataque con tu látigo como acción adicional en tu turno, y dicho ataque también puede activar Flecha Lanzada.\n\nServicio para Ti (Service for You): Durante cualquier turno en el que actives Flecha Lanzada, el ritmo de tu baile impulsa a quienes combaten cerca de ti: cada criatura aliada que elijas a 15 pies o menos de ti obtiene +10 pies de velocidad y ventaja en las tiradas de salvación de Destreza hasta el inicio de tu siguiente turno."
      }
    ],
    "conjuros_subclase": null,
    "regla_compartida": {
      "nombre": "Tambor en el Campo de Batalla (Ensemble)",
      "requisito": "Un bardo del Colegio del Arlequín y un bardo del Colegio de la Danza de nivel 6 o superior a 30 pies o menos uno del otro que puedan verse u oírse.",
      "activacion": "Uno usa acción adicional + 1 Inspiración Bárdica; el otro usa reacción + 1 Inspiración Bárdica.",
      "efecto": "Hasta 6 criaturas aliadas a elección (pudiendo incluirse mutuamente) a 30 pies o menos de cualquiera de los dos reciben un dado de Inspiración Bárdica (usando el dado de mayor tamaño entre ambos bardos, dura 10 minutos).",
      "frecuencia": "Una vez por descanso corto o largo por pareja de bardos."
    }
  },
  {
    "id": 4,
    "nombre": "Colegio del Arlequín",
    "clase_base": "Bardo",
    "clase_base_id": 3,
    "arquetipo_ro": "Clown",
    "nivel_subclase": 3,
    "fuente": "Homebrew RO — Colegio del Arlequín",
    "homebrew": true,
    "tematica": "Ragnarok Online",
    "descripcion": "Los bardos del Colegio del Arlequín convierten el combate en un escenario de sátira mortal. Vestidos con elegancia teatral y armados con una lengua afilada, estos duelistas modifican sus instrumentos musicales para fusionarlos con armas a distancia, burlándose de la torpeza rival mientras descargan lluvias de proyectiles sónicos desde la retaguardia.\n\nNivel 3: Voz Punzante (Pang Voice)\n\nTu formación escénica agudiza tanto tu agilidad como tu sarcasmo en combate:\n\nObtienes competencia en Acrobacias o Engaño (a tu elección; si ya posees ambas, eliges otra habilidad de la lista de Bardo) y competencia con herramientas de disfraz (si ya la posees, eliges otra herramienta de artesano).\n\nBroma Gélida (Frost Joke): Aprendes el truco Burla Dañina (Vicious Mockery) si no lo conocías (no cuenta contra tu límite de trucos conocidos). Cuando una criatura falla su tirada de salvación contra tu Burla Dañina, el comentario helado la descoloca y reduce su velocidad de movimiento en 10 pies hasta el inicio de tu siguiente turno.\n\nNivel 3: Lección Musical (Musical Lesson)\n\nAl unirte a este colegio en el nivel 3, aprendes a fusionar tu instrumento con un arma a distancia mediante un ritual de 1 hora:\n\nInstrumento-Arma: Modificas un instrumento musical (como un violín, laúd o guitarra) para combinarlo mecánicamente con un arco o ballesta. El objeto cuenta simultáneamente como un instrumento musical, un arma a distancia (conservando el alcance del arco o ballesta utilizados e ignorando la propiedad recarga) y un foco de lanzamiento para tus conjuros de bardo.\n\nProyectiles Sónicos: No necesitas munición física. Al pulsar las cuerdas de manera ofensiva, el instrumento genera flechas de energía mágica translúcida que infligen daño perforante mágico.\n\nAtaque y Daño: Utilizas tu bonificador de ataque de conjuro para las tiradas de ataque con el Instrumento-Arma. El daño de cada impacto es igual a tu dado de Inspiración Bárdica + tu modificador de Carisma.\n\nNivel 3: Impacto Musical (Musical Strike)\n\nUna vez por turno, cuando impactas a una criatura con un ataque a distancia usando tu Instrumento-Arma, puedes gastar un uso de tu Inspiración Bárdica para potenciar el disparo:\n\nTu Instrumento-Arma dispara una flecha adicional contra el mismo objetivo (dos flechas adicionales a partir del nivel 14).\n\nLas flechas adicionales impactan automáticamente sin necesidad de realizar nuevas tiradas de ataque e infligen únicamente tu dado de Inspiración Bárdica de daño perforante (no añaden tu modificador de Carisma ni bonificadores de daño de dotes como Tirador de Primera).\n\nSi la criatura es de tamaño Mediano o menor (Grande o menor a partir del nivel 14), la descarga sónica la empuja 5 pies lejos de ti.\n\nNivel 6: Otra Vez (Encore)\n\nPuedes atacar dos veces, en lugar de una, siempre que realices la acción de Atacar en tu turno.\n\nNivel 6: Adaptarse a las Circunstancias (Adaptation to Circumstances)\n\nCuando un enemigo que puedas ver y se encuentre dentro del alcance de tu arma falla una tirada de ataque contra una criatura aliada, puedes usar tu reacción para castigar su torpeza con un ataque a distancia usando tu Instrumento-Arma. Este ataque no puede activar Impacto Musical.\n\nNivel 14: Volcán de Flechas (Arrow Vulcan)\n\nTu dominio musical potencia al máximo tu cadencia de fuego. Obtienes los siguientes beneficios:\n\nUna vez por turno, puedes activar Impacto Musical sin gastar usos de Inspiración Bárdica.\n\nSe elimina el límite de una vez por turno de Impacto Musical, permitiéndote activarlo en cada ataque que realices con tu Instrumento-Arma durante tu turno.\n\nPuedes realizar un ataque con tu Instrumento-Arma como acción adicional en tu turno, y dicho ataque también puede activar Impacto Musical.\n\nRegla Especial Compartida: Tambor en el Campo de Batalla (Ensemble)\n\n(Disponible cuando un bardo del Colegio del Arlequín y un bardo del Colegio de la Danza de nivel 6 o superior combaten en el mismo grupo)\n\nCuando ambos bardos se encuentran a 30 pies o menos uno del otro y pueden verse u oírse, pueden sincronizar música y danza en un Dueto para encender el ánimo de toda la compañía:\n\nActivación: Uno de los bardos utiliza su acción adicional y gasta 1 uso de Inspiración Bárdica, mientras que el otro utiliza su reacción y gasta 1 uso de Inspiración Bárdica.\n\nEfecto: Hasta 6 criaturas aliadas a elección de los bardos (pudiendo incluirse mutuamente, de modo que cada bardo inspira al otro) que se encuentren a 30 pies o menos de cualquiera de los dos y puedan ver u oír al menos a uno de ellos reciben inmediatamente un dado de Inspiración Bárdica (utilizando el dado de mayor tamaño entre ambos bardos). Se aplican las reglas habituales de Inspiración Bárdica (dura 10 minutos y una criatura solo puede tener un dado a la vez).\n\nFrecuencia: Una pareja de bardos puede ejecutar este Dueto una vez por descanso corto o largo.",
    "rasgos_por_nivel": [
      {
        "nivel": 3,
        "nombre": "Voz Punzante (Pang Voice)",
        "descripcion": "Tu formación escénica agudiza tanto tu agilidad como tu sarcasmo en combate:\n\nObtienes competencia en Acrobacias o Engaño (a tu elección; si ya posees ambas, eliges otra habilidad de la lista de Bardo) y competencia con herramientas de disfraz (si ya la posees, eliges otra herramienta de artesano).\n\nBroma Gélida (Frost Joke): Aprendes el truco Burla Dañina (Vicious Mockery) si no lo conocías (no cuenta contra tu límite de trucos conocidos). Cuando una criatura falla su tirada de salvación contra tu Burla Dañina, el comentario helado la descoloca y reduce su velocidad de movimiento en 10 pies hasta el inicio de tu siguiente turno."
      },
      {
        "nivel": 3,
        "nombre": "Lección Musical (Musical Lesson)",
        "descripcion": "Al unirte a este colegio en el nivel 3, aprendes a fusionar tu instrumento con un arma a distancia mediante un ritual de 1 hora:\n\nInstrumento-Arma: Modificas un instrumento musical (como un violín, laúd o guitarra) para combinarlo mecánicamente con un arco o ballesta. El objeto cuenta simultáneamente como un instrumento musical, un arma a distancia (conservando el alcance del arco o ballesta utilizados e ignorando la propiedad recarga) y un foco de lanzamiento para tus conjuros de bardo.\n\nProyectiles Sónicos: No necesitas munición física. Al pulsar las cuerdas de manera ofensiva, el instrumento genera flechas de energía mágica translúcida que infligen daño perforante mágico.\n\nAtaque y Daño: Utilizas tu bonificador de ataque de conjuro para las tiradas de ataque con el Instrumento-Arma. El daño de cada impacto es igual a tu dado de Inspiración Bárdica + tu modificador de Carisma."
      },
      {
        "nivel": 3,
        "nombre": "Impacto Musical (Musical Strike)",
        "descripcion": "Una vez por turno, cuando impactas a una criatura con un ataque a distancia usando tu Instrumento-Arma, puedes gastar un uso de tu Inspiración Bárdica para potenciar el disparo:\n\nTu Instrumento-Arma dispara una flecha adicional contra el mismo objetivo (dos flechas adicionales a partir del nivel 14).\n\nLas flechas adicionales impactan automáticamente sin necesidad de realizar nuevas tiradas de ataque e infligen únicamente tu dado de Inspiración Bárdica de daño perforante (no añaden tu modificador de Carisma ni bonificadores de daño de dotes como Tirador de Primera).\n\nSi la criatura es de tamaño Mediano o menor (Grande o menor a partir del nivel 14), la descarga sónica la empuja 5 pies lejos de ti."
      },
      {
        "nivel": 6,
        "nombre": "Otra Vez (Encore)",
        "descripcion": "Puedes atacar dos veces, en lugar de una, siempre que realices la acción de Atacar en tu turno."
      },
      {
        "nivel": 6,
        "nombre": "Adaptarse a las Circunstancias (Adaptation to Circumstances)",
        "descripcion": "Cuando un enemigo que puedas ver y se encuentre dentro del alcance de tu arma falla una tirada de ataque contra una criatura aliada, puedes usar tu reacción para castigar su torpeza con un ataque a distancia usando tu Instrumento-Arma. Este ataque no puede activar Impacto Musical."
      },
      {
        "nivel": 14,
        "nombre": "Volcán de Flechas (Arrow Vulcan)",
        "descripcion": "Tu dominio musical potencia al máximo tu cadencia de fuego. Obtienes los siguientes beneficios:\n\nUna vez por turno, puedes activar Impacto Musical sin gastar usos de Inspiración Bárdica.\n\nSe elimina el límite de una vez por turno de Impacto Musical, permitiéndote activarlo en cada ataque que realices con tu Instrumento-Arma durante tu turno.\n\nPuedes realizar un ataque con tu Instrumento-Arma como acción adicional en tu turno, y dicho ataque también puede activar Impacto Musical."
      }
    ],
    "conjuros_subclase": {
      "tipo_regla": "truco_adicional_gratuito",
      "lista": [
        {
          "nivel_clase": 3,
          "hechizos": [
            {
              "hechizo_id": 3,
              "nombre": "Burla Dañina",
              "nivel_hechizo": 0,
              "exclusivo_ro": false
            }
          ],
          "nota": "No cuenta contra tu límite de trucos conocidos; al fallar salvación reduce velocidad en 10 pies."
        }
      ]
    },
    "regla_compartida": {
      "nombre": "Tambor en el Campo de Batalla (Ensemble)",
      "requisito": "Un bardo del Colegio del Arlequín y un bardo del Colegio de la Danza de nivel 6 o superior a 30 pies o menos uno del otro que puedan verse u oírse.",
      "activacion": "Uno usa acción adicional + 1 Inspiración Bárdica; el otro usa reacción + 1 Inspiración Bárdica.",
      "efecto": "Hasta 6 criaturas aliadas a elección (pudiendo incluirse mutuamente) a 30 pies o menos de cualquiera de los dos reciben un dado de Inspiración Bárdica (usando el dado de mayor tamaño entre ambos bardos, dura 10 minutos).",
      "frecuencia": "Una vez por descanso corto o largo por pareja de bardos."
    }
  },
  {
    "id": 5,
    "nombre": "Los Espíritus Ancestrales (Vínculo de Alma)",
    "clase_base": "Brujo",
    "clase_base_id": 4,
    "arquetipo_ro": "Soul Linker",
    "nivel_subclase": 1,
    "fuente": "Homebrew RO — Los Espíritus Ancestrales (Vínculo de Alma)",
    "homebrew": true,
    "tematica": "Ragnarok Online",
    "descripcion": "Los Vinculadores de Almas establecen un pacto con los ecos de héroes y maestros caídos. En combate alternan entre canalizar espíritus protectores sobre sus compañeros, encadenar descargas elementales mediante el combo Esma y lanzar maldiciones de doble filo capaces de trastocar las reglas físicas de un enemigo.\n\nPacto de los Ancestros (Conjuros Obligatorios)\n\nTodos los conjuros exclusivos de la tabla pasan a formar parte de tu lista de Brujo:\n\nTrucos (Obligatorio): En el nivel 1 aprendes Estin y Estun, los cuales ocupan tus 2 trucos iniciales de Brujo.\n\nConjuros de Nivel (Elección Obligatoria): Al alcanzar cada nivel indicado, eliges uno de los conjuros de esa fila; ocupa uno de tus Conjuros Conocidos y no puedes reemplazarlo al subir de nivel. (El otro puede aprenderse normalmente más adelante).\n\nNivel de Brujo | Conjuros del Pacto | Requisito\n1.º (Trucos) | Estin (exclusivo) y Estun (exclusivo) | Ambos obligatorios (ocupan trucos iniciales)\n1.º (Nv. 1) | Maleficio (Hex) o Protección contra el Bien y el Mal | Elegir 1 obligatorio (ocupa conocido)\n3.º (Nv. 2) | Eswoo (exclusivo) o Inmovilizar Persona | Elegir 1 obligatorio (ocupa conocido)\n5.º (Nv. 3) | Eske (exclusivo) o Contramagia | Elegir 1 obligatorio (ocupa conocido)\n7.º (Nv. 4) | Eska (exclusivo) o Destierro | Elegir 1 obligatorio (ocupa conocido)\n9.º (Nv. 5) | Comunión o Inmovilizar Monstruo | Elegir 1 obligatorio (ocupa conocido)\n\nNivel 1: Vínculo de Alma (Soul Link)\n\nComo acción adicional, canalizas un espíritu ancestral sobre una criatura aliada voluntaria (no puedes elegirte a ti mismo) a 30 pies o menos durante 1 minuto (sin Concentración; solo puedes mantener un vínculo activo a la vez). Elige uno de tres espíritus:\n\nEspíritu Marcial: Las armas del aliado cuentan como mágicas y, una vez por turno al impactar con un ataque de arma, inflige 1d4 de daño de fuerza adicional (1d6 en nivel 6 y 1d8 en nivel 14).\n\nEspíritu Arcano: Los conjuros del aliado ignoran la cobertura media y, una vez por turno al lanzar un conjuro que inflija daño o cure, añade 1d4 a una de esas tiradas (1d6 en nivel 6 y 1d8 en nivel 14).\n\nEspíritu Protector: El aliado obtiene +1 a su CA y, una vez por turno cuando realiza una tirada de salvación, puede añadir 1d4 al resultado.\n\nPuedes usar este rasgo un número de veces igual a tu bonificador de competencia, recuperando todos los usos tras un descanso largo.\n\nNivel 1: Combo Espiritual — Esma\n\nSiempre que utilices tu acción para lanzar Estin o Estun contra una criatura (impacte o falle), abres un conducto espiritual hacia ella. Como acción adicional en ese mismo turno, puedes descargar Esma sobre ese mismo objetivo (siempre que siga a 60 pies o menos):\n\nEliges el tipo de daño al lanzarla: ácido, frío, fuego, fuerza, necrótico, radiante o relámpago.\n\nRealizas un ataque de conjuro a distancia contra el objetivo; si impactas, inflige 1d8 + tu modificador de Carisma de daño del tipo elegido (2d8 en nivel 5, 3d8 en nivel 11 y 4d8 en nivel 17).\n\nNivel 6: Sellos Ka — Kaupe y Kaahi\n\nObtienes una reserva de Sellos Ka igual a tu bonificador de competencia, que recuperas tras un descanso largo (a partir del nivel 10, recuperas 1 Sello al finalizar un descanso corto). Puedes gastarlos en dos técnicas (sobre ti o cualquier aliado a 30 pies o menos):\n\nKaupe: Cuando tú o un aliado sois impactados por una tirada de ataque (de arma o de conjuro), usas tu reacción y gastas 1 Sello Ka para evadir por completo ese ataque, evitando todo el daño y sus efectos adicionales.\n\nKaahi: Como acción adicional, gastas 1 Sello Ka para colocar un sello de autosanación durante 1 minuto (sin Concentración; máximo 1 activo). Las siguientes 3 veces que el objetivo sufra daño de una criatura hostil (siempre que no caiga a 0 PG con ese golpe), recupera automáticamente 1d8 + tu modificador de Carisma puntos de golpe. Al dispararse por tercera vez, el sello se consume.\n\nNivel 10: Sello de Reflejo — Kaite\n\nCuando tú o un aliado a 30 pies o menos (o 60 pies si lleva tu Vínculo de Alma) sois elegidos como único objetivo de un conjuro hostil de nivel 1 o superior que no sea de área, puedes usar tu reacción y gastar 1 Sello Ka para reflejarlo:\n\nSi el conjuro es de nivel 3 o inferior (nivel 4 o inferior en nivel 14), anulas su efecto sobre el objetivo y lo devuelves al lanzador (usando la tirada de ataque o CD original del lanzador contra sí mismo). Si es de nivel superior, realizas una prueba de Carisma (CD = 10 + nivel del conjuro) para reflejarlo.\n\nContrapartida de Kaite: Hasta el inicio de tu siguiente turno, los conjuros de curación no surten efecto sobre la criatura protegida por Kaite.\n\nNivel 14: Kaizel y Kaina\n\nKaizel: Como acción, grabas un ancla espiritual sobre ti o un aliado voluntario a 30 pies o menos durante 8 horas (máximo 1 activa; 1 uso por descanso largo). Si la criatura protegida cae a 0 puntos de golpe sin morir instantáneamente, el sello detona: queda a 1 PG, recupera inmediatamente 4d8 + tu modificador de Carisma puntos de golpe, puede levantarse sin gastar movimiento y obtiene un efecto gratuito de Kaupe que anulará el próximo ataque que la impacte antes del final de su siguiente turno.\n\nKaina: Tu Esma ignora la resistencia al tipo de daño elegido y añade +1d8 adicional a su daño (4d8 en nivel 14 y 5d8 en nivel 17). Además, tu Kaahi ahora se activa hasta 4 veces y cura 2d8 + tu modificador de Carisma por impacto.",
    "rasgos_por_nivel": [
      {
        "nivel": 1,
        "nombre": "Vínculo de Alma (Soul Link)",
        "descripcion": "Como acción adicional, canalizas un espíritu ancestral sobre una criatura aliada voluntaria (no puedes elegirte a ti mismo) a 30 pies o menos durante 1 minuto (sin Concentración; solo puedes mantener un vínculo activo a la vez). Elige uno de tres espíritus:\n\nEspíritu Marcial: Las armas del aliado cuentan como mágicas y, una vez por turno al impactar con un ataque de arma, inflige 1d4 de daño de fuerza adicional (1d6 en nivel 6 y 1d8 en nivel 14).\n\nEspíritu Arcano: Los conjuros del aliado ignoran la cobertura media y, una vez por turno al lanzar un conjuro que inflija daño o cure, añade 1d4 a una de esas tiradas (1d6 en nivel 6 y 1d8 en nivel 14).\n\nEspíritu Protector: El aliado obtiene +1 a su CA y, una vez por turno cuando realiza una tirada de salvación, puede añadir 1d4 al resultado.\n\nPuedes usar este rasgo un número de veces igual a tu bonificador de competencia, recuperando todos los usos tras un descanso largo."
      },
      {
        "nivel": 1,
        "nombre": "Combo Espiritual — Esma",
        "descripcion": "Siempre que utilices tu acción para lanzar Estin o Estun contra una criatura (impacte o falle), abres un conducto espiritual hacia ella. Como acción adicional en ese mismo turno, puedes descargar Esma sobre ese mismo objetivo (siempre que siga a 60 pies o menos):\n\nEliges el tipo de daño al lanzarla: ácido, frío, fuego, fuerza, necrótico, radiante o relámpago.\n\nRealizas un ataque de conjuro a distancia contra el objetivo; si impactas, inflige 1d8 + tu modificador de Carisma de daño del tipo elegido (2d8 en nivel 5, 3d8 en nivel 11 y 4d8 en nivel 17)."
      },
      {
        "nivel": 6,
        "nombre": "Sellos Ka — Kaupe y Kaahi",
        "descripcion": "Obtienes una reserva de Sellos Ka igual a tu bonificador de competencia, que recuperas tras un descanso largo (a partir del nivel 10, recuperas 1 Sello al finalizar un descanso corto). Puedes gastarlos en dos técnicas (sobre ti o cualquier aliado a 30 pies o menos):\n\nKaupe: Cuando tú o un aliado sois impactados por una tirada de ataque (de arma o de conjuro), usas tu reacción y gastas 1 Sello Ka para evadir por completo ese ataque, evitando todo el daño y sus efectos adicionales.\n\nKaahi: Como acción adicional, gastas 1 Sello Ka para colocar un sello de autosanación durante 1 minuto (sin Concentración; máximo 1 activo). Las siguientes 3 veces que el objetivo sufra daño de una criatura hostil (siempre que no caiga a 0 PG con ese golpe), recupera automáticamente 1d8 + tu modificador de Carisma puntos de golpe. Al dispararse por tercera vez, el sello se consume."
      },
      {
        "nivel": 10,
        "nombre": "Sello de Reflejo — Kaite",
        "descripcion": "Cuando tú o un aliado a 30 pies o menos (o 60 pies si lleva tu Vínculo de Alma) sois elegidos como único objetivo de un conjuro hostil de nivel 1 o superior que no sea de área, puedes usar tu reacción y gastar 1 Sello Ka para reflejarlo:\n\nSi el conjuro es de nivel 3 o inferior (nivel 4 o inferior en nivel 14), anulas su efecto sobre el objetivo y lo devuelves al lanzador (usando la tirada de ataque o CD original del lanzador contra sí mismo). Si es de nivel superior, realizas una prueba de Carisma (CD = 10 + nivel del conjuro) para reflejarlo.\n\nContrapartida de Kaite: Hasta el inicio de tu siguiente turno, los conjuros de curación no surten efecto sobre la criatura protegida por Kaite."
      },
      {
        "nivel": 14,
        "nombre": "Kaizel y Kaina",
        "descripcion": "Kaizel: Como acción, grabas un ancla espiritual sobre ti o un aliado voluntario a 30 pies o menos durante 8 horas (máximo 1 activa; 1 uso por descanso largo). Si la criatura protegida cae a 0 puntos de golpe sin morir instantáneamente, el sello detona: queda a 1 PG, recupera inmediatamente 4d8 + tu modificador de Carisma puntos de golpe, puede levantarse sin gastar movimiento y obtiene un efecto gratuito de Kaupe que anulará el próximo ataque que la impacte antes del final de su siguiente turno.\n\nKaina: Tu Esma ignora la resistencia al tipo de daño elegido y añade +1d8 adicional a su daño (4d8 en nivel 14 y 5d8 en nivel 17). Además, tu Kaahi ahora se activa hasta 4 veces y cura 2d8 + tu modificador de Carisma por impacto."
      }
    ],
    "conjuros_subclase": {
      "tipo_regla": "obligatorios_ocupan_conocidos",
      "nota": "En nivel 1 aprendes Estin y Estun (ocupan tus 2 trucos iniciales). En cada nivel de conjuro eliges 1 obligatorio que ocupa un conjuro conocido y no puede reemplazarse.",
      "lista": [
        {
          "nivel_clase": 1,
          "requisito": "Ambos obligatorios (ocupan trucos iniciales)",
          "hechizos": [
            {
              "hechizo_id": 501,
              "nombre": "Estin",
              "nivel_hechizo": 0,
              "exclusivo_ro": true
            },
            {
              "hechizo_id": 502,
              "nombre": "Estun",
              "nivel_hechizo": 0,
              "exclusivo_ro": true
            }
          ]
        },
        {
          "nivel_clase": 1,
          "requisito": "Elegir 1 obligatorio (ocupa conocido)",
          "hechizos": [
            {
              "hechizo_id": 64,
              "nombre": "Mal de Ojo",
              "nivel_hechizo": 1,
              "exclusivo_ro": false
            },
            {
              "hechizo_id": 73,
              "nombre": "Protección Contra el Bien y el Mal",
              "nivel_hechizo": 1,
              "exclusivo_ro": false
            }
          ]
        },
        {
          "nivel_clase": 3,
          "requisito": "Elegir 1 obligatorio (ocupa conocido)",
          "hechizos": [
            {
              "hechizo_id": 503,
              "nombre": "Eswoo",
              "nivel_hechizo": 2,
              "exclusivo_ro": true
            },
            {
              "hechizo_id": 121,
              "nombre": "Inmovilizar Persona",
              "nivel_hechizo": 2,
              "exclusivo_ro": false
            }
          ]
        },
        {
          "nivel_clase": 5,
          "requisito": "Elegir 1 obligatorio (ocupa conocido)",
          "hechizos": [
            {
              "hechizo_id": 504,
              "nombre": "Eske",
              "nivel_hechizo": 3,
              "exclusivo_ro": true
            },
            {
              "hechizo_id": 159,
              "nombre": "Contrahechizo",
              "nivel_hechizo": 3,
              "exclusivo_ro": false
            }
          ]
        },
        {
          "nivel_clase": 7,
          "requisito": "Elegir 1 obligatorio (ocupa conocido)",
          "hechizos": [
            {
              "hechizo_id": 505,
              "nombre": "Eska",
              "nivel_hechizo": 4,
              "exclusivo_ro": true
            },
            {
              "hechizo_id": 211,
              "nombre": "Destierro",
              "nivel_hechizo": 4,
              "exclusivo_ro": false
            }
          ]
        },
        {
          "nivel_clase": 9,
          "requisito": "Elegir 1 obligatorio (ocupa conocido)",
          "hechizos": [
            {
              "hechizo_id": 240,
              "nombre": "Comunión",
              "nivel_hechizo": 5,
              "exclusivo_ro": false
            },
            {
              "hechizo_id": 257,
              "nombre": "Inmovilizar Monstruo",
              "nivel_hechizo": 5,
              "exclusivo_ro": false
            }
          ]
        }
      ]
    }
  },
  {
    "id": 6,
    "nombre": "Dominio del Sumo Sacerdote",
    "clase_base": "Clérigo",
    "clase_base_id": 5,
    "arquetipo_ro": "Acolyte / Priest / High Priest",
    "nivel_subclase": 1,
    "fuente": "Homebrew RO — Dominio del Sumo Sacerdote",
    "homebrew": true,
    "tematica": "Ragnarok Online",
    "descripcion": "Los clérigos del Dominio del Sumo Sacerdote renuncian al combate pesado con armadura y espada para consagrarse a tres pilares: sostener la vida de sus compañeros, proteger al grupo con barreras de fe y purgar a los muertos vivientes e infernales de la faz de la tierra. Su fuerza no proviene de la versatilidad ilimitada, sino del control preciso del campo de batalla mediante bendiciones oportunas, marcas divinas y exorcismos devastadores.\n\nDoctrina Sagrada (Conjuros Obligatorios)\n\nA diferencia de otros Dominios Divinos, tus conjuros de dominio no se preparan de forma gratuita por encima de tu límite. Todos los conjuros exclusivos de la tabla pasan a formar parte de tu lista de conjuros de Clérigo:\n\nTruco Sagrado (Obligatorio): En el nivel 1 aprendes el truco exclusivo Luz Sagrada (Holy Light). Este truco cuenta contra tu límite normal de trucos conocidos.\n\nConjuros de Nivel (Elección Obligatoria): Al alcanzar cada nivel de Clérigo indicado en la tabla, eliges uno de los conjuros de esa fila (o el único indicado en el nivel 11). Debes mantenerlo siempre preparado al finalizar cada descanso largo, y cuenta contra tu límite normal de conjuros preparados. (El conjuro no elegido de cada par puede prepararse normalmente cualquier otro día).\n\nNivel de Clérigo | Conjuros de Doctrina Sagrada | Requisito\n1.º (Truco) | Luz Sagrada (Holy Light — exclusivo) | Obligatorio (ocupa truco conocido)\n1.º (Nv. 1) | Bendición (Blessing) o Escudo de Fe (Angelus) | Elegir 1 obligatorio (ocupa preparación)\n3.º (Nv. 2) | Santuario Sagrado (Sanctuary — exclusivo) o Restablecimiento Menor (Recovery / Slow Poison) | Elegir 1 obligatorio (ocupa preparación)\n5.º (Nv. 3) | Aspersio (exclusivo) o Revivir (Revivify) | Elegir 1 obligatorio (ocupa preparación)\n7.º (Nv. 4) | Basílica (Basilica — exclusivo) o Protección contra la Muerte (Death Ward) | Elegir 1 obligatorio (ocupa preparación)\n9.º (Nv. 5) | Magnus Exorcismus (exclusivo) o Restablecimiento Mayor (Greater Restoration) | Elegir 1 obligatorio (ocupa preparación)\n11.º (Nv. 6) | Curar (Heal) | Obligatorio (ocupa preparación)\n13.º (Nv. 7) | Resurrección (Resurrection) o Portal de Teletransporte (Warp Portal — exclusivo) | Elegir 1 obligatorio (ocupa preparación)\n\nNivel 1: Perdición de Demonios, Ruwach y Agua Bendita (Demon Bane, Ruwach & Aqua Benedicta)\n\nTu adiestramiento de acólito te convierte en el azote natural de la oscuridad:\n\nPerdición de Demonios (Demon Bane): Cuando infliges daño radiante a un muerto viviente o infernal con un truco o conjuro de Clérigo, añades tu bonificador de competencia a una tirada de daño de ese conjuro contra ese objetivo. Además, al alcanzar el nivel 2, tu rasgo Expulsar Muertos Vivientes también afecta a los infernales, y toda criatura de esos tipos dentro del radio sufre Signum Crucis: su Clase de Armadura se reduce en -2 hasta el final de tu siguiente turno (incluso si supera la tirada de salvación).\n\nRuwach: Como acción adicional, invocas una esfera de luz giratoria que revela a todas las criaturas y objetos invisibles a 15 pies o menos de ti hasta el final de tu turno (30 pies en el nivel 6 y 60 pies en el nivel 14). Si revelas a un muerto viviente o infernal, este sufre inmediatamente 1d8 de daño radiante. Puedes usar Ruwach un número de veces igual a tu bonificador de competencia, recuperando todos los usos tras un descanso largo.\n\nAgua Bendita (Aqua Benedicta): Al finalizar un descanso corto o largo junto a una fuente de agua, puedes consagrar gratuitamente 1 frasco de agua bendita (sin gastar polvo de plata; solo puedes conservar un máximo de frascos gratuitos simultáneos igual a tu bonificador de competencia).\n\nNivel 1: Kyrie Eleison\n\nComo acción, envuelves a una criatura voluntaria que puedas ver a 30 pies o menos en una barrera translúcida durante 1 minuto. El objetivo obtiene puntos de golpe temporales iguales a 4 × tu bonificador de competencia (8 en nivel 1, 12 en nivel 5, 16 en nivel 9, 20 en nivel 13 y 24 en nivel 17). Mientras conserve al menos 1 de estos puntos de golpe temporales, no puede ser empujado ni derribado contra su voluntad por efectos no mágicos.\n\nPuedes usar este rasgo un número de veces igual a tu bonificador de competencia, recuperando todos los usos tras un descanso largo.\n\nNivel 2: Canalizar Divinidad — Lex Aeterna y Gloria\n\nAñades dos opciones adicionales a tu rasgo Canalizar Divinidad:\n\nLex Aeterna: Como acción, señalas a una criatura que puedas ver a 30 pies o menos y la marcas con una runa dorada hasta el final de tu siguiente turno. La próxima vez que tú o un aliado impactéis a esa criatura con un ataque (con arma o de conjuro), el objetivo adquiere vulnerabilidad a todo el daño de ese ataque (duplicando su daño total; si ya tenía resistencia a ese tipo de daño, la marca la anula en lugar de duplicarlo, y no se acumula con vulnerabilidad natural).\n\nGloria: Como acción, entonas una plegaria de fortuna que bendice a todas las criaturas aliadas que puedan oírte a 30 pies o menos hasta el inicio de tu siguiente turno. Mientras dure la bendición, los aliados afectados añaden 1d4 a sus tiradas de salvación y sus ataques con armas y de conjuro logran un impacto crítico con un resultado de 19 o 20 en el d20.\n\nNivel 6: Pneuma\n\nComo acción, creas una cúpula de viento sagrado en un cuadrado de 15 × 15 pies (3 × 3 casillas) centrado en un punto sobre el suelo que puedas ver a 30 pies o menos durante 1 minuto (sin requerir Concentración; solo puedes mantener un Pneuma activo a la vez):\n\nLa barrera anula por completo las primeras 3 tiradas de ataque a distancia (armas a distancia o ataques de conjuro a distancia) que impacten contra cualquier criatura situada dentro del cuadrado (4 ataques en el nivel 10 y 5 ataques en el nivel 14), evitando todo el daño y cualquier efecto asociado a esos disparos. Al absorber el último proyectil, la cúpula se disipa.\n\nLímites tácticos: Pneuma bloquea únicamente tiradas de ataque a distancia. No protege contra ataques cuerpo a cuerpo ni contra conjuros o efectos de área que exijan tiradas de salvación. Además, Pneuma no puede superponerse con Muro de Seguridad (si ambas áreas se solapan, la más reciente cancela la anterior).\n\nPuedes usar este rasgo 2 veces por descanso corto o largo.\n\nNivel 6: Assumptio\n\nAprendes a canalizar tus barreras en un instante para mitigar golpes letales. Cuando una criatura aliada que puedas ver a 30 pies o menos sufre daño (de cualquier tipo excepto psíquico), puedes usar tu reacción y gastar 1 uso de Kyrie Eleison para reducir ese daño a la mitad (este efecto no se acumula con resistencia que el objetivo ya posea contra ese tipo de daño).\n\nNivel 8: Aumentar Poder Espiritual y Meditatio (Increase Spiritual Power & Meditatio)\n\nAumentar Poder Espiritual (Increase Spiritual Power): Añades tu modificador de Sabiduría al daño que infliges con cualquier truco de Clérigo.\n\nMeditatio: Cuando lanzas un conjuro de Clérigo de nivel 1 o superior que restaure puntos de golpe, cada criatura curada recupera puntos de golpe adicionales iguales a tu modificador de Sabiduría (una vez por criatura y por lanzamiento). Además, cuando utilizas el rasgo opcional Canalizar Poder Divino (o al finalizar un descanso corto), recuperas 2d6 + tu modificador de Sabiduría puntos de golpe.\n\nNivel 17: Redemptio y Maestría Exorcista\n\nTu devoción alcanza el grado de milagro viviente:\n\nRedemptio: Como acción, sacrificas tu propia energía vital para invocar una resurrección masiva sobre hasta 3 criaturas aliadas a 30 pies o menos de ti que estén inconscientes a 0 puntos de golpe o que hayan muerto en el último minuto (siempre que sus cuerpos conserven cabeza y torso; sin coste en componentes materiales). Cada objetivo revive de inmediato con la mitad de sus puntos de golpe máximos y puede ponerse en pie sin gastar movimiento.\n\nPrecio del Sacrificio: Al completar el milagro, tus puntos de golpe se reducen inmediatamente a 1 (ignorando puntos de golpe temporales y sin posibilidad de reducirse) y sufres 2 niveles de agotamiento. Puedes usar Redemptio una vez por descanso largo.\n\nExorcismo Supremo: Tu daño radiante ignora la resistencia al daño radiante, los muertos vivientes e infernales tienen desventaja en sus tiradas de salvación contra Santuario Sagrado y Magnus Exorcismus, y puedes conjurar Pneuma usando tu acción adicional en lugar de tu acción.",
    "rasgos_por_nivel": [
      {
        "nivel": 1,
        "nombre": "Perdición de Demonios, Ruwach y Agua Bendita (Demon Bane, Ruwach & Aqua Benedicta)",
        "descripcion": "Tu adiestramiento de acólito te convierte en el azote natural de la oscuridad:\n\nPerdición de Demonios (Demon Bane): Cuando infliges daño radiante a un muerto viviente o infernal con un truco o conjuro de Clérigo, añades tu bonificador de competencia a una tirada de daño de ese conjuro contra ese objetivo. Además, al alcanzar el nivel 2, tu rasgo Expulsar Muertos Vivientes también afecta a los infernales, y toda criatura de esos tipos dentro del radio sufre Signum Crucis: su Clase de Armadura se reduce en -2 hasta el final de tu siguiente turno (incluso si supera la tirada de salvación).\n\nRuwach: Como acción adicional, invocas una esfera de luz giratoria que revela a todas las criaturas y objetos invisibles a 15 pies o menos de ti hasta el final de tu turno (30 pies en el nivel 6 y 60 pies en el nivel 14). Si revelas a un muerto viviente o infernal, este sufre inmediatamente 1d8 de daño radiante. Puedes usar Ruwach un número de veces igual a tu bonificador de competencia, recuperando todos los usos tras un descanso largo.\n\nAgua Bendita (Aqua Benedicta): Al finalizar un descanso corto o largo junto a una fuente de agua, puedes consagrar gratuitamente 1 frasco de agua bendita (sin gastar polvo de plata; solo puedes conservar un máximo de frascos gratuitos simultáneos igual a tu bonificador de competencia)."
      },
      {
        "nivel": 1,
        "nombre": "Kyrie Eleison",
        "descripcion": "Como acción, envuelves a una criatura voluntaria que puedas ver a 30 pies o menos en una barrera translúcida durante 1 minuto. El objetivo obtiene puntos de golpe temporales iguales a 4 × tu bonificador de competencia (8 en nivel 1, 12 en nivel 5, 16 en nivel 9, 20 en nivel 13 y 24 en nivel 17). Mientras conserve al menos 1 de estos puntos de golpe temporales, no puede ser empujado ni derribado contra su voluntad por efectos no mágicos.\n\nPuedes usar este rasgo un número de veces igual a tu bonificador de competencia, recuperando todos los usos tras un descanso largo."
      },
      {
        "nivel": 2,
        "nombre": "Canalizar Divinidad — Lex Aeterna y Gloria",
        "descripcion": "Añades dos opciones adicionales a tu rasgo Canalizar Divinidad:\n\nLex Aeterna: Como acción, señalas a una criatura que puedas ver a 30 pies o menos y la marcas con una runa dorada hasta el final de tu siguiente turno. La próxima vez que tú o un aliado impactéis a esa criatura con un ataque (con arma o de conjuro), el objetivo adquiere vulnerabilidad a todo el daño de ese ataque (duplicando su daño total; si ya tenía resistencia a ese tipo de daño, la marca la anula en lugar de duplicarlo, y no se acumula con vulnerabilidad natural).\n\nGloria: Como acción, entonas una plegaria de fortuna que bendice a todas las criaturas aliadas que puedan oírte a 30 pies o menos hasta el inicio de tu siguiente turno. Mientras dure la bendición, los aliados afectados añaden 1d4 a sus tiradas de salvación y sus ataques con armas y de conjuro logran un impacto crítico con un resultado de 19 o 20 en el d20."
      },
      {
        "nivel": 6,
        "nombre": "Pneuma",
        "descripcion": "Como acción, creas una cúpula de viento sagrado en un cuadrado de 15 × 15 pies (3 × 3 casillas) centrado en un punto sobre el suelo que puedas ver a 30 pies o menos durante 1 minuto (sin requerir Concentración; solo puedes mantener un Pneuma activo a la vez):\n\nLa barrera anula por completo las primeras 3 tiradas de ataque a distancia (armas a distancia o ataques de conjuro a distancia) que impacten contra cualquier criatura situada dentro del cuadrado (4 ataques en el nivel 10 y 5 ataques en el nivel 14), evitando todo el daño y cualquier efecto asociado a esos disparos. Al absorber el último proyectil, la cúpula se disipa.\n\nLímites tácticos: Pneuma bloquea únicamente tiradas de ataque a distancia. No protege contra ataques cuerpo a cuerpo ni contra conjuros o efectos de área que exijan tiradas de salvación. Además, Pneuma no puede superponerse con Muro de Seguridad (si ambas áreas se solapan, la más reciente cancela la anterior).\n\nPuedes usar este rasgo 2 veces por descanso corto o largo."
      },
      {
        "nivel": 6,
        "nombre": "Assumptio",
        "descripcion": "Aprendes a canalizar tus barreras en un instante para mitigar golpes letales. Cuando una criatura aliada que puedas ver a 30 pies o menos sufre daño (de cualquier tipo excepto psíquico), puedes usar tu reacción y gastar 1 uso de Kyrie Eleison para reducir ese daño a la mitad (este efecto no se acumula con resistencia que el objetivo ya posea contra ese tipo de daño)."
      },
      {
        "nivel": 8,
        "nombre": "Aumentar Poder Espiritual y Meditatio (Increase Spiritual Power & Meditatio)",
        "descripcion": "Aumentar Poder Espiritual (Increase Spiritual Power): Añades tu modificador de Sabiduría al daño que infliges con cualquier truco de Clérigo.\n\nMeditatio: Cuando lanzas un conjuro de Clérigo de nivel 1 o superior que restaure puntos de golpe, cada criatura curada recupera puntos de golpe adicionales iguales a tu modificador de Sabiduría (una vez por criatura y por lanzamiento). Además, cuando utilizas el rasgo opcional Canalizar Poder Divino (o al finalizar un descanso corto), recuperas 2d6 + tu modificador de Sabiduría puntos de golpe."
      },
      {
        "nivel": 17,
        "nombre": "Redemptio y Maestría Exorcista",
        "descripcion": "Tu devoción alcanza el grado de milagro viviente:\n\nRedemptio: Como acción, sacrificas tu propia energía vital para invocar una resurrección masiva sobre hasta 3 criaturas aliadas a 30 pies o menos de ti que estén inconscientes a 0 puntos de golpe o que hayan muerto en el último minuto (siempre que sus cuerpos conserven cabeza y torso; sin coste en componentes materiales). Cada objetivo revive de inmediato con la mitad de sus puntos de golpe máximos y puede ponerse en pie sin gastar movimiento.\n\nPrecio del Sacrificio: Al completar el milagro, tus puntos de golpe se reducen inmediatamente a 1 (ignorando puntos de golpe temporales y sin posibilidad de reducirse) y sufres 2 niveles de agotamiento. Puedes usar Redemptio una vez por descanso largo.\n\nExorcismo Supremo: Tu daño radiante ignora la resistencia al daño radiante, los muertos vivientes e infernales tienen desventaja en sus tiradas de salvación contra Santuario Sagrado y Magnus Exorcismus, y puedes conjurar Pneuma usando tu acción adicional en lugar de tu acción."
      }
    ],
    "conjuros_subclase": {
      "tipo_regla": "doctrina_sagrada_ocupan_preparacion",
      "nota": "Los conjuros obligatorios de Doctrina Sagrada SÍ cuentan contra tu límite normal de trucos conocidos o conjuros preparados.",
      "lista": [
        {
          "nivel_clase": 1,
          "requisito": "Obligatorio (ocupa truco conocido)",
          "hechizos": [
            {
              "hechizo_id": 506,
              "nombre": "Luz Sagrada (Holy Light)",
              "nivel_hechizo": 0,
              "exclusivo_ro": true
            }
          ]
        },
        {
          "nivel_clase": 1,
          "requisito": "Elegir 1 obligatorio (ocupa preparación)",
          "hechizos": [
            {
              "hechizo_id": 31,
              "nombre": "Bendecir",
              "nivel_hechizo": 1,
              "exclusivo_ro": false
            },
            {
              "hechizo_id": 52,
              "nombre": "Escudo de Fe",
              "nivel_hechizo": 1,
              "exclusivo_ro": false
            }
          ]
        },
        {
          "nivel_clase": 3,
          "requisito": "Elegir 1 obligatorio (ocupa preparación)",
          "hechizos": [
            {
              "hechizo_id": 507,
              "nombre": "Santuario Sagrado (Sanctuary)",
              "nivel_hechizo": 2,
              "exclusivo_ro": true
            },
            {
              "hechizo_id": 138,
              "nombre": "Restablecimiento Menor",
              "nivel_hechizo": 2,
              "exclusivo_ro": false
            }
          ]
        },
        {
          "nivel_clase": 5,
          "requisito": "Elegir 1 obligatorio (ocupa preparación)",
          "hechizos": [
            {
              "hechizo_id": 508,
              "nombre": "Aspersio",
              "nivel_hechizo": 3,
              "exclusivo_ro": true
            },
            {
              "hechizo_id": 195,
              "nombre": "Revivir",
              "nivel_hechizo": 3,
              "exclusivo_ro": false
            }
          ]
        },
        {
          "nivel_clase": 7,
          "requisito": "Elegir 1 obligatorio (ocupa preparación)",
          "hechizos": [
            {
              "hechizo_id": 509,
              "nombre": "Basílica (Basilica)",
              "nivel_hechizo": 4,
              "exclusivo_ro": true
            },
            {
              "hechizo_id": 210,
              "nombre": "Custodia Contra la Muerte",
              "nivel_hechizo": 4,
              "exclusivo_ro": false
            }
          ]
        },
        {
          "nivel_clase": 9,
          "requisito": "Elegir 1 obligatorio (ocupa preparación)",
          "hechizos": [
            {
              "hechizo_id": 510,
              "nombre": "Magnus Exorcismus",
              "nivel_hechizo": 5,
              "exclusivo_ro": true
            },
            {
              "hechizo_id": 270,
              "nombre": "Restablecimiento Mayor",
              "nivel_hechizo": 5,
              "exclusivo_ro": false
            }
          ]
        },
        {
          "nivel_clase": 11,
          "requisito": "Obligatorio (ocupa preparación)",
          "hechizos": [
            {
              "hechizo_id": 304,
              "nombre": "Sanar",
              "nivel_hechizo": 6,
              "exclusivo_ro": false
            }
          ]
        },
        {
          "nivel_clase": 13,
          "requisito": "Elegir 1 obligatorio (ocupa preparación)",
          "hechizos": [
            {
              "hechizo_id": 322,
              "nombre": "Resurrección",
              "nivel_hechizo": 7,
              "exclusivo_ro": false
            },
            {
              "hechizo_id": 511,
              "nombre": "Portal de Teletransporte (Warp Portal)",
              "nivel_hechizo": 7,
              "exclusivo_ro": true
            }
          ]
        }
      ]
    }
  },
  {
    "id": 7,
    "nombre": "Francotirador",
    "clase_base": "Explorador",
    "clase_base_id": 7,
    "arquetipo_ro": "Sniper",
    "nivel_subclase": 3,
    "fuente": "Homebrew RO — Francotirador",
    "homebrew": true,
    "tematica": "Ragnarok Online",
    "descripcion": "Los Francotiradores llevan la arquería y el rastreo a una precisión matemática, estudiando el viento, el movimiento de su presa y cada brecha en las defensas enemigas. Su mirada atraviesa sombras, ilusiones y coberturas, sus trampas sellan cualquier vía de escape y su cadencia de disparo convierte un solo arco en una tormenta incesante.\n\nConjuros del Francotirador\n\nAprendes conjuros adicionales cuando alcanzas los niveles indicados en la tabla. Estos conjuros cuentan como conjuros de Explorador para ti, siempre los tienes preparados y no cuentan contra el número de conjuros de Explorador que conoces.\n\nNivel de Explorador | Conjuro\n3.º | Golpe de Céfiro (Zephyr Strike)\n5.º | Ver Invisibilidad (See Invisibility)\n9.º | Flecha Relámpago (Lightning Arrow)\n13.º | Libertad de Movimiento (Freedom of Movement)\n17.º | Descarga de Proyectiles (Conjure Volley)\n\nNivel 3: Ojo de Búho y Ojo de Buitre (Owl's Eye & Vulture's Eye)\n\nMientras no lleves armadura pesada ni uses un escudo, obtienes los siguientes beneficios pasivos:\n\nOjo de Búho: Ganas un bonificador de +1 a todas tus tiradas de ataque con armas a distancia. Este bonificador aumenta a +2 en el nivel 11.\n\nOjo de Buitre: El alcance normal de tus armas a distancia aumenta en 30 pies, atacar a alcance largo no te impone desventaja e ignoras la cobertura media (y la cobertura tres cuartos a partir del nivel 11).\n\nPosición de Francotirador (Nivel 11): A partir del nivel 11, si no hay criaturas hostiles a 5 pies de ti, obtienes ventaja en la primera tirada de ataque con arma a distancia que realices en cada uno de tus turnos contra una criatura situada a 60 pies o más de ti.\n\nDisparo sin Fallo (Niveles 11 y 18): A partir del nivel 11, si obtienes un 1 natural en el d20 en una tirada de ataque con arma a distancia, puedes volver a tirar el dado y usar el nuevo resultado. Al alcanzar el nivel 18, un 1 natural en una tirada de ataque a distancia deja de ser un fallo automático: si el resultado más tus bonificadores iguala o supera la CA del objetivo, el disparo impacta con normalidad.\n\nNivel 3: Concentración Mejorada (Improve Concentration)\n\nMarca del Francotirador: Aprendes el conjuro Marca del Cazador (Hunter's Mark) si no lo conocías (no cuenta contra tu límite de conjuros conocidos) y puedes lanzarlo sin requerir Concentración, aunque solo puedes mantener marcada a una criatura a la vez. Puedes lanzarlo una vez sin gastar espacios de conjuro, recuperando este uso tras un descanso corto o largo.\n\nEscalado de la Marca: El dado de daño adicional de tu Marca del Cazador aumenta con tu nivel de Explorador: 1d6 en nivel 3, 1d8 en nivel 11 y 1d10 en nivel 18. Este daño adicional se aplica únicamente a los ataques realizados durante tu acción de Atacar y a ataques de oportunidad (no a ataques realizados como acción adicional).\n\nRastreo Incesante: Si la criatura marcada cae a 0 puntos de golpe, puedes transferir Marca del Cazador de inmediato a otra criatura que puedas ver sin gastar tu acción adicional. Además, la criatura marcada no puede beneficiarse de ser Invisible frente a ti ni usar la acción de Esconderse para ocultarse de tu vista.\n\nNivel 3: Doble Disparo (Double Strafing)\n\nCuando impactas a una criatura con un ataque realizado con un arco corto o un arco largo durante tu acción de Atacar en tu turno, puedes activar Doble Disparo para soltar una segunda flecha simultánea contra el mismo objetivo sin realizar una nueva tirada de ataque:\n\nLa segunda flecha impacta automáticamente e inflige daño igual al dado de daño de tu arma. No aplica el daño adicional de Marca del Cazador, no añade tu modificador de característica hasta el nivel 11 ni recibe bonificadores de daño provenientes de dotes como Tirador de Primera. Si el ataque original fue crítico, la segunda flecha se resuelve como un impacto normal.\n\nPuedes usar Doble Disparo solo una vez por turno (esta restricción se elimina en el nivel 15).\n\nDispones de un número de usos igual a tu bonificador de competencia, recuperando todos los usos tras un descanso corto o largo. Además, en tu turno (sin gastar acción), puedes gastar un espacio de conjuro de Explorador para recuperar inmediatamente una cantidad de usos igual a 1 + el nivel del espacio gastado (sin superar tu máximo).\n\nNivel 7: Lluvia de Flechas (Arrow Shower)\n\nDurante un descanso largo, preparas un número de proyectiles de racimo igual a tu bonificador de competencia. Si te quedas sin ellos, puedes gastar un espacio de conjuro de Explorador de nivel 2 o superior como parte de la acción para utilizar este rasgo con munición común.\n\nComo acción, disparas hacia un punto que puedas ver dentro del alcance normal de tu arma. El proyectil estalla en una esfera de 20 pies de diámetro (30 pies en el nivel 15). Cada criatura en el área debe superar una tirada de salvación de Destreza (CD = 8 + tu bonificador de competencia + tu modificador de Destreza), sufriendo daño perforante si falla o la mitad si tiene éxito (el daño cuenta como mágico si disparas con un arma mágica): 6d8 en nivel 7, 8d8 en nivel 11, 10d8 en nivel 15, 12d8 en nivel 18 y 14d8 en nivel 20.\n\nNivel 7: Paso del Viento (Wind Walk)\n\nTu velocidad de movimiento aumenta en 10 pies (15 pies en el nivel 15). Puedes realizar las acciones de Correr (Dash) y Destrabarse (Disengage) como acción adicional en tu turno, tienes ventaja en las pruebas de Destreza (Sigilo) mientras te mueves y los ataques de oportunidad contra ti tienen desventaja.\n\nNivel 11: Mirada Certera (True Sight)\n\nAñades tu modificador de Destreza al daño infligido por la flecha adicional de Doble Disparo.\n\nTienes ventaja en las tiradas de salvación contra ilusiones y contra los estados Hechizado (Charmed) y Cegado (Blinded), puedes ver criaturas invisibles a 60 pies y tus ataques con armas a distancia logran un impacto crítico con un resultado de 19 o 20 en el d20 contra la criatura afectada por tu Marca del Cazador.\n\nCuando una criatura hostil que puedas ver se mueva al menos 15 pies en un mismo turno dentro del alcance normal de tu arma a distancia, puedes usar tu reacción para realizar un ataque de oportunidad a distancia contra ella; si impactas, puedes activar Doble Disparo gastando un uso.\n\nNivel 11: Trampas de Cazador (Hunter Traps)\n\nTras terminar un descanso corto o largo, dispones de materiales para armar un número de trampas igual a tu bonificador de competencia. Como acción adicional, colocas una trampa en un espacio de 5 pies desocupado adyacente a ti o la lanzas fijada a una flecha a un espacio desocupado a 30 pies o menos. Con al menos 10 minutos antes del combate, puedes desplegar todas tus trampas disponibles sin gastar acciones; permanecen activas durante 8 horas.\n\nUna trampa se activa cuando una criatura hostil entra en su espacio (quedando inutilizable tras activarse). La CD de salvación es 8 + tu bonificador de competencia + tu modificador de Destreza (o Sabiduría, a tu elección):\n\nTrampa de Tobillo (Ankle Snare): Tirada de salvación de Destreza o la velocidad del objetivo se reduce a 0. Al inicio de cada uno de sus turnos puede repetir una tirada de salvación de Fuerza o Destreza para liberarse.\n\nMina Terrestre (Land Mine): Tirada de salvación de Destreza o sufre 6d8 de daño perforante (8d8 en nivel 15 y 10d8 en nivel 18), o la mitad si tiene éxito.\n\nTrampa Cegadora (Flasher): Tirada de salvación de Destreza o queda Cegada (Blinded) durante 1 minuto. La criatura puede repetir una tirada de salvación de Constitución al final de cada uno de sus turnos para terminar el efecto.\n\nNivel 15: Disparo Preciso (Sharp Shooting)\n\nCadencia de Maestro: Cuando realizas la acción de Atacar en tu turno con un arco corto o un arco largo, puedes atacar tres veces en lugar de dos\n\nTormenta de Doble Disparo: Ahora puedes activar Doble Disparo hasta dos veces por turno al impactar con ataques de arco durante tu acción de Atacar, siempre que dispongas de usos.\n\nTiro Perforante (Nivel 18): Al alcanzar el nivel 18, la primera vez que actives Doble Disparo en cada uno de tus turnos no consume usos, y tus impactos críticos con armas a distancia infligen un dado de daño de arma adicional.",
    "rasgos_por_nivel": [
      {
        "nivel": 3,
        "nombre": "Ojo de Búho y Ojo de Buitre (Owl's Eye & Vulture's Eye)",
        "descripcion": "Mientras no lleves armadura pesada ni uses un escudo, obtienes los siguientes beneficios pasivos:\n\nOjo de Búho: Ganas un bonificador de +1 a todas tus tiradas de ataque con armas a distancia. Este bonificador aumenta a +2 en el nivel 11.\n\nOjo de Buitre: El alcance normal de tus armas a distancia aumenta en 30 pies, atacar a alcance largo no te impone desventaja e ignoras la cobertura media (y la cobertura tres cuartos a partir del nivel 11).\n\nPosición de Francotirador (Nivel 11): A partir del nivel 11, si no hay criaturas hostiles a 5 pies de ti, obtienes ventaja en la primera tirada de ataque con arma a distancia que realices en cada uno de tus turnos contra una criatura situada a 60 pies o más de ti.\n\nDisparo sin Fallo (Niveles 11 y 18): A partir del nivel 11, si obtienes un 1 natural en el d20 en una tirada de ataque con arma a distancia, puedes volver a tirar el dado y usar el nuevo resultado. Al alcanzar el nivel 18, un 1 natural en una tirada de ataque a distancia deja de ser un fallo automático: si el resultado más tus bonificadores iguala o supera la CA del objetivo, el disparo impacta con normalidad."
      },
      {
        "nivel": 3,
        "nombre": "Concentración Mejorada (Improve Concentration)",
        "descripcion": "Marca del Francotirador: Aprendes el conjuro Marca del Cazador (Hunter's Mark) si no lo conocías (no cuenta contra tu límite de conjuros conocidos) y puedes lanzarlo sin requerir Concentración, aunque solo puedes mantener marcada a una criatura a la vez. Puedes lanzarlo una vez sin gastar espacios de conjuro, recuperando este uso tras un descanso corto o largo.\n\nEscalado de la Marca: El dado de daño adicional de tu Marca del Cazador aumenta con tu nivel de Explorador: 1d6 en nivel 3, 1d8 en nivel 11 y 1d10 en nivel 18. Este daño adicional se aplica únicamente a los ataques realizados durante tu acción de Atacar y a ataques de oportunidad (no a ataques realizados como acción adicional).\n\nRastreo Incesante: Si la criatura marcada cae a 0 puntos de golpe, puedes transferir Marca del Cazador de inmediato a otra criatura que puedas ver sin gastar tu acción adicional. Además, la criatura marcada no puede beneficiarse de ser Invisible frente a ti ni usar la acción de Esconderse para ocultarse de tu vista."
      },
      {
        "nivel": 3,
        "nombre": "Doble Disparo (Double Strafing)",
        "descripcion": "Cuando impactas a una criatura con un ataque realizado con un arco corto o un arco largo durante tu acción de Atacar en tu turno, puedes activar Doble Disparo para soltar una segunda flecha simultánea contra el mismo objetivo sin realizar una nueva tirada de ataque:\n\nLa segunda flecha impacta automáticamente e inflige daño igual al dado de daño de tu arma. No aplica el daño adicional de Marca del Cazador, no añade tu modificador de característica hasta el nivel 11 ni recibe bonificadores de daño provenientes de dotes como Tirador de Primera. Si el ataque original fue crítico, la segunda flecha se resuelve como un impacto normal.\n\nPuedes usar Doble Disparo solo una vez por turno (esta restricción se elimina en el nivel 15).\n\nDispones de un número de usos igual a tu bonificador de competencia, recuperando todos los usos tras un descanso corto o largo. Además, en tu turno (sin gastar acción), puedes gastar un espacio de conjuro de Explorador para recuperar inmediatamente una cantidad de usos igual a 1 + el nivel del espacio gastado (sin superar tu máximo)."
      },
      {
        "nivel": 7,
        "nombre": "Lluvia de Flechas (Arrow Shower)",
        "descripcion": "Durante un descanso largo, preparas un número de proyectiles de racimo igual a tu bonificador de competencia. Si te quedas sin ellos, puedes gastar un espacio de conjuro de Explorador de nivel 2 o superior como parte de la acción para utilizar este rasgo con munición común.\n\nComo acción, disparas hacia un punto que puedas ver dentro del alcance normal de tu arma. El proyectil estalla en una esfera de 20 pies de diámetro (30 pies en el nivel 15). Cada criatura en el área debe superar una tirada de salvación de Destreza (CD = 8 + tu bonificador de competencia + tu modificador de Destreza), sufriendo daño perforante si falla o la mitad si tiene éxito (el daño cuenta como mágico si disparas con un arma mágica): 6d8 en nivel 7, 8d8 en nivel 11, 10d8 en nivel 15, 12d8 en nivel 18 y 14d8 en nivel 20."
      },
      {
        "nivel": 7,
        "nombre": "Paso del Viento (Wind Walk)",
        "descripcion": "Tu velocidad de movimiento aumenta en 10 pies (15 pies en el nivel 15). Puedes realizar las acciones de Correr (Dash) y Destrabarse (Disengage) como acción adicional en tu turno, tienes ventaja en las pruebas de Destreza (Sigilo) mientras te mueves y los ataques de oportunidad contra ti tienen desventaja."
      },
      {
        "nivel": 11,
        "nombre": "Mirada Certera (True Sight)",
        "descripcion": "Añades tu modificador de Destreza al daño infligido por la flecha adicional de Doble Disparo.\n\nTienes ventaja en las tiradas de salvación contra ilusiones y contra los estados Hechizado (Charmed) y Cegado (Blinded), puedes ver criaturas invisibles a 60 pies y tus ataques con armas a distancia logran un impacto crítico con un resultado de 19 o 20 en el d20 contra la criatura afectada por tu Marca del Cazador.\n\nCuando una criatura hostil que puedas ver se mueva al menos 15 pies en un mismo turno dentro del alcance normal de tu arma a distancia, puedes usar tu reacción para realizar un ataque de oportunidad a distancia contra ella; si impactas, puedes activar Doble Disparo gastando un uso."
      },
      {
        "nivel": 11,
        "nombre": "Trampas de Cazador (Hunter Traps)",
        "descripcion": "Tras terminar un descanso corto o largo, dispones de materiales para armar un número de trampas igual a tu bonificador de competencia. Como acción adicional, colocas una trampa en un espacio de 5 pies desocupado adyacente a ti o la lanzas fijada a una flecha a un espacio desocupado a 30 pies o menos. Con al menos 10 minutos antes del combate, puedes desplegar todas tus trampas disponibles sin gastar acciones; permanecen activas durante 8 horas.\n\nUna trampa se activa cuando una criatura hostil entra en su espacio (quedando inutilizable tras activarse). La CD de salvación es 8 + tu bonificador de competencia + tu modificador de Destreza (o Sabiduría, a tu elección):\n\nTrampa de Tobillo (Ankle Snare): Tirada de salvación de Destreza o la velocidad del objetivo se reduce a 0. Al inicio de cada uno de sus turnos puede repetir una tirada de salvación de Fuerza o Destreza para liberarse.\n\nMina Terrestre (Land Mine): Tirada de salvación de Destreza o sufre 6d8 de daño perforante (8d8 en nivel 15 y 10d8 en nivel 18), o la mitad si tiene éxito.\n\nTrampa Cegadora (Flasher): Tirada de salvación de Destreza o queda Cegada (Blinded) durante 1 minuto. La criatura puede repetir una tirada de salvación de Constitución al final de cada uno de sus turnos para terminar el efecto."
      },
      {
        "nivel": 15,
        "nombre": "Disparo Preciso (Sharp Shooting)",
        "descripcion": "Cadencia de Maestro: Cuando realizas la acción de Atacar en tu turno con un arco corto o un arco largo, puedes atacar tres veces en lugar de dos\n\nTormenta de Doble Disparo: Ahora puedes activar Doble Disparo hasta dos veces por turno al impactar con ataques de arco durante tu acción de Atacar, siempre que dispongas de usos.\n\nTiro Perforante (Nivel 18): Al alcanzar el nivel 18, la primera vez que actives Doble Disparo en cada uno de tus turnos no consume usos, y tus impactos críticos con armas a distancia infligen un dado de daño de arma adicional."
      }
    ],
    "conjuros_subclase": {
      "tipo_regla": "siempre_preparados_sin_ocupar_limite",
      "nota": "Además aprende Marca del Cazador gratis en nivel 3 (sin concentración, 1 uso gratis/descanso corto o largo).",
      "lista": [
        {
          "nivel_clase": 3,
          "hechizos": [
            {
              "hechizo_id": 379,
              "nombre": "Golpe de Céfiro",
              "nivel_hechizo": 1,
              "exclusivo_ro": false
            },
            {
              "hechizo_id": 66,
              "nombre": "Marca del Cazador",
              "nivel_hechizo": 1,
              "exclusivo_ro": false
            }
          ]
        },
        {
          "nivel_clase": 5,
          "hechizos": [
            {
              "hechizo_id": 145,
              "nombre": "Ver lo Invisible",
              "nivel_hechizo": 2,
              "exclusivo_ro": false
            }
          ]
        },
        {
          "nivel_clase": 9,
          "hechizos": [
            {
              "hechizo_id": 168,
              "nombre": "Flecha Relampagueante",
              "nivel_hechizo": 3,
              "exclusivo_ro": false
            }
          ]
        },
        {
          "nivel_clase": 13,
          "hechizos": [
            {
              "hechizo_id": 220,
              "nombre": "Libertad de Movimiento",
              "nivel_hechizo": 4,
              "exclusivo_ro": false
            }
          ]
        },
        {
          "nivel_clase": 17,
          "hechizos": [
            {
              "hechizo_id": 242,
              "nombre": "Conjurar Descarga",
              "nivel_hechizo": 5,
              "exclusivo_ro": false
            }
          ]
        }
      ]
    }
  },
  {
    "id": 8,
    "nombre": "Ninja",
    "clase_base": "Explorador",
    "clase_base_id": 7,
    "arquetipo_ro": "Ninja",
    "nivel_subclase": 3,
    "fuente": "Homebrew RO — Ninja",
    "homebrew": true,
    "tematica": "Ragnarok Online",
    "descripcion": "Los Ninjas son infiltradores, asesinos tácticos y estudiosos de las artes secretas del Ninpou. Ya sea dominando el acero y las armas arrojadizas desde las sombras o tejiendo sellos elementales de fuego, hielo y viento, sobreviven en los combates más letales gracias a engaños instantáneos, espejismos y reflejos imposibles.\n\nArtes Ninpou (Conjuros Obligatorios)\n\nTus conjuros de Explorador representan técnicas secretas de sigilo y sellos elementales Ninpou. Al alcanzar los niveles de Explorador indicados en la tabla, aprendes automáticamente estos conjuros exclusivos (descritos al final de esta subclase) utilizando Sabiduría como tu aptitud mágica:\n\nTrucos Ninpou: En el nivel 3 aprendes los dos trucos elementales de la tabla. Cuentan como conjuros de Explorador para ti y no cuentan contra ningún límite de conjuros conocidos.\n\nConjuros de Nivel (Obligatorio): Al alcanzar los niveles 3, 5, 9, 13 y 17, aprendes automáticamente el conjuro Ninpou correspondiente. Estos conjuros cuentan contra tu límite normal de conjuros conocidos de Explorador (si al alcanzar el nivel 3 ya ocupabas todos tus conjuros conocidos, debes reemplazar inmediatamente uno de ellos por Lanza Relámpago de Hielo).\n\nNivel de Explorador | Conjuros de Artes Ninpou | Requisito\n3.º (Trucos) | Flor de Fuego Carmesí (Crimson Fire Blossom), Hoja de Viento (Wind Blade) | Aprendidos en nivel 3\n3.º (Nv. 1) | Lanza Relámpago de Hielo (Lightning Spear of Ice) | Obligatorio (ocupa conjuro conocido)\n5.º (Nv. 2) | Técnica de Escape Acuático (Water Escape Technique) | Obligatorio (ocupa conjuro conocido)\n9.º (Nv. 3) | Choque de Relámpago (Lightning Crash) | Obligatorio (ocupa conjuro conocido)\n13.º (Nv. 4) | Formación de Fuego de Dragón (Dragon Fire Formation) | Obligatorio (ocupa conjuro conocido)\n17.º (Nv. 5) | Viento del Norte (North Wind) | Obligatorio (ocupa conjuro conocido)\n\nNivel 3: Maestría de Lanzamiento (Throwing Mastery, Throw Shuriken & Throw Kunai)\n\nTu adiestramiento con armas shinobi perfecciona tu combate con Destreza:\n\nArsenal Shinobi: Las espadas largas (katanas) adquieren para ti la propiedad sutil (finesse). El dado de daño base de tus dagas y dardos (kunais y shurikens) aumenta a 1d6 (1d8 en el nivel 11), puedes desenfundar un arma arrojadiza sin coste como parte de cada ataque que realices con ella, y tus armas arrojadizas cuentan como mágicas a partir del nivel 6.\n\nLanzar Kunai (Throw Kunai): Una vez por turno, cuando impactas a una criatura con un ataque con arma utilizando Destreza (cuerpo a cuerpo o arrojadiza), puedes encadenar el impacto de un kunai elemental o un corte preciso que inflige 1d6 de daño adicional de fuego, frío, relámpago o perforante (a tu elección; aumenta a 1d8 en el nivel 11).\n\nNivel 3: Entrenamiento Ninpou (Ninpou Training)\n\nTu disciplina con los sellos manuales potencia tus artes elementales con Sabiduría:\n\nPuedes utilizar tus sellos manuales o cualquier arma arrojadiza como foco de lanzamiento para tus conjuros de Explorador.\n\nCuando lanzas un truco o conjuro Ninpou de Explorador que inflija daño de fuego, frío, relámpago o cortante, añades tu modificador de Sabiduría (mínimo +1) a una tirada de daño de ese conjuro.\n\nNivel 3: Desprender Caparazón de Cigarra (Cast-off Cicada Shell)\n\nCuando una criatura que puedas ver te impacta con una tirada de ataque, puedes usar tu reacción para desvanecerte en un parpadeo dejando un señuelo de madera o caparazón en tu lugar:\n\nEvitas por completo el impacto, sin sufrir el daño ni los efectos adicionales de ese ataque.\n\nTe desplazas inmediatamente hasta 10 pies en línea recta hacia atrás sin provocar ataques de oportunidad.\n\nPuedes usar este rasgo un número de veces igual a tu bonificador de competencia, recuperando todos los usos tras un descanso largo (a partir del nivel 11, recuperas 1 uso al finalizar un descanso corto).\n\nNivel 7: Tatami Invertido (Reverse Tatami)\n\nComo acción adicional, golpeas el suelo para alzar una barrera de tablas o escombros a tu alrededor hasta el inicio de tu siguiente turno:\n\nCada criatura hostil de tamaño Grande o menor situada a 5 pies de ti debe realizar una tirada de salvación de Fuerza (utilizando tu CD de conjuros de Explorador o 8 + tu bonificador de competencia + tu modificador de Destreza, la que sea mayor). Si falla, sufre 2d6 de daño contundente y es empujada 10 pies lejos de ti.\n\nHasta el inicio de tu siguiente turno, las tiradas de ataque a distancia realizadas contra ti tienen desventaja y cuentas con cobertura media (+2 CA) frente a ataques a distancia.\n\nPuedes usar este rasgo un número de veces igual a tu bonificador de competencia, recuperando todos los usos tras un descanso corto o largo.\n\nNivel 7: Salto de Sombra y Corte de Niebla (Shadow Jump, Mist Slash & Shadow Slash)\n\nSalto de Sombra (Shadow Jump): Cuando te encuentras en luz tenue, oscuridad o dentro de un área oscurecida (como Nube de Niebla o Técnica de Escape Acuático), puedes usar tu acción adicional para teletransportarte hasta 30 pies a un espacio desocupado que puedas ver bajo las mismas condiciones, obteniendo ventaja en el primer ataque con arma o ataque de conjuro que realices antes del final de tu turno.\n\nCorte de Niebla y Corte de Sombra (Mist Slash & Shadow Slash): Una vez por turno, cuando impactas a una criatura con un ataque con arma utilizando Destreza teniendo ventaja (o tras usar Salto de Sombra en ese mismo turno), el golpe inflige 2d6 de daño cortante o perforante adicional (3d6 en el nivel 15) y el objetivo no puede realizar ataques de oportunidad contra ti hasta el final de tu turno.\n\nNivel 11: Lanzar Shuriken Huuma y Lanzar Zeny (Throw Huuma Shuriken & Throw Zeny)\n\nLanzar Shuriken Huuma (Throw Huuma Shuriken): Como acción, arrojas un gigantesco shuriken de cuatro aspas hacia un punto que puedas ver a 60 pies o menos, donde gira trazando un radio de 10 pies antes de regresar a tu mano. Todas las criaturas hostiles en el área deben realizar una tirada de salvación de Destreza (CD = 8 + tu bonificador de competencia + tu modificador de Destreza), sufriendo 4d8 + tu modificador de Destreza de daño cortante mágico si fallan (5d8 en el nivel 15 y 6d8 en el nivel 18), o la mitad si tienen éxito. Puedes usar este rasgo un número de veces igual a tu bonificador de competencia, recuperando todos los usos tras un descanso corto o largo.\n\nLanzar Zeny (Throw Zeny): Una vez por turno, cuando realizas la acción de Atacar, puedes sustituir uno de tus ataques arrojando exactamente 50 piezas de oro a una criatura que puedas ver a 30 pies o menos. Las monedas impactan automáticamente sin tirada de ataque, ignoran la Clase de Armadura y la resistencia al daño no mágico, e infligen 3d8 de daño contundente mágico (las monedas quedan destruidas o dispersas tras el impacto).\n\nNivel 11: Alma y Sombra Ilusoria (Soul & Illusionary Shadow)\n\nComo acción adicional, despiertas tu energía interior de shinobi durante 1 minuto (puedes usar este rasgo 2 veces por descanso corto o largo, y 3 veces a partir del nivel 17). Mientras Alma permanezca activa:\n\nSombra Ilusoria (Illusionary Shadow): Al activar Alma, aparecen inmediatamente 2 duplicados ilusorios a tu alrededor que funcionan como el conjuro Imagen Múltiple (Mirror Image, sin requerir Concentración).\n\nSenda del Acero (Destreza): Una vez por turno, cuando realizas la acción de Atacar con armas utilizando Destreza, puedes efectuar un ataque adicional con katana o arma arrojadiza como parte de esa misma acción, y puedes activar Lanzar Kunai hasta dos veces por turno (una vez por cada impacto distinto).\n\nSenda del Ninpou (Sabiduría): Cuando utilizas tu acción para lanzar un truco o conjuro Ninpou de Explorador, puedes lanzar inmediatamente Flor de Fuego Carmesí u Hoja de Viento como acción adicional. Además, tus conjuros Ninpou ignoran la resistencia al daño de fuego, frío y relámpago.\n\nNivel 15: Golpe Final (Final Strike)\n\nComo acción, sacrificas tu propia vitalidad para ejecutar un remate definitivo contra una criatura que puedas ver a 30 pies o menos:\n\nTe desplazas instantáneamente en línea recta hasta un espacio desocupado adyacente al objetivo sin provocar ataques de oportunidad y realizas un único ataque contra él con ventaja: puedes hacer un ataque de arma cuerpo a cuerpo usando Destreza o un ataque de conjuro cuerpo a cuerpo usando Sabiduría (sobrecarga elemental).\n\nSacrificio Vital: Si el ataque impacta, gastas inmediatamente la cantidad de tus Dados de Golpe (d10) disponibles que elijas, hasta un máximo igual a la mitad de tu nivel de Explorador (redondeado hacia arriba: máximo 8 en nivel 15 y 10 en nivel 20).\n\nTiras los Dados de Golpe gastados: tú sufres daño necrótico igual al resultado de esa tirada (este daño no puede reducirse ni evitarse, ignora puntos de golpe temporales y nunca puede reducirte por debajo de 1 punto de golpe), y el objetivo sufre daño adicional igual al triple (×3) del resultado de esos dados (daño de fuerza si atacaste con arma, o de fuego, frío o relámpago a tu elección si atacaste con sobrecarga Ninpou). Este daño adicional no se duplica en caso de impacto crítico.\n\nSi el ataque falla, no gastas Dados de Golpe ni sufres daño.\n\nPuedes ejecutar Golpe Final con éxito una vez por descanso largo.",
    "rasgos_por_nivel": [
      {
        "nivel": 3,
        "nombre": "Maestría de Lanzamiento (Throwing Mastery, Throw Shuriken & Throw Kunai)",
        "descripcion": "Tu adiestramiento con armas shinobi perfecciona tu combate con Destreza:\n\nArsenal Shinobi: Las espadas largas (katanas) adquieren para ti la propiedad sutil (finesse). El dado de daño base de tus dagas y dardos (kunais y shurikens) aumenta a 1d6 (1d8 en el nivel 11), puedes desenfundar un arma arrojadiza sin coste como parte de cada ataque que realices con ella, y tus armas arrojadizas cuentan como mágicas a partir del nivel 6.\n\nLanzar Kunai (Throw Kunai): Una vez por turno, cuando impactas a una criatura con un ataque con arma utilizando Destreza (cuerpo a cuerpo o arrojadiza), puedes encadenar el impacto de un kunai elemental o un corte preciso que inflige 1d6 de daño adicional de fuego, frío, relámpago o perforante (a tu elección; aumenta a 1d8 en el nivel 11)."
      },
      {
        "nivel": 3,
        "nombre": "Entrenamiento Ninpou (Ninpou Training)",
        "descripcion": "Tu disciplina con los sellos manuales potencia tus artes elementales con Sabiduría:\n\nPuedes utilizar tus sellos manuales o cualquier arma arrojadiza como foco de lanzamiento para tus conjuros de Explorador.\n\nCuando lanzas un truco o conjuro Ninpou de Explorador que inflija daño de fuego, frío, relámpago o cortante, añades tu modificador de Sabiduría (mínimo +1) a una tirada de daño de ese conjuro."
      },
      {
        "nivel": 3,
        "nombre": "Desprender Caparazón de Cigarra (Cast-off Cicada Shell)",
        "descripcion": "Cuando una criatura que puedas ver te impacta con una tirada de ataque, puedes usar tu reacción para desvanecerte en un parpadeo dejando un señuelo de madera o caparazón en tu lugar:\n\nEvitas por completo el impacto, sin sufrir el daño ni los efectos adicionales de ese ataque.\n\nTe desplazas inmediatamente hasta 10 pies en línea recta hacia atrás sin provocar ataques de oportunidad.\n\nPuedes usar este rasgo un número de veces igual a tu bonificador de competencia, recuperando todos los usos tras un descanso largo (a partir del nivel 11, recuperas 1 uso al finalizar un descanso corto)."
      },
      {
        "nivel": 7,
        "nombre": "Tatami Invertido (Reverse Tatami)",
        "descripcion": "Como acción adicional, golpeas el suelo para alzar una barrera de tablas o escombros a tu alrededor hasta el inicio de tu siguiente turno:\n\nCada criatura hostil de tamaño Grande o menor situada a 5 pies de ti debe realizar una tirada de salvación de Fuerza (utilizando tu CD de conjuros de Explorador o 8 + tu bonificador de competencia + tu modificador de Destreza, la que sea mayor). Si falla, sufre 2d6 de daño contundente y es empujada 10 pies lejos de ti.\n\nHasta el inicio de tu siguiente turno, las tiradas de ataque a distancia realizadas contra ti tienen desventaja y cuentas con cobertura media (+2 CA) frente a ataques a distancia.\n\nPuedes usar este rasgo un número de veces igual a tu bonificador de competencia, recuperando todos los usos tras un descanso corto o largo."
      },
      {
        "nivel": 7,
        "nombre": "Salto de Sombra y Corte de Niebla (Shadow Jump, Mist Slash & Shadow Slash)",
        "descripcion": "Salto de Sombra (Shadow Jump): Cuando te encuentras en luz tenue, oscuridad o dentro de un área oscurecida (como Nube de Niebla o Técnica de Escape Acuático), puedes usar tu acción adicional para teletransportarte hasta 30 pies a un espacio desocupado que puedas ver bajo las mismas condiciones, obteniendo ventaja en el primer ataque con arma o ataque de conjuro que realices antes del final de tu turno.\n\nCorte de Niebla y Corte de Sombra (Mist Slash & Shadow Slash): Una vez por turno, cuando impactas a una criatura con un ataque con arma utilizando Destreza teniendo ventaja (o tras usar Salto de Sombra en ese mismo turno), el golpe inflige 2d6 de daño cortante o perforante adicional (3d6 en el nivel 15) y el objetivo no puede realizar ataques de oportunidad contra ti hasta el final de tu turno."
      },
      {
        "nivel": 11,
        "nombre": "Lanzar Shuriken Huuma y Lanzar Zeny (Throw Huuma Shuriken & Throw Zeny)",
        "descripcion": "Lanzar Shuriken Huuma (Throw Huuma Shuriken): Como acción, arrojas un gigantesco shuriken de cuatro aspas hacia un punto que puedas ver a 60 pies o menos, donde gira trazando un radio de 10 pies antes de regresar a tu mano. Todas las criaturas hostiles en el área deben realizar una tirada de salvación de Destreza (CD = 8 + tu bonificador de competencia + tu modificador de Destreza), sufriendo 4d8 + tu modificador de Destreza de daño cortante mágico si fallan (5d8 en el nivel 15 y 6d8 en el nivel 18), o la mitad si tienen éxito. Puedes usar este rasgo un número de veces igual a tu bonificador de competencia, recuperando todos los usos tras un descanso corto o largo.\n\nLanzar Zeny (Throw Zeny): Una vez por turno, cuando realizas la acción de Atacar, puedes sustituir uno de tus ataques arrojando exactamente 50 piezas de oro a una criatura que puedas ver a 30 pies o menos. Las monedas impactan automáticamente sin tirada de ataque, ignoran la Clase de Armadura y la resistencia al daño no mágico, e infligen 3d8 de daño contundente mágico (las monedas quedan destruidas o dispersas tras el impacto)."
      },
      {
        "nivel": 11,
        "nombre": "Alma y Sombra Ilusoria (Soul & Illusionary Shadow)",
        "descripcion": "Como acción adicional, despiertas tu energía interior de shinobi durante 1 minuto (puedes usar este rasgo 2 veces por descanso corto o largo, y 3 veces a partir del nivel 17). Mientras Alma permanezca activa:\n\nSombra Ilusoria (Illusionary Shadow): Al activar Alma, aparecen inmediatamente 2 duplicados ilusorios a tu alrededor que funcionan como el conjuro Imagen Múltiple (Mirror Image, sin requerir Concentración).\n\nSenda del Acero (Destreza): Una vez por turno, cuando realizas la acción de Atacar con armas utilizando Destreza, puedes efectuar un ataque adicional con katana o arma arrojadiza como parte de esa misma acción, y puedes activar Lanzar Kunai hasta dos veces por turno (una vez por cada impacto distinto).\n\nSenda del Ninpou (Sabiduría): Cuando utilizas tu acción para lanzar un truco o conjuro Ninpou de Explorador, puedes lanzar inmediatamente Flor de Fuego Carmesí u Hoja de Viento como acción adicional. Además, tus conjuros Ninpou ignoran la resistencia al daño de fuego, frío y relámpago."
      },
      {
        "nivel": 15,
        "nombre": "Golpe Final (Final Strike)",
        "descripcion": "Como acción, sacrificas tu propia vitalidad para ejecutar un remate definitivo contra una criatura que puedas ver a 30 pies o menos:\n\nTe desplazas instantáneamente en línea recta hasta un espacio desocupado adyacente al objetivo sin provocar ataques de oportunidad y realizas un único ataque contra él con ventaja: puedes hacer un ataque de arma cuerpo a cuerpo usando Destreza o un ataque de conjuro cuerpo a cuerpo usando Sabiduría (sobrecarga elemental).\n\nSacrificio Vital: Si el ataque impacta, gastas inmediatamente la cantidad de tus Dados de Golpe (d10) disponibles que elijas, hasta un máximo igual a la mitad de tu nivel de Explorador (redondeado hacia arriba: máximo 8 en nivel 15 y 10 en nivel 20).\n\nTiras los Dados de Golpe gastados: tú sufres daño necrótico igual al resultado de esa tirada (este daño no puede reducirse ni evitarse, ignora puntos de golpe temporales y nunca puede reducirte por debajo de 1 punto de golpe), y el objetivo sufre daño adicional igual al triple (×3) del resultado de esos dados (daño de fuerza si atacaste con arma, o de fuego, frío o relámpago a tu elección si atacaste con sobrecarga Ninpou). Este daño adicional no se duplica en caso de impacto crítico.\n\nSi el ataque falla, no gastas Dados de Golpe ni sufres daño.\n\nPuedes ejecutar Golpe Final con éxito una vez por descanso largo."
      }
    ],
    "conjuros_subclase": {
      "tipo_regla": "artes_ninpou_ocupan_conocidos",
      "nota": "En nivel 3 aprende ambos trucos sin ocupar límite; los conjuros de nivel 1 a 5 son obligatorios y SÍ ocupan conjuros conocidos de Explorador.",
      "lista": [
        {
          "nivel_clase": 3,
          "requisito": "Trucos aprendidos gratis en nivel 3",
          "hechizos": [
            {
              "hechizo_id": 512,
              "nombre": "Flor de Fuego Carmesí (Crimson Fire Blossom)",
              "nivel_hechizo": 0,
              "exclusivo_ro": true
            },
            {
              "hechizo_id": 513,
              "nombre": "Hoja de Viento (Wind Blade)",
              "nivel_hechizo": 0,
              "exclusivo_ro": true
            }
          ]
        },
        {
          "nivel_clase": 3,
          "requisito": "Obligatorio (ocupa conjuro conocido)",
          "hechizos": [
            {
              "hechizo_id": 514,
              "nombre": "Lanza Relámpago de Hielo (Lightning Spear of Ice)",
              "nivel_hechizo": 1,
              "exclusivo_ro": true
            }
          ]
        },
        {
          "nivel_clase": 5,
          "requisito": "Obligatorio (ocupa conjuro conocido)",
          "hechizos": [
            {
              "hechizo_id": 515,
              "nombre": "Técnica de Escape Acuático (Water Escape Technique)",
              "nivel_hechizo": 2,
              "exclusivo_ro": true
            }
          ]
        },
        {
          "nivel_clase": 9,
          "requisito": "Obligatorio (ocupa conjuro conocido)",
          "hechizos": [
            {
              "hechizo_id": 516,
              "nombre": "Choque de Relámpago (Lightning Crash)",
              "nivel_hechizo": 3,
              "exclusivo_ro": true
            }
          ]
        },
        {
          "nivel_clase": 13,
          "requisito": "Obligatorio (ocupa conjuro conocido)",
          "hechizos": [
            {
              "hechizo_id": 517,
              "nombre": "Formación de Fuego de Dragón (Dragon Fire Formation)",
              "nivel_hechizo": 4,
              "exclusivo_ro": true
            }
          ]
        },
        {
          "nivel_clase": 17,
          "requisito": "Obligatorio (ocupa conjuro conocido)",
          "hechizos": [
            {
              "hechizo_id": 518,
              "nombre": "Viento del Norte (North Wind)",
              "nivel_hechizo": 5,
              "exclusivo_ro": true
            }
          ]
        }
      ]
    }
  },
  {
    "id": 9,
    "nombre": "Caballero Soberano",
    "clase_base": "Guerrero",
    "clase_base_id": 8,
    "arquetipo_ro": "Lord Knight (Senda de la Lanza)",
    "nivel_subclase": 3,
    "fuente": "Homebrew RO — Caballero Soberano",
    "homebrew": true,
    "tematica": "Ragnarok Online",
    "descripcion": "Los Caballeros Soberanos son la vanguardia acorazada de las grandes legiones. Entrenados para soportar armaduras pesadas y manipular armas de asta como si fueran plumas, canalizan la fuerza centrífuga en la punta de su lanza para perforar defensas y frenar en seco a las bestias más colosales.\n\nNivel 3: Maestría de Armas de Asta (Spear Mastery)\n\nGuardia de Contragolpe (Auto Counter): Tu fuerza y equilibrio te permiten empuñar armas de asta con las propiedades dos manos o pesada (como la pica, la alabarda o la guja) usando una sola mano, siempre que portes un escudo en la otra mano. Mientras empuñes un arma de asta de esta forma con una sola mano, el arma pierde la propiedad pesada.\n\nTécnica de Perforar (Pierce): Cuando impactas con un arma de asta a una criatura de tamaño Grande o mayor, añades 1d4 de daño adicional del arma. Este dado aumenta a 1d6 en el nivel 10 y a 1d8 en el nivel 18.\n\nNivel 3: Perforación en Espiral (Spiral Pierce)\n\nComo acción, haces girar tu arma de asta a gran velocidad y proyectas un impacto perforante contra una criatura a 10 pies o menos de ti. El objetivo debe realizar una tirada de salvación de Destreza (CD = 8 + tu bonificador de competencia + tu modificador de Fuerza):\n\nFallo: El objetivo recibe daño de fuerza igual a 2 dados de daño de tu arma + tu modificador de Fuerza (sumando el bonificador del arma si es mágica) y su velocidad se reduce a 0 hasta el inicio de tu siguiente turno.\n\nÉxito: El objetivo recibe la mitad del daño y no sufre la reducción de velocidad.\n\nEl daño base escala a 4 dados de arma en el nivel 5, a 6 dados de arma en el nivel 11 y a 8 dados de arma en el nivel 18. Puedes usar este rasgo un número de veces igual a 1 + tu bonificador de competencia, recuperando todos los usos tras un descanso corto o largo. Solo puedes usar este rasgo una vez por acción (pudiendo volver a utilizarlo en el mismo turno mediante Acción Súbita).\n\nNivel 7: Aguantar (Endure)\n\nTienes ventaja en las pruebas de característica y tiradas de salvación para evitar ser derribado, empujado o Aturdido (Stunned), así como en las tiradas de salvación contra los estados Hechizado (Charmed) y Asustado (Frightened). Además, moverte a través de terreno difícil no te cuesta movimiento adicional.\n\nNivel 7: Relajación de Tensión (Tension Relax)\n\nCuando utilizas tu rasgo de Guerrero Tomar Aliento, obtienes los siguientes beneficios:\n\nRecuperas automáticamente el máximo posible del dado (10 + tu nivel de Guerrero).\n\nAñades tu modificador de Constitución a los puntos de golpe recuperados.\n\nSi sufres un efecto que reduzca tus puntos de golpe máximos o tienes al menos un nivel de Agotamiento, eliminas inmediatamente uno de esos efectos.\n\nNivel 10: Blandir Lanza (Brandish Spear)\n\nCuando realizas la acción de Atacar en tu turno, puedes sustituir uno de tus ataques por un barrido en un cono de 15 pies frente a ti. Todas las criaturas en el área deben realizar una tirada de salvación de Fuerza (CD = 8 + tu bonificador de competencia + tu modificador de Fuerza). Si fallan, sufren el daño normal de tu arma + tu modificador de Fuerza y caen Derribadas (Prone); si tienen éxito, sufren la mitad del daño y no caen derribadas.\n\nNivel 10: Maestría en Caballería (Cavalry Mastery)\n\nUna vez por descanso largo, puedes lanzar el conjuro Hallar Corcel (Find Steed) sin gastar espacios de conjuro. La criatura invocada adopta la forma de un ave bípeda no voladora con las estadísticas de un caballo de guerra, salvo que su Clase de Armadura es igual a 12 + tu bonificador de competencia y sus puntos de golpe máximos son iguales a la mitad de tus puntos de golpe máximos.\n\nMientras estés montado, si te desplazas al menos 15 pies en línea recta hacia una criatura de tamaño Grande o menor, puedes saltar sobre ella para continuar tu movimiento sin provocar ataques de oportunidad.\n\nNivel 15: Lanza de Rebote (Spear Boomerang)\n\nSiempre que utilices tu acción para realizar una Perforación en Espiral, puedes usar tu acción adicional para ejecutar otra Perforación en Espiral.\n\nNivel 18: Estocada de Lanza (Spear Stab)\n\nTu dominio sobre Perforación en Espiral alcanza su cúspide:\n\nCuando tiras Iniciativa y no te quedan usos de Perforación en Espiral, recuperas inmediatamente 2 usos.\n\nSi una criatura falla su tirada de salvación de Destreza contra Perforación en Espiral, tiene desventaja en su próxima tirada de salvación de Destreza y puedes elegir empujarla 5 pies lejos de ti.\n\nSi una misma criatura falla tres tiradas de salvación contra Perforación en Espiral en el mismo turno, queda Aturdida (Stunned) hasta el inicio de tu siguiente turno.",
    "rasgos_por_nivel": [
      {
        "nivel": 3,
        "nombre": "Maestría de Armas de Asta (Spear Mastery)",
        "descripcion": "Guardia de Contragolpe (Auto Counter): Tu fuerza y equilibrio te permiten empuñar armas de asta con las propiedades dos manos o pesada (como la pica, la alabarda o la guja) usando una sola mano, siempre que portes un escudo en la otra mano. Mientras empuñes un arma de asta de esta forma con una sola mano, el arma pierde la propiedad pesada.\n\nTécnica de Perforar (Pierce): Cuando impactas con un arma de asta a una criatura de tamaño Grande o mayor, añades 1d4 de daño adicional del arma. Este dado aumenta a 1d6 en el nivel 10 y a 1d8 en el nivel 18."
      },
      {
        "nivel": 3,
        "nombre": "Perforación en Espiral (Spiral Pierce)",
        "descripcion": "Como acción, haces girar tu arma de asta a gran velocidad y proyectas un impacto perforante contra una criatura a 10 pies o menos de ti. El objetivo debe realizar una tirada de salvación de Destreza (CD = 8 + tu bonificador de competencia + tu modificador de Fuerza):\n\nFallo: El objetivo recibe daño de fuerza igual a 2 dados de daño de tu arma + tu modificador de Fuerza (sumando el bonificador del arma si es mágica) y su velocidad se reduce a 0 hasta el inicio de tu siguiente turno.\n\nÉxito: El objetivo recibe la mitad del daño y no sufre la reducción de velocidad.\n\nEl daño base escala a 4 dados de arma en el nivel 5, a 6 dados de arma en el nivel 11 y a 8 dados de arma en el nivel 18. Puedes usar este rasgo un número de veces igual a 1 + tu bonificador de competencia, recuperando todos los usos tras un descanso corto o largo. Solo puedes usar este rasgo una vez por acción (pudiendo volver a utilizarlo en el mismo turno mediante Acción Súbita)."
      },
      {
        "nivel": 7,
        "nombre": "Aguantar (Endure)",
        "descripcion": "Tienes ventaja en las pruebas de característica y tiradas de salvación para evitar ser derribado, empujado o Aturdido (Stunned), así como en las tiradas de salvación contra los estados Hechizado (Charmed) y Asustado (Frightened). Además, moverte a través de terreno difícil no te cuesta movimiento adicional."
      },
      {
        "nivel": 7,
        "nombre": "Relajación de Tensión (Tension Relax)",
        "descripcion": "Cuando utilizas tu rasgo de Guerrero Tomar Aliento, obtienes los siguientes beneficios:\n\nRecuperas automáticamente el máximo posible del dado (10 + tu nivel de Guerrero).\n\nAñades tu modificador de Constitución a los puntos de golpe recuperados.\n\nSi sufres un efecto que reduzca tus puntos de golpe máximos o tienes al menos un nivel de Agotamiento, eliminas inmediatamente uno de esos efectos."
      },
      {
        "nivel": 10,
        "nombre": "Blandir Lanza (Brandish Spear)",
        "descripcion": "Cuando realizas la acción de Atacar en tu turno, puedes sustituir uno de tus ataques por un barrido en un cono de 15 pies frente a ti. Todas las criaturas en el área deben realizar una tirada de salvación de Fuerza (CD = 8 + tu bonificador de competencia + tu modificador de Fuerza). Si fallan, sufren el daño normal de tu arma + tu modificador de Fuerza y caen Derribadas (Prone); si tienen éxito, sufren la mitad del daño y no caen derribadas."
      },
      {
        "nivel": 10,
        "nombre": "Maestría en Caballería (Cavalry Mastery)",
        "descripcion": "Una vez por descanso largo, puedes lanzar el conjuro Hallar Corcel (Find Steed) sin gastar espacios de conjuro. La criatura invocada adopta la forma de un ave bípeda no voladora con las estadísticas de un caballo de guerra, salvo que su Clase de Armadura es igual a 12 + tu bonificador de competencia y sus puntos de golpe máximos son iguales a la mitad de tus puntos de golpe máximos.\n\nMientras estés montado, si te desplazas al menos 15 pies en línea recta hacia una criatura de tamaño Grande o menor, puedes saltar sobre ella para continuar tu movimiento sin provocar ataques de oportunidad."
      },
      {
        "nivel": 15,
        "nombre": "Lanza de Rebote (Spear Boomerang)",
        "descripcion": "Siempre que utilices tu acción para realizar una Perforación en Espiral, puedes usar tu acción adicional para ejecutar otra Perforación en Espiral."
      },
      {
        "nivel": 18,
        "nombre": "Estocada de Lanza (Spear Stab)",
        "descripcion": "Tu dominio sobre Perforación en Espiral alcanza su cúspide:\n\nCuando tiras Iniciativa y no te quedan usos de Perforación en Espiral, recuperas inmediatamente 2 usos.\n\nSi una criatura falla su tirada de salvación de Destreza contra Perforación en Espiral, tiene desventaja en su próxima tirada de salvación de Destreza y puedes elegir empujarla 5 pies lejos de ti.\n\nSi una misma criatura falla tres tiradas de salvación contra Perforación en Espiral en el mismo turno, queda Aturdida (Stunned) hasta el inicio de tu siguiente turno."
      }
    ],
    "conjuros_subclase": {
      "tipo_regla": "rasgo_innato_nivel_10",
      "lista": [
        {
          "nivel_clase": 10,
          "hechizos": [
            {
              "hechizo_id": 113,
              "nombre": "Encontrar Corcel",
              "nivel_hechizo": 2,
              "exclusivo_ro": false
            }
          ],
          "nota": "1 vez por descanso largo sin gastar espacio de conjuro (forma de ave bípeda no voladora / Peco Peco)."
        }
      ]
    }
  },
  {
    "id": 10,
    "nombre": "Pistolero",
    "clase_base": "Guerrero",
    "clase_base_id": 8,
    "arquetipo_ro": "Gunslinger",
    "nivel_subclase": 3,
    "fuente": "Homebrew RO — Pistolero",
    "homebrew": true,
    "tematica": "Ragnarok Online",
    "descripcion": "Los Pistoleros reemplazan la espada y el arco por el estruendo de la pólvora y dos pistolas gemelas. Entrenados para disparar a quemarropa sin perder la compostura, encadenan ráfagas vertiginosas, desvían ataques con pasos calculados y confían su suerte al giro de una moneda antes de vaciar ambos tambores en mitad de la refriega.\n\nNivel 3: Acción Simple (Single Action)\n\nTu adiestramiento con armas de fuego define tu estilo de combate a dos manos:\n\nCompetencia y Equipo: Obtienes competencia con armas de fuego y con herramientas de manitas (o herramientas de herrero, a tu elección) para fabricar munición y mantener tus armas.\n\nPistolas de Duelo: Puedes combatir empuñando una pistola de duelo en cada mano. Cada pistola es un arma a distancia con las propiedades ligera y munición, inflige 1d6 de daño perforante, tiene un alcance base de 30/90 pies y cuenta con un Tambor de 6 disparos. Estas pistolas no tienen la propiedad Recarga (Loading) de las ballestas, por lo que puedes efectuar todos los ataques que te permita tu rasgo Ataque Adicional mientras queden balas en el tambor.\n\nDisparo Doble: Cuando realizas la acción de Atacar disparando con una pistola, puedes disparar tu segunda pistola como acción adicional (no sumas tu modificador de Destreza al daño de este disparo secundario hasta el nivel 7).\n\nRecarga de Tambores: Cuando el tambor de una pistola llega a 0 disparos, debes recargarlo para volver a disparar con ella. Puedes recargar ambos tambores a la vez sin necesitar una mano libre gastando tu acción adicional o sustituyendo uno de tus ataques durante la acción de Atacar.\n\nNivel 3: Ojo de Serpiente (Snake's Eye)\n\nTu vista y postura se adaptan a cualquier arma de fuego que empuñes:\n\nEl alcance normal de cualquier arma de fuego que uses aumenta en 15 pies y su alcance largo aumenta en 30 pies (por ejemplo, tus pistolas de duelo pasan a tener un alcance efectivo de 45/120 pies).\n\nEstar a 5 pies de una criatura hostil no te impone desventaja en tus tiradas de ataque a distancia con armas de fuego.\n\nNivel 3: Lanzar Moneda (Flip the Coin)\n\nMantienes una reserva de Monedas igual a 1 + tu bonificador de competencia, las cuales recuperas al finalizar un descanso corto o largo. Además, una vez por turno, cuando obtienes un impacto crítico o reduces a 0 puntos de golpe a una criatura hostil con un arma de fuego, lanzas una moneda al aire y recuperas 1 Moneda (sin superar tu máximo).\n\nPuedes gastar tus Monedas en las siguientes técnicas (solo puedes aplicar una opción de Moneda por cada ataque):\n\nRáfaga Rápida (Rapid Shower): Una vez por turno, cuando impactas a una criatura con un ataque de pistola, gastas 1 Moneda y consumes 2 balas adicionales de ese tambor para descargar una ráfaga inmediata sobre el mismo objetivo. La ráfaga impacta automáticamente e inflige 1d8 de daño perforante adicional (2d8 en nivel 10 y 3d8 en nivel 15). Este daño no añade tu modificador de Destreza ni bonificadores de dotes como Tirador de Primera, y no se duplica si el disparo original fue crítico.\n\nAumentar Precisión (Increasing Accuracy): Como acción adicional, gastas 1 Moneda para agudizar tu puntería durante 1 minuto (termina si quedas incapacitado). Mientras permanezca activo, obtienes un bonificador de +1 a todas tus tiradas de ataque con armas de fuego e ignoras la cobertura media (y la cobertura tres cuartos a partir del nivel 10).\n\nArrojar Moneda (Fling): Cuando impactas a una criatura con un ataque de arma de fuego, gastas 1 Moneda para arrojarla hacia su punto débil y rebotar el disparo sobre ella, reduciendo la Clase de Armadura del objetivo en -1 hasta el inicio de tu siguiente turno. A partir del nivel 10, el objetivo tampoco puede realizar reacciones hasta el inicio de tu siguiente turno.\n\nNivel 7: Acción en Cadena (Chain Action)\n\nTu cadencia con ambas pistolas se vuelve instintiva:\n\nAhora sumas tu modificador de Destreza al daño del disparo realizado con tu segunda pistola mediante tu acción adicional.\n\nUna vez por turno, cuando impactas a una criatura con un ataque de pistola durante tu acción de Atacar, efectúas de inmediato un disparo reflejo adicional contra ese mismo objetivo (consumiendo 1 bala). Este disparo impacta automáticamente e inflige 1d8 de daño perforante (sin sumar tu modificador de Destreza ni bonificadores de dotes como Tirador de Primera, y no se duplica en críticos).\n\nNivel 7: Ajuste (Adjustment)\n\nCuando una criatura te toma como objetivo de una tirada de ataque, puedes usar tu reacción y gastar 1 Moneda para añadir tu bonificador de competencia a tu CA contra ese ataque, pudiendo provocar que falle. Si el ataque falla, puedes desplazarte de inmediato hasta 10 pies sin provocar ataques de oportunidad.\n\nNivel 7: Desesperado (Desperado)\n\nComo acción, gastas 1 Moneda y consumes 6 balas en total (repartidas entre ambas pistolas) para girar sobre ti mismo desatando una tormenta de plomo en un radio de 15 pies centrado en ti. Todas las criaturas hostiles en el área deben realizar una tirada de salvación de Destreza (CD = 8 + tu bonificador de competencia + tu modificador de Destreza):\n\nFallo: Sufren 5d8 + tu modificador de Destreza de daño perforante (6d8 en nivel 10, 7d8 en nivel 15 y 8d8 en nivel 18).\n\nÉxito: Sufren la mitad del daño.\n\nA Quemarropa: Las criaturas situadas a 5 pies de ti tienen desventaja en esta tirada de salvación.\n\nNivel 10: Bala Mágica (Magical Bullet)\n\nSuperas los límites mecánicos de tus armas de fuego:\n\nSin Recarga: Tus pistolas pierden el requisito de tambor y recarga; recargas de forma fluida en pleno movimiento sin gastar acciones, acciones adicionales ni ataques, y tus rasgos dejan de consumir balas de tambor.\n\nMunición Arcana: Todos tus disparos con armas de fuego cuentan como mágicos para superar resistencias e inmunidades. Además, mientras tengas activo Aumentar Precisión, puedes elegir que el daño de tus disparos (incluyendo Ráfaga Rápida, Desesperado y Ojo de Buey) sea daño de fuerza en lugar de perforante.\n\nNivel 10: Ojo de Buey (Bull's Eye)\n\nUna vez por turno, cuando realizas la acción de Atacar con tus armas de fuego, puedes sustituir uno de tus ataques y gastar 2 Monedas para ejecutar un tiro de precisión letal contra una criatura dentro de tu alcance normal:\n\nRealizas la tirada de ataque con ventaja. Si impactas, el disparo inflige 2d8 de daño adicional (3d8 en nivel 15 y 4d8 en nivel 18).\n\nDesarmar (Disarm): Si el ataque impacta, el objetivo debe superar una tirada de salvación de Constitución (CD = 8 + tu bonificador de competencia + tu modificador de Destreza) o soltar un arma, escudo o foco de lanzamiento que sostenga (a tu elección); si no utiliza equipamiento o no puede soltarlo, pierde sus reacciones hasta el inicio de tu siguiente turno y tiene desventaja en su próxima tirada de ataque.\n\nNivel 15: Acción Triple (Triple Action)\n\nTus ataques con armas de fuego logran un impacto crítico con un resultado de 19 o 20 en el d20.\n\nSiempre que utilices tu acción para ejecutar Desesperado, puedes realizar inmediatamente un ataque con pistola como acción adicional (el cual puede activar Ráfaga Rápida).\n\nCuando tiras iniciativa y no te quedan Monedas, recuperas inmediatamente 2 Monedas.\n\nNivel 18: Fiebre de Ametralladora (Gatling Fever)\n\nComo acción adicional, plantas firmemente tu postura para controlar un volumen de fuego inhumano durante 1 minuto (una vez por descanso largo).\n\nBeneficios:\n\nActivas automáticamente Aumentar Precisión sin gastar Monedas, manteniéndola activa durante todo el minuto.\n\nLa primera vez que actives Ráfaga Rápida en cada uno de tus turnos no consume Monedas.\n\nTu rasgo Acción en Cadena dispara dos balas adicionales (2d8) en lugar de una.\n\nPenalizaciones:\n\nPara soportar el retroceso constante, tu velocidad de movimiento se reduce a 10 pies.\n\nMientras permanezcas en este estado, no puedes realizar reacciones (impidiéndote usar Ajuste o ataques de oportunidad) ni utilizar Ojo de Buey ni Desesperado.\n\nPuedes terminar el estado voluntariamente al inicio de cualquiera de tus turnos como acción adicional.",
    "rasgos_por_nivel": [
      {
        "nivel": 3,
        "nombre": "Acción Simple (Single Action)",
        "descripcion": "Tu adiestramiento con armas de fuego define tu estilo de combate a dos manos:\n\nCompetencia y Equipo: Obtienes competencia con armas de fuego y con herramientas de manitas (o herramientas de herrero, a tu elección) para fabricar munición y mantener tus armas.\n\nPistolas de Duelo: Puedes combatir empuñando una pistola de duelo en cada mano. Cada pistola es un arma a distancia con las propiedades ligera y munición, inflige 1d6 de daño perforante, tiene un alcance base de 30/90 pies y cuenta con un Tambor de 6 disparos. Estas pistolas no tienen la propiedad Recarga (Loading) de las ballestas, por lo que puedes efectuar todos los ataques que te permita tu rasgo Ataque Adicional mientras queden balas en el tambor.\n\nDisparo Doble: Cuando realizas la acción de Atacar disparando con una pistola, puedes disparar tu segunda pistola como acción adicional (no sumas tu modificador de Destreza al daño de este disparo secundario hasta el nivel 7).\n\nRecarga de Tambores: Cuando el tambor de una pistola llega a 0 disparos, debes recargarlo para volver a disparar con ella. Puedes recargar ambos tambores a la vez sin necesitar una mano libre gastando tu acción adicional o sustituyendo uno de tus ataques durante la acción de Atacar."
      },
      {
        "nivel": 3,
        "nombre": "Ojo de Serpiente (Snake's Eye)",
        "descripcion": "Tu vista y postura se adaptan a cualquier arma de fuego que empuñes:\n\nEl alcance normal de cualquier arma de fuego que uses aumenta en 15 pies y su alcance largo aumenta en 30 pies (por ejemplo, tus pistolas de duelo pasan a tener un alcance efectivo de 45/120 pies).\n\nEstar a 5 pies de una criatura hostil no te impone desventaja en tus tiradas de ataque a distancia con armas de fuego."
      },
      {
        "nivel": 3,
        "nombre": "Lanzar Moneda (Flip the Coin)",
        "descripcion": "Mantienes una reserva de Monedas igual a 1 + tu bonificador de competencia, las cuales recuperas al finalizar un descanso corto o largo. Además, una vez por turno, cuando obtienes un impacto crítico o reduces a 0 puntos de golpe a una criatura hostil con un arma de fuego, lanzas una moneda al aire y recuperas 1 Moneda (sin superar tu máximo).\n\nPuedes gastar tus Monedas en las siguientes técnicas (solo puedes aplicar una opción de Moneda por cada ataque):\n\nRáfaga Rápida (Rapid Shower): Una vez por turno, cuando impactas a una criatura con un ataque de pistola, gastas 1 Moneda y consumes 2 balas adicionales de ese tambor para descargar una ráfaga inmediata sobre el mismo objetivo. La ráfaga impacta automáticamente e inflige 1d8 de daño perforante adicional (2d8 en nivel 10 y 3d8 en nivel 15). Este daño no añade tu modificador de Destreza ni bonificadores de dotes como Tirador de Primera, y no se duplica si el disparo original fue crítico.\n\nAumentar Precisión (Increasing Accuracy): Como acción adicional, gastas 1 Moneda para agudizar tu puntería durante 1 minuto (termina si quedas incapacitado). Mientras permanezca activo, obtienes un bonificador de +1 a todas tus tiradas de ataque con armas de fuego e ignoras la cobertura media (y la cobertura tres cuartos a partir del nivel 10).\n\nArrojar Moneda (Fling): Cuando impactas a una criatura con un ataque de arma de fuego, gastas 1 Moneda para arrojarla hacia su punto débil y rebotar el disparo sobre ella, reduciendo la Clase de Armadura del objetivo en -1 hasta el inicio de tu siguiente turno. A partir del nivel 10, el objetivo tampoco puede realizar reacciones hasta el inicio de tu siguiente turno."
      },
      {
        "nivel": 7,
        "nombre": "Acción en Cadena (Chain Action)",
        "descripcion": "Tu cadencia con ambas pistolas se vuelve instintiva:\n\nAhora sumas tu modificador de Destreza al daño del disparo realizado con tu segunda pistola mediante tu acción adicional.\n\nUna vez por turno, cuando impactas a una criatura con un ataque de pistola durante tu acción de Atacar, efectúas de inmediato un disparo reflejo adicional contra ese mismo objetivo (consumiendo 1 bala). Este disparo impacta automáticamente e inflige 1d8 de daño perforante (sin sumar tu modificador de Destreza ni bonificadores de dotes como Tirador de Primera, y no se duplica en críticos)."
      },
      {
        "nivel": 7,
        "nombre": "Ajuste (Adjustment)",
        "descripcion": "Cuando una criatura te toma como objetivo de una tirada de ataque, puedes usar tu reacción y gastar 1 Moneda para añadir tu bonificador de competencia a tu CA contra ese ataque, pudiendo provocar que falle. Si el ataque falla, puedes desplazarte de inmediato hasta 10 pies sin provocar ataques de oportunidad."
      },
      {
        "nivel": 7,
        "nombre": "Desesperado (Desperado)",
        "descripcion": "Como acción, gastas 1 Moneda y consumes 6 balas en total (repartidas entre ambas pistolas) para girar sobre ti mismo desatando una tormenta de plomo en un radio de 15 pies centrado en ti. Todas las criaturas hostiles en el área deben realizar una tirada de salvación de Destreza (CD = 8 + tu bonificador de competencia + tu modificador de Destreza):\n\nFallo: Sufren 5d8 + tu modificador de Destreza de daño perforante (6d8 en nivel 10, 7d8 en nivel 15 y 8d8 en nivel 18).\n\nÉxito: Sufren la mitad del daño.\n\nA Quemarropa: Las criaturas situadas a 5 pies de ti tienen desventaja en esta tirada de salvación."
      },
      {
        "nivel": 10,
        "nombre": "Bala Mágica (Magical Bullet)",
        "descripcion": "Superas los límites mecánicos de tus armas de fuego:\n\nSin Recarga: Tus pistolas pierden el requisito de tambor y recarga; recargas de forma fluida en pleno movimiento sin gastar acciones, acciones adicionales ni ataques, y tus rasgos dejan de consumir balas de tambor.\n\nMunición Arcana: Todos tus disparos con armas de fuego cuentan como mágicos para superar resistencias e inmunidades. Además, mientras tengas activo Aumentar Precisión, puedes elegir que el daño de tus disparos (incluyendo Ráfaga Rápida, Desesperado y Ojo de Buey) sea daño de fuerza en lugar de perforante."
      },
      {
        "nivel": 10,
        "nombre": "Ojo de Buey (Bull's Eye)",
        "descripcion": "Una vez por turno, cuando realizas la acción de Atacar con tus armas de fuego, puedes sustituir uno de tus ataques y gastar 2 Monedas para ejecutar un tiro de precisión letal contra una criatura dentro de tu alcance normal:\n\nRealizas la tirada de ataque con ventaja. Si impactas, el disparo inflige 2d8 de daño adicional (3d8 en nivel 15 y 4d8 en nivel 18).\n\nDesarmar (Disarm): Si el ataque impacta, el objetivo debe superar una tirada de salvación de Constitución (CD = 8 + tu bonificador de competencia + tu modificador de Destreza) o soltar un arma, escudo o foco de lanzamiento que sostenga (a tu elección); si no utiliza equipamiento o no puede soltarlo, pierde sus reacciones hasta el inicio de tu siguiente turno y tiene desventaja en su próxima tirada de ataque."
      },
      {
        "nivel": 15,
        "nombre": "Acción Triple (Triple Action)",
        "descripcion": "Tus ataques con armas de fuego logran un impacto crítico con un resultado de 19 o 20 en el d20.\n\nSiempre que utilices tu acción para ejecutar Desesperado, puedes realizar inmediatamente un ataque con pistola como acción adicional (el cual puede activar Ráfaga Rápida).\n\nCuando tiras iniciativa y no te quedan Monedas, recuperas inmediatamente 2 Monedas."
      },
      {
        "nivel": 18,
        "nombre": "Fiebre de Ametralladora (Gatling Fever)",
        "descripcion": "Como acción adicional, plantas firmemente tu postura para controlar un volumen de fuego inhumano durante 1 minuto (una vez por descanso largo).\n\nBeneficios:\n\nActivas automáticamente Aumentar Precisión sin gastar Monedas, manteniéndola activa durante todo el minuto.\n\nLa primera vez que actives Ráfaga Rápida en cada uno de tus turnos no consume Monedas.\n\nTu rasgo Acción en Cadena dispara dos balas adicionales (2d8) en lugar de una.\n\nPenalizaciones:\n\nPara soportar el retroceso constante, tu velocidad de movimiento se reduce a 10 pies.\n\nMientras permanezcas en este estado, no puedes realizar reacciones (impidiéndote usar Ajuste o ataques de oportunidad) ni utilizar Ojo de Buey ni Desesperado.\n\nPuedes terminar el estado voluntariamente al inicio de cualquiera de tus turnos como acción adicional."
      }
    ],
    "conjuros_subclase": null,
    "arma_arquetipo": {
      "nombre": "Pistola de Duelo (Pistolero)",
      "dano": "1d6 perforante",
      "alcance_base": "30/90 pies",
      "alcance_con_ojo_serpiente": "45/120 pies",
      "tambor": 6,
      "propiedades": "A distancia, Ligera, Munición, Tambor (6 disparos; sin propiedad Recarga de ballestas; sin límite de tambor desde nivel 10)"
    }
  },
  {
    "id": 11,
    "nombre": "Señor de la Hoja",
    "clase_base": "Guerrero",
    "clase_base_id": 8,
    "arquetipo_ro": "Lord Knight (Senda del Mandoble)",
    "nivel_subclase": 3,
    "fuente": "Homebrew RO — Señor de la Hoja",
    "homebrew": true,
    "tematica": "Ragnarok Online",
    "descripcion": "Los Señores de la Hoja abandonan el escudo para empuñar un mandoble con ambas manos, convirtiendo la velocidad y la presión constante en su única muralla. Cargan para romper formaciones enemigas, acorralan a sus presas contra los muros y, cuando el combate exige cruzar el último límite, entregan su propia vitalidad al Frenesí.\n\nNivel 3: Aceleración a Dos Manos (Two-Hand Quicken)\n\nTodos los rasgos de este arquetipo requieren que empuñes una espada pesada o una espada con la propiedad versátil usada con ambas manos (como un espadón o una espada larga a dos manos).\n\nComo acción adicional, entras en estado de Aceleración a Dos Manos durante 1 minuto (termina si dejas de empuñar tu espada a dos manos o quedas incapacitado). Mientras permanezca activo:\n\nCadencia Implacable: Cuando realizas la acción de Atacar en tu turno con tu espada a dos manos, puedes realizar un ataque cuerpo a cuerpo adicional con ella como acción adicional.\n\nHoja de Aura (Aura Blade): Tus ataques con la espada cuentan como mágicos para superar resistencias e inmunidades, y cada impacto inflige daño de fuerza adicional igual a la mitad de tu bonificador de competencia (redondeado hacia arriba).\n\nPuedes activar este rasgo un número de veces igual a tu bonificador de competencia, y recuperas todos los usos al finalizar un descanso corto o largo.\n\nNivel 7: Parada y Contragolpe (Parrying & Auto Counter)\n\nParada (Parrying): Cuando una criatura te impacta con un ataque cuerpo a cuerpo mientras empuñas tu espada a dos manos, puedes usar tu reacción para añadir tu bonificador de competencia a tu CA contra ese ataque, pudiendo provocar que falle.\n\nContragolpe (Auto Counter): Si logras hacer fallar un ataque mediante Parada, puedes realizar de inmediato un ataque cuerpo a cuerpo con tu espada contra el atacante como parte de esa misma reacción. Tienes ventaja en esta tirada de ataque y, si impactas, el golpe se convierte automáticamente en un impacto crítico. Puedes usar Contragolpe un número de veces igual a tu bonificador de competencia, recuperando todos los usos tras un descanso corto o largo.\n\nNivel 7: Ataque de Carga (Charge Attack)\n\nUna vez por turno, cuando realizas la acción de Atacar con tu espada a dos manos, puedes sustituir uno de tus ataques por un Ataque de Carga:\n\nEliges una criatura que puedas ver a una distancia de entre 10 y 30 pies en línea recta sin obstáculos sólidos intermedios. Te desplazas instantáneamente hasta quedar adyacente al objetivo (sin consumir tu velocidad de movimiento ni provocar ataques de oportunidad) y realizas un ataque cuerpo a cuerpo con tu espada.\n\nSi impactas, el ataque inflige 1d6 de daño adicional por cada 10 pies completos recorridos (máximo 3d6 a 30 pies). Además, si el objetivo es de tamaño Enorme o menor, debe superar una tirada de salvación de Fuerza (CD = 8 + tu bonificador de competencia + tu modificador de Fuerza) o ser empujado 15 pies en línea recta lejos de ti.\n\nSi al ser empujado choca contra una pared, pilar u obstáculo sólido, detiene su empuje, sufre 2d6 de daño contundente adicional y cae Derribado (Prone).\n\nPuedes usar este rasgo un número de veces igual a tu bonificador de competencia, recuperando todos los usos tras un descanso corto o largo.\n\nNivel 10: Concentración (Concentration)\n\nMientras estés bajo los efectos de Aceleración a Dos Manos o de Frenesí, obtienes los siguientes beneficios defensivos:\n\nAñades tu modificador de Constitución (mínimo +1) a todas tus tiradas de salvación de Inteligencia, Sabiduría y Carisma.\n\nTienes ventaja en las tiradas de salvación para evitar o terminar los estados Hechizado (Charmed), Asustado (Frightened), Paralizado (Paralyzed) y Aturdido (Stunned).\n\nNo puedes ser empujado, atraído ni Derribado contra tu voluntad por efectos no mágicos, y tienes ventaja en las pruebas de característica y tiradas de salvación contra efectos mágicos que intenten moverte o derribarte.\n\nNivel 10: Golpe de Bolos (Bowling Bash)\n\nUna vez por turno, cuando realizas la acción de Atacar con tu espada a dos manos, puedes sustituir uno de tus ataques por un Golpe de Bolos:\n\nRealizas un ataque cuerpo a cuerpo con tu espada. Si impactas, infliges el daño normal del arma más 2d6 de daño adicional (3d6 en el nivel 15) y, si el objetivo es de tamaño Enorme o menor, debe superar una tirada de salvación de Fuerza (CD = 8 + tu bonificador de competencia + tu modificador de Fuerza) o ser empujado 10 pies en la dirección que elijas.\n\nRebote contra Muro: Si el objetivo es empujado contra una pared, pilar u obstáculo sólido —o si ya se encontraba adyacente a uno detrás de él al recibir el golpe—, recibe automáticamente un segundo impacto inmediato por el daño normal de tu arma + tu modificador de Fuerza + el daño de Hoja de Aura (si está activa).\n\nEfecto Dominó: Si el objetivo es empujado hacia el espacio de otra criatura, se detiene adyacente a ella, ambas sufren daño contundente igual a los dados de daño de tu arma + tu modificador de Fuerza, y la segunda criatura debe superar la misma tirada de salvación de Fuerza o caer Derribada (Prone).\n\nPuedes usar este rasgo un número de veces igual a tu bonificador de competencia, recuperando todos los usos tras un descanso corto o largo.\n\nNivel 15: Maestría del Mandoble (Two-Hand Sword Mastery)\n\nAceleración Permanente: Ya no consumes usos para activar Aceleración a Dos Manos; el estado permanece activo de forma continua siempre que empuñes tu espada a dos manos (junto con Hoja de Aura y Concentración).\n\nFilo Crítico: Tus ataques con espadas a dos manos logran un impacto crítico con un resultado de 19 o 20 en el d20.\n\nParada Arcana: Puedes usar Parada también contra ataques a distancia con armas y tiradas de ataque de conjuros (pudiendo encadenar Contragolpe si el atacante está a 5 pies).\n\nRáfaga de Bolos: Se elimina el límite de una vez por turno de Golpe de Bolos, permitiéndote sustituir múltiples ataques mientras dispongas de usos.\n\nNivel 18: Frenesí (Berserk / Frenzy)\n\nComo acción adicional mientras empuñas una espada a dos manos, entras en estado de Frenesí durante 1 minuto. Una vez utilizado, no puedes volver a activarlo hasta finalizar un descanso largo.\n\nBeneficios:\n\nRecuperas todos tus puntos de golpe perdidos (volviendo a tus puntos de golpe máximos) y obtienes puntos de golpe temporales iguales a tus puntos de golpe máximos.\n\nTu velocidad aumenta en 20 pies e ignoras todo terreno difícil, mágico o no mágico.\n\nUna vez por turno, cuando realizas la acción de Atacar con tu espada a dos manos, efectúas un ataque adicional como parte de esa misma acción (independiente del ataque de acción adicional de Aceleración a Dos Manos).\n\nTus dos primeras tiradas de ataque cuerpo a cuerpo con la espada a dos manos en cada uno de tus turnos tienen ventaja.\n\nEres inmune a los estados Hechizado, Asustado, Paralizado y Aturdido, y tienes ventaja en todas las tiradas de salvación contra conjuros y efectos mágicos.\n\nNo caes inconsciente al llegar a 0 puntos de golpe (sigues realizando tiradas de salvación contra la muerte al sufrir daño en 0 PG, pero permaneces de pie hasta que el Frenesí termine; si acumulas tres fallos, mueres al concluir el estado).\n\nPenalizaciones:\n\nTodas las tiradas de ataque realizadas contra ti tienen ventaja.\n\nMente Desatada: Mientras dure Frenesí, no puedes utilizar ninguna habilidad activa de clase ni de arquetipo (incluyendo Acción Súbita, Tomar Aliento, Parada, Contragolpe, Ataque de Carga y Golpe de Bolos), ni lanzar conjuros o usar objetos consumibles.\n\nNo puedes recuperar puntos de golpe de ninguna forma ni ganar puntos de golpe temporales adicionales.\n\nAl inicio de cada uno de tus turnos pierdes 15 puntos de golpe (descontados primero de los puntos de golpe temporales, sin poder reducirse ni evitarse).\n\nEl estado termina tras 1 minuto o como acción adicional cuando no queden criaturas hostiles visibles. Al concluir, pierdes todos los puntos de golpe temporales restantes, tus puntos de golpe actuales se reducen a la mitad de tu máximo si superaban ese valor y sufres 1 nivel de Agotamiento.",
    "rasgos_por_nivel": [
      {
        "nivel": 3,
        "nombre": "Aceleración a Dos Manos (Two-Hand Quicken)",
        "descripcion": "Todos los rasgos de este arquetipo requieren que empuñes una espada pesada o una espada con la propiedad versátil usada con ambas manos (como un espadón o una espada larga a dos manos).\n\nComo acción adicional, entras en estado de Aceleración a Dos Manos durante 1 minuto (termina si dejas de empuñar tu espada a dos manos o quedas incapacitado). Mientras permanezca activo:\n\nCadencia Implacable: Cuando realizas la acción de Atacar en tu turno con tu espada a dos manos, puedes realizar un ataque cuerpo a cuerpo adicional con ella como acción adicional.\n\nHoja de Aura (Aura Blade): Tus ataques con la espada cuentan como mágicos para superar resistencias e inmunidades, y cada impacto inflige daño de fuerza adicional igual a la mitad de tu bonificador de competencia (redondeado hacia arriba).\n\nPuedes activar este rasgo un número de veces igual a tu bonificador de competencia, y recuperas todos los usos al finalizar un descanso corto o largo."
      },
      {
        "nivel": 7,
        "nombre": "Parada y Contragolpe (Parrying & Auto Counter)",
        "descripcion": "Parada (Parrying): Cuando una criatura te impacta con un ataque cuerpo a cuerpo mientras empuñas tu espada a dos manos, puedes usar tu reacción para añadir tu bonificador de competencia a tu CA contra ese ataque, pudiendo provocar que falle.\n\nContragolpe (Auto Counter): Si logras hacer fallar un ataque mediante Parada, puedes realizar de inmediato un ataque cuerpo a cuerpo con tu espada contra el atacante como parte de esa misma reacción. Tienes ventaja en esta tirada de ataque y, si impactas, el golpe se convierte automáticamente en un impacto crítico. Puedes usar Contragolpe un número de veces igual a tu bonificador de competencia, recuperando todos los usos tras un descanso corto o largo."
      },
      {
        "nivel": 7,
        "nombre": "Ataque de Carga (Charge Attack)",
        "descripcion": "Una vez por turno, cuando realizas la acción de Atacar con tu espada a dos manos, puedes sustituir uno de tus ataques por un Ataque de Carga:\n\nEliges una criatura que puedas ver a una distancia de entre 10 y 30 pies en línea recta sin obstáculos sólidos intermedios. Te desplazas instantáneamente hasta quedar adyacente al objetivo (sin consumir tu velocidad de movimiento ni provocar ataques de oportunidad) y realizas un ataque cuerpo a cuerpo con tu espada.\n\nSi impactas, el ataque inflige 1d6 de daño adicional por cada 10 pies completos recorridos (máximo 3d6 a 30 pies). Además, si el objetivo es de tamaño Enorme o menor, debe superar una tirada de salvación de Fuerza (CD = 8 + tu bonificador de competencia + tu modificador de Fuerza) o ser empujado 15 pies en línea recta lejos de ti.\n\nSi al ser empujado choca contra una pared, pilar u obstáculo sólido, detiene su empuje, sufre 2d6 de daño contundente adicional y cae Derribado (Prone).\n\nPuedes usar este rasgo un número de veces igual a tu bonificador de competencia, recuperando todos los usos tras un descanso corto o largo."
      },
      {
        "nivel": 10,
        "nombre": "Concentración (Concentration)",
        "descripcion": "Mientras estés bajo los efectos de Aceleración a Dos Manos o de Frenesí, obtienes los siguientes beneficios defensivos:\n\nAñades tu modificador de Constitución (mínimo +1) a todas tus tiradas de salvación de Inteligencia, Sabiduría y Carisma.\n\nTienes ventaja en las tiradas de salvación para evitar o terminar los estados Hechizado (Charmed), Asustado (Frightened), Paralizado (Paralyzed) y Aturdido (Stunned).\n\nNo puedes ser empujado, atraído ni Derribado contra tu voluntad por efectos no mágicos, y tienes ventaja en las pruebas de característica y tiradas de salvación contra efectos mágicos que intenten moverte o derribarte."
      },
      {
        "nivel": 10,
        "nombre": "Golpe de Bolos (Bowling Bash)",
        "descripcion": "Una vez por turno, cuando realizas la acción de Atacar con tu espada a dos manos, puedes sustituir uno de tus ataques por un Golpe de Bolos:\n\nRealizas un ataque cuerpo a cuerpo con tu espada. Si impactas, infliges el daño normal del arma más 2d6 de daño adicional (3d6 en el nivel 15) y, si el objetivo es de tamaño Enorme o menor, debe superar una tirada de salvación de Fuerza (CD = 8 + tu bonificador de competencia + tu modificador de Fuerza) o ser empujado 10 pies en la dirección que elijas.\n\nRebote contra Muro: Si el objetivo es empujado contra una pared, pilar u obstáculo sólido —o si ya se encontraba adyacente a uno detrás de él al recibir el golpe—, recibe automáticamente un segundo impacto inmediato por el daño normal de tu arma + tu modificador de Fuerza + el daño de Hoja de Aura (si está activa).\n\nEfecto Dominó: Si el objetivo es empujado hacia el espacio de otra criatura, se detiene adyacente a ella, ambas sufren daño contundente igual a los dados de daño de tu arma + tu modificador de Fuerza, y la segunda criatura debe superar la misma tirada de salvación de Fuerza o caer Derribada (Prone).\n\nPuedes usar este rasgo un número de veces igual a tu bonificador de competencia, recuperando todos los usos tras un descanso corto o largo."
      },
      {
        "nivel": 15,
        "nombre": "Maestría del Mandoble (Two-Hand Sword Mastery)",
        "descripcion": "Aceleración Permanente: Ya no consumes usos para activar Aceleración a Dos Manos; el estado permanece activo de forma continua siempre que empuñes tu espada a dos manos (junto con Hoja de Aura y Concentración).\n\nFilo Crítico: Tus ataques con espadas a dos manos logran un impacto crítico con un resultado de 19 o 20 en el d20.\n\nParada Arcana: Puedes usar Parada también contra ataques a distancia con armas y tiradas de ataque de conjuros (pudiendo encadenar Contragolpe si el atacante está a 5 pies).\n\nRáfaga de Bolos: Se elimina el límite de una vez por turno de Golpe de Bolos, permitiéndote sustituir múltiples ataques mientras dispongas de usos."
      },
      {
        "nivel": 18,
        "nombre": "Frenesí (Berserk / Frenzy)",
        "descripcion": "Como acción adicional mientras empuñas una espada a dos manos, entras en estado de Frenesí durante 1 minuto. Una vez utilizado, no puedes volver a activarlo hasta finalizar un descanso largo.\n\nBeneficios:\n\nRecuperas todos tus puntos de golpe perdidos (volviendo a tus puntos de golpe máximos) y obtienes puntos de golpe temporales iguales a tus puntos de golpe máximos.\n\nTu velocidad aumenta en 20 pies e ignoras todo terreno difícil, mágico o no mágico.\n\nUna vez por turno, cuando realizas la acción de Atacar con tu espada a dos manos, efectúas un ataque adicional como parte de esa misma acción (independiente del ataque de acción adicional de Aceleración a Dos Manos).\n\nTus dos primeras tiradas de ataque cuerpo a cuerpo con la espada a dos manos en cada uno de tus turnos tienen ventaja.\n\nEres inmune a los estados Hechizado, Asustado, Paralizado y Aturdido, y tienes ventaja en todas las tiradas de salvación contra conjuros y efectos mágicos.\n\nNo caes inconsciente al llegar a 0 puntos de golpe (sigues realizando tiradas de salvación contra la muerte al sufrir daño en 0 PG, pero permaneces de pie hasta que el Frenesí termine; si acumulas tres fallos, mueres al concluir el estado).\n\nPenalizaciones:\n\nTodas las tiradas de ataque realizadas contra ti tienen ventaja.\n\nMente Desatada: Mientras dure Frenesí, no puedes utilizar ninguna habilidad activa de clase ni de arquetipo (incluyendo Acción Súbita, Tomar Aliento, Parada, Contragolpe, Ataque de Carga y Golpe de Bolos), ni lanzar conjuros o usar objetos consumibles.\n\nNo puedes recuperar puntos de golpe de ninguna forma ni ganar puntos de golpe temporales adicionales.\n\nAl inicio de cada uno de tus turnos pierdes 15 puntos de golpe (descontados primero de los puntos de golpe temporales, sin poder reducirse ni evitarse).\n\nEl estado termina tras 1 minuto o como acción adicional cuando no queden criaturas hostiles visibles. Al concluir, pierdes todos los puntos de golpe temporales restantes, tus puntos de golpe actuales se reducen a la mitad de tu máximo si superaban ese valor y sufres 1 nivel de Agotamiento."
      }
    ],
    "conjuros_subclase": null
  },
  {
    "id": 12,
    "nombre": "Escuela de Alta Magia",
    "clase_base": "Mago",
    "clase_base_id": 10,
    "arquetipo_ro": "Wizard / High Wizard",
    "nivel_subclase": 2,
    "fuente": "Homebrew RO — Escuela de Alta Magia",
    "homebrew": true,
    "tematica": "Ragnarok Online",
    "descripcion": "Los magos de la Escuela de Alta Magia dedican su vida al estudio puro de la destrucción elemental y el dominio absoluto del campo de batalla. A diferencia de los eruditos de la Escuela del Profesor, estos archimagos desprecian el combate cuerpo a cuerpo: analizan las debilidades elementales de sus enemigos, levantan barreras efímeras para resistir asaltos y descargan tormentas, pilares de fuego y campos gravitacionales capaces de alterar el curso entero de una batalla.\n\nCánones de Alta Magia (Grimorio Obligatorio)\n\nAl unirte a esta escuela en el nivel 2, tu formación exige comprometer una parte fija de tu repertorio arcano con las artes elementales clásicas:\n\nTrucos Elementales (Obligatorio): El truco exclusivo Rayo Voltaico (Lightning Bolt) pasa a formar parte de tu lista de conjuros de Mago. Debes conocer en todo momento al menos dos de los tres trucos elementales de la tabla, los cuales cuentan contra tu límite normal de trucos conocidos (si al alcanzar el nivel 2 no cumples este requisito, debes reemplazar inmediatamente uno o dos de tus trucos actuales por los que te falten).\n\nConjuros de Nivel (Elección Obligatoria): Todos los conjuros exclusivos indicados en la tabla pasan a formar parte de tu lista de conjuros de Mago. Al alcanzar cada nivel de Mago indicado en la tabla, eliges uno de los conjuros de esa fila y lo añades gratuitamente a tu libro de conjuros; debes mantenerlo siempre preparado al finalizar cada descanso largo, y cuenta contra tu límite normal de conjuros preparados. (El conjuro no elegido de cada par puede aprenderse más adelante de forma normal al subir de nivel o mediante pergaminos).\n\nNivel de Mago | Conjuros de Alta Magia | Requisito\n2.º (Trucos) | Descarga de Fuego (Fire Bolt), Rayo de Escarcha (Cold Bolt), Rayo Voltaico (Lightning Bolt — exclusivo) | Conocer al menos 2 (ocupan trucos conocidos)\n2.º (Nv. 1) | Zambullida Helada (Frost Diver — exclusivo) o Púa de Tierra (Earth Spike — exclusivo) | Elegir 1 obligatorio (ocupa preparación)\n3.º (Nv. 2) | Ciénaga (Quagmire — exclusivo) o Nova de Escarcha (Frost Nova — exclusivo) | Elegir 1 obligatorio (ocupa preparación)\n5.º (Nv. 3) | Trueno de Júpiter (Jupitel Thunder — exclusivo) o Impulso Celestial (Heaven's Drive — exclusivo) | Elegir 1 obligatorio (ocupa preparación)\n7.º (Nv. 4) | Bola de Agua (Water Ball — exclusivo) o Pilar de Fuego (Fire Pillar — exclusivo) | Elegir 1 obligatorio (ocupa preparación)\n9.º (Nv. 5) | Ráfaga de Tormenta (Storm Gust — exclusivo) o Volcán de Napalm (Napalm Vulcan — exclusivo) | Elegir 1 obligatorio (ocupa preparación)\n11.º (Nv. 6) | Señor de Bermellón (Lord of Vermillion — exclusivo) o Muro de Hielo (Wall of Ice) | Elegir 1 obligatorio (ocupa preparación)\n17.º (Nv. 9) | Tromba de Meteoros (Meteor Storm) | Obligatorio (ocupa preparación)\n\nNivel 2: Manto de Energía (Energy Coat)\n\nAprendes a convertir tu reserva arcana en una cubierta defensiva de emergencia. Cuando sufres daño, puedes usar tu reacción y gastar un espacio de conjuro de nivel 1 o superior para reducir el daño recibido en 1d8 por cada nivel del espacio gastado + tu modificador de Inteligencia.\n\nNivel 2: Vista y Propiedad del Monstruo (Sight & Monster Property)\n\nComo acción adicional, invocas una pequeña llama orbital a tu alrededor que arde hasta el final de tu turno, otorgándote dos beneficios inmediatos:\n\nVista (Sight): Revelas a todas las criaturas y objetos invisibles situados a 15 pies o menos de ti (30 pies en el nivel 6 y 60 pies en el nivel 14). Hasta el final de tu turno, esas criaturas pierden los beneficios de la invisibilidad mientras permanezcan dentro de tu alcance.\n\nPropiedad del Monstruo (Monster Property): Eliges una criatura que puedas ver a 60 pies o menos; descubres de inmediato todas sus vulnerabilidades, resistencias e inmunidades a daño, así como si posee Resistencia Mágica.\n\nPuedes usar este rasgo un número de veces igual a tu bonificador de competencia, recuperando todos los usos tras un descanso largo.\n\nNivel 6: Amplificar Poder Mágico (Amplify Magic Power)\n\nComo acción adicional, concentras toda tu energía arcana en el siguiente conjuro de Mago de nivel 1 o superior que lances antes del final de este turno (siempre que inflija daño de ácido, frío, fuego, fuerza, relámpago o trueno):\n\nPostura Inmóvil: Solo puedes activar este rasgo si aún no te has movido en este turno, y al usarlo tu velocidad se reduce a 0 hasta el final de tu turno.\n\nSobrecarga Arcana: En una única tirada de daño de ese conjuro (o repartidos entre los impactos dirigidos a un mismo objetivo si el conjuro genera múltiples impactos, como Trueno de Júpiter o Bola de Agua), tratas una cantidad de dados de daño igual a tu bonificador de competencia (sin superar el total de dados del conjuro) como si hubieran obtenido su valor máximo en lugar de tirarlos.\n\nEjemplo práctico: En nivel 11 (bonificador de competencia +4), al amplificar Señor de Bermellón (9d8), en lugar de tirar 9d8, tiras solo 5d8 y sumas 32 fijos por los 4 dados maximizados.\n\nPuedes usar este rasgo un número de veces igual a tu bonificador de competencia, recuperando todos los usos tras un descanso largo.\n\nNivel 6: Muro de Seguridad (Safety Wall)\n\nComo acción, conjuras un pilar de luz azulada en una casilla de 5 × 5 pies que puedas ver a 30 pies o menos durante 1 minuto (sin requerir Concentración; solo puedes mantener un Muro de Seguridad activo a la vez):\n\nMientras una criatura de tamaño Mediano o menor permanezca dentro de esa casilla, la barrera anula por completo las primeras 2 tiradas de ataque cuerpo a cuerpo que impacten contra ella (3 ataques en el nivel 10 y 4 ataques en el nivel 14), evitando todo el daño y cualquier efecto asociado a esos golpes. Al absorber su último golpe, la barrera se desvanece.\n\nLímites tácticos: El muro bloquea únicamente tiradas de ataque cuerpo a cuerpo (armas, golpes desarmados y ataques de conjuro cuerpo a cuerpo). No protege contra ataques a distancia, conjuros de área o tiradas de salvación, ni contra maniobras sin tirada de ataque como Agarrar (Grapple) o Empujar (Shove). Si la criatura abandona la casilla o es sacada de ella a la fuerza, pierde la protección (aunque la barrera permanece en esa casilla hasta agotarse o expirar).\n\nPuedes usar este rasgo 2 veces por descanso corto o largo.\n\nNivel 10: Drenaje de Alma (Soul Drain)\n\nCuando reduces a 0 puntos de golpe a una criatura hostil de Valor de Desafío 1/2 o superior mediante un conjuro de Mago de nivel 1 o superior, absorbes un remanente de su energía vital:\n\nObtienes puntos de golpe temporales iguales a tu bonificador de competencia + tu modificador de Inteligencia.\n\nPuedes recuperar inmediatamente un espacio de conjuro gastado de nivel 1 o 2. Esta recuperación de espacio solo puede activarse una vez por conjuro lanzado (aunque un área derrote a varios enemigos) y hasta 2 veces por descanso largo (3 veces a partir del nivel 17).\n\nNivel 10: Ganbantein\n\nComo acción, trazas una runa de borrado sobre un punto que puedas ver a 60 pies o menos, limpiando un cuadrado de 15 × 15 pies (3 × 3 casillas) sobre el suelo:\n\nCualquier conjuro persistente de área, trampa mágica, muro o zona de terreno conjurado de nivel 4 o inferior (como Telaraña, Ciénaga, Muro de Fuego, Pilar de Fuego, Nube Aniquiladora o Protector de Tierra) queda disipado al instante dentro de ese cuadrado (si el efecto es mayor, solo se elimina la sección dentro del cuadrado, abriendo una brecha segura).\n\nPor cada efecto de nivel 5 o superior en el área, realiza una prueba de Inteligencia (CD = 10 + nivel del conjuro); si tienes éxito, su sección dentro del cuadrado desaparece. Ganbantein no afecta a conjuros o mejoras aplicados directamente sobre criaturas.\n\nPuedes usar este rasgo 2 veces por descanso corto o largo.\n\nNivel 14: Campo Gravitacional (Gravitation Field)\n\nComo acción, desatas una zona de gravedad aplastante en un radio de 20 pies (30 pies de altura) centrada en un punto que puedas ver a 60 pies o menos (Concentración, hasta 1 minuto).\n\nAplastamiento Constante: La velocidad de toda criatura dentro del área se reduce a la mitad. Cuando una criatura entra en el área por primera vez en un turno o comienza su turno en ella, sufre automáticamente daño de fuerza igual a 3 × tu bonificador de competencia (15 en nivel 14, 18 en nivel 17; sin tirada de ataque ni salvación, e ignorando la resistencia al daño de fuerza).\n\nAtracción al Suelo: Además, cada vez que una criatura sufre este daño debe superar una tirada de salvación de Fuerza contra tu CD de conjuros o caer Derribada (Prone). Si la criatura estaba volando y falla la salvación, se desploma de inmediato hasta el suelo (sufriendo el daño por caída correspondiente) y no puede despegar ni volar mientras permanezca dentro del campo.\n\nAnclaje del Lanzador: Mientras mantengas la Concentración en Campo Gravitacional, tu velocidad es 0 y no puedes realizar reacciones (no puedes usar Escudo, Contramagia ni Manto de Energía). Puedes terminar el efecto voluntariamente en cualquier momento sin gastar acciones.\n\nPuedes usar este rasgo una vez por descanso largo, o volver a activarlo gastando un espacio de conjuro de nivel 6 o superior.",
    "rasgos_por_nivel": [
      {
        "nivel": 2,
        "nombre": "Manto de Energía (Energy Coat)",
        "descripcion": "Aprendes a convertir tu reserva arcana en una cubierta defensiva de emergencia. Cuando sufres daño, puedes usar tu reacción y gastar un espacio de conjuro de nivel 1 o superior para reducir el daño recibido en 1d8 por cada nivel del espacio gastado + tu modificador de Inteligencia."
      },
      {
        "nivel": 2,
        "nombre": "Vista y Propiedad del Monstruo (Sight & Monster Property)",
        "descripcion": "Como acción adicional, invocas una pequeña llama orbital a tu alrededor que arde hasta el final de tu turno, otorgándote dos beneficios inmediatos:\n\nVista (Sight): Revelas a todas las criaturas y objetos invisibles situados a 15 pies o menos de ti (30 pies en el nivel 6 y 60 pies en el nivel 14). Hasta el final de tu turno, esas criaturas pierden los beneficios de la invisibilidad mientras permanezcan dentro de tu alcance.\n\nPropiedad del Monstruo (Monster Property): Eliges una criatura que puedas ver a 60 pies o menos; descubres de inmediato todas sus vulnerabilidades, resistencias e inmunidades a daño, así como si posee Resistencia Mágica.\n\nPuedes usar este rasgo un número de veces igual a tu bonificador de competencia, recuperando todos los usos tras un descanso largo."
      },
      {
        "nivel": 6,
        "nombre": "Amplificar Poder Mágico (Amplify Magic Power)",
        "descripcion": "Como acción adicional, concentras toda tu energía arcana en el siguiente conjuro de Mago de nivel 1 o superior que lances antes del final de este turno (siempre que inflija daño de ácido, frío, fuego, fuerza, relámpago o trueno):\n\nPostura Inmóvil: Solo puedes activar este rasgo si aún no te has movido en este turno, y al usarlo tu velocidad se reduce a 0 hasta el final de tu turno.\n\nSobrecarga Arcana: En una única tirada de daño de ese conjuro (o repartidos entre los impactos dirigidos a un mismo objetivo si el conjuro genera múltiples impactos, como Trueno de Júpiter o Bola de Agua), tratas una cantidad de dados de daño igual a tu bonificador de competencia (sin superar el total de dados del conjuro) como si hubieran obtenido su valor máximo en lugar de tirarlos.\n\nEjemplo práctico: En nivel 11 (bonificador de competencia +4), al amplificar Señor de Bermellón (9d8), en lugar de tirar 9d8, tiras solo 5d8 y sumas 32 fijos por los 4 dados maximizados.\n\nPuedes usar este rasgo un número de veces igual a tu bonificador de competencia, recuperando todos los usos tras un descanso largo."
      },
      {
        "nivel": 6,
        "nombre": "Muro de Seguridad (Safety Wall)",
        "descripcion": "Como acción, conjuras un pilar de luz azulada en una casilla de 5 × 5 pies que puedas ver a 30 pies o menos durante 1 minuto (sin requerir Concentración; solo puedes mantener un Muro de Seguridad activo a la vez):\n\nMientras una criatura de tamaño Mediano o menor permanezca dentro de esa casilla, la barrera anula por completo las primeras 2 tiradas de ataque cuerpo a cuerpo que impacten contra ella (3 ataques en el nivel 10 y 4 ataques en el nivel 14), evitando todo el daño y cualquier efecto asociado a esos golpes. Al absorber su último golpe, la barrera se desvanece.\n\nLímites tácticos: El muro bloquea únicamente tiradas de ataque cuerpo a cuerpo (armas, golpes desarmados y ataques de conjuro cuerpo a cuerpo). No protege contra ataques a distancia, conjuros de área o tiradas de salvación, ni contra maniobras sin tirada de ataque como Agarrar (Grapple) o Empujar (Shove). Si la criatura abandona la casilla o es sacada de ella a la fuerza, pierde la protección (aunque la barrera permanece en esa casilla hasta agotarse o expirar).\n\nPuedes usar este rasgo 2 veces por descanso corto o largo."
      },
      {
        "nivel": 10,
        "nombre": "Drenaje de Alma (Soul Drain)",
        "descripcion": "Cuando reduces a 0 puntos de golpe a una criatura hostil de Valor de Desafío 1/2 o superior mediante un conjuro de Mago de nivel 1 o superior, absorbes un remanente de su energía vital:\n\nObtienes puntos de golpe temporales iguales a tu bonificador de competencia + tu modificador de Inteligencia.\n\nPuedes recuperar inmediatamente un espacio de conjuro gastado de nivel 1 o 2. Esta recuperación de espacio solo puede activarse una vez por conjuro lanzado (aunque un área derrote a varios enemigos) y hasta 2 veces por descanso largo (3 veces a partir del nivel 17)."
      },
      {
        "nivel": 10,
        "nombre": "Ganbantein",
        "descripcion": "Como acción, trazas una runa de borrado sobre un punto que puedas ver a 60 pies o menos, limpiando un cuadrado de 15 × 15 pies (3 × 3 casillas) sobre el suelo:\n\nCualquier conjuro persistente de área, trampa mágica, muro o zona de terreno conjurado de nivel 4 o inferior (como Telaraña, Ciénaga, Muro de Fuego, Pilar de Fuego, Nube Aniquiladora o Protector de Tierra) queda disipado al instante dentro de ese cuadrado (si el efecto es mayor, solo se elimina la sección dentro del cuadrado, abriendo una brecha segura).\n\nPor cada efecto de nivel 5 o superior en el área, realiza una prueba de Inteligencia (CD = 10 + nivel del conjuro); si tienes éxito, su sección dentro del cuadrado desaparece. Ganbantein no afecta a conjuros o mejoras aplicados directamente sobre criaturas.\n\nPuedes usar este rasgo 2 veces por descanso corto o largo."
      },
      {
        "nivel": 14,
        "nombre": "Campo Gravitacional (Gravitation Field)",
        "descripcion": "Como acción, desatas una zona de gravedad aplastante en un radio de 20 pies (30 pies de altura) centrada en un punto que puedas ver a 60 pies o menos (Concentración, hasta 1 minuto).\n\nAplastamiento Constante: La velocidad de toda criatura dentro del área se reduce a la mitad. Cuando una criatura entra en el área por primera vez en un turno o comienza su turno en ella, sufre automáticamente daño de fuerza igual a 3 × tu bonificador de competencia (15 en nivel 14, 18 en nivel 17; sin tirada de ataque ni salvación, e ignorando la resistencia al daño de fuerza).\n\nAtracción al Suelo: Además, cada vez que una criatura sufre este daño debe superar una tirada de salvación de Fuerza contra tu CD de conjuros o caer Derribada (Prone). Si la criatura estaba volando y falla la salvación, se desploma de inmediato hasta el suelo (sufriendo el daño por caída correspondiente) y no puede despegar ni volar mientras permanezca dentro del campo.\n\nAnclaje del Lanzador: Mientras mantengas la Concentración en Campo Gravitacional, tu velocidad es 0 y no puedes realizar reacciones (no puedes usar Escudo, Contramagia ni Manto de Energía). Puedes terminar el efecto voluntariamente en cualquier momento sin gastar acciones.\n\nPuedes usar este rasgo una vez por descanso largo, o volver a activarlo gastando un espacio de conjuro de nivel 6 o superior."
      }
    ],
    "conjuros_subclase": {
      "tipo_regla": "canones_alta_magia_ocupan_preparacion",
      "nota": "Debes conocer al menos 2 de los 3 trucos elementales (cuentan contra tu límite). En cada nivel indicado eliges 1 conjuro obligatorio que se añade gratis a tu libro y debe mantenerse siempre preparado (ocupa límite de preparación).",
      "lista": [
        {
          "nivel_clase": 2,
          "requisito": "Conocer al menos 2 (ocupan trucos conocidos)",
          "hechizos": [
            {
              "hechizo_id": 6,
              "nombre": "Descarga de Fuego",
              "nivel_hechizo": 0,
              "exclusivo_ro": false
            },
            {
              "hechizo_id": 20,
              "nombre": "Rayo de Escarcha",
              "nivel_hechizo": 0,
              "exclusivo_ro": false
            },
            {
              "hechizo_id": 519,
              "nombre": "Rayo Voltaico (Lightning Bolt)",
              "nivel_hechizo": 0,
              "exclusivo_ro": true
            }
          ]
        },
        {
          "nivel_clase": 2,
          "requisito": "Elegir 1 obligatorio (ocupa preparación)",
          "hechizos": [
            {
              "hechizo_id": 520,
              "nombre": "Zambullida Helada (Frost Diver)",
              "nivel_hechizo": 1,
              "exclusivo_ro": true
            },
            {
              "hechizo_id": 521,
              "nombre": "Púa de Tierra (Earth Spike)",
              "nivel_hechizo": 1,
              "exclusivo_ro": true
            }
          ]
        },
        {
          "nivel_clase": 3,
          "requisito": "Elegir 1 obligatorio (ocupa preparación)",
          "hechizos": [
            {
              "hechizo_id": 522,
              "nombre": "Ciénaga (Quagmire)",
              "nivel_hechizo": 2,
              "exclusivo_ro": true
            },
            {
              "hechizo_id": 523,
              "nombre": "Nova de Escarcha (Frost Nova)",
              "nivel_hechizo": 2,
              "exclusivo_ro": true
            }
          ]
        },
        {
          "nivel_clase": 5,
          "requisito": "Elegir 1 obligatorio (ocupa preparación)",
          "hechizos": [
            {
              "hechizo_id": 524,
              "nombre": "Trueno de Júpiter (Jupitel Thunder)",
              "nivel_hechizo": 3,
              "exclusivo_ro": true
            },
            {
              "hechizo_id": 525,
              "nombre": "Impulso Celestial (Heaven's Drive)",
              "nivel_hechizo": 3,
              "exclusivo_ro": true
            }
          ]
        },
        {
          "nivel_clase": 7,
          "requisito": "Elegir 1 obligatorio (ocupa preparación)",
          "hechizos": [
            {
              "hechizo_id": 526,
              "nombre": "Bola de Agua (Water Ball)",
              "nivel_hechizo": 4,
              "exclusivo_ro": true
            },
            {
              "hechizo_id": 527,
              "nombre": "Pilar de Fuego (Fire Pillar)",
              "nivel_hechizo": 4,
              "exclusivo_ro": true
            }
          ]
        },
        {
          "nivel_clase": 9,
          "requisito": "Elegir 1 obligatorio (ocupa preparación)",
          "hechizos": [
            {
              "hechizo_id": 528,
              "nombre": "Ráfaga de Tormenta (Storm Gust)",
              "nivel_hechizo": 5,
              "exclusivo_ro": true
            },
            {
              "hechizo_id": 529,
              "nombre": "Volcán de Napalm (Napalm Vulcan)",
              "nivel_hechizo": 5,
              "exclusivo_ro": true
            }
          ]
        },
        {
          "nivel_clase": 11,
          "requisito": "Elegir 1 obligatorio (ocupa preparación)",
          "hechizos": [
            {
              "hechizo_id": 530,
              "nombre": "Señor de Bermellón (Lord of Vermillion)",
              "nivel_hechizo": 6,
              "exclusivo_ro": true
            },
            {
              "hechizo_id": 299,
              "nombre": "Muro de Hielo",
              "nivel_hechizo": 6,
              "exclusivo_ro": false
            }
          ]
        },
        {
          "nivel_clase": 17,
          "requisito": "Obligatorio (ocupa preparación)",
          "hechizos": [
            {
              "hechizo_id": 360,
              "nombre": "Tromba de Meteoritos",
              "nivel_hechizo": 9,
              "exclusivo_ro": false
            }
          ]
        }
      ]
    }
  },
  {
    "id": 13,
    "nombre": "Escuela del Profesor",
    "clase_base": "Mago",
    "clase_base_id": 10,
    "arquetipo_ro": "Sage / Professor",
    "nivel_subclase": 2,
    "fuente": "Homebrew RO — Escuela del Profesor",
    "homebrew": true,
    "tematica": "Ragnarok Online",
    "descripcion": "Los magos de la Escuela del Profesor estudian la estructura misma del tejido arcano para manipular las leyes del campo de batalla. A diferencia de los evocadores que buscan destruir desde la distancia, estos eruditos dominan la antimagia, anulan conjuros enemigos en pleno vuelo, redistribuyen su propia energía arcana entre aliados y convierten su grimorio en un arma canalizadora capaz de descargar torrentes elementales a quemarropa.\n\nConjuros del Grimorio (Tesis Arcana)\n\nAl unirte a esta escuela en el nivel 2, tu formación académica exige comprometer una parte fija de tu repertorio arcano:\n\nTrucos Elementales: El truco exclusivo Rayo Voltaico (Lightning Bolt) pasa a formar parte de tu lista de conjuros de Mago. Debes conocer en todo momento al menos dos de los tres trucos elementales de la tabla, los cuales cuentan contra tu límite normal de trucos conocidos (si al alcanzar el nivel 2 no cumples este requisito, debes reemplazar inmediatamente uno o dos de tus trucos actuales por los que te falten).\n\nConjuros de Nivel: Al alcanzar los niveles de Mago indicados en la tabla, añades automáticamente estos conjuros a tu libro de conjuros de forma gratuita. Debes mantenerlos siempre preparados al finalizar cada descanso largo, y cuentan contra tu límite normal de conjuros preparados.\n\nNivel de Mago | Conjuros de la Tesis Arcana | Requisito\n2.º (Trucos) | Descarga de Fuego (Fire Bolt), Rayo de Escarcha (Cold Bolt / Ray of Frost), Rayo Voltaico (Lightning Bolt — exclusivo) | Conocer al menos 2 (cuentan contra tu límite de trucos)\n2.º | Nube de Niebla (Wall of Fog) | Preparación obligatoria\n3.º | Telaraña (Spider Web) | Preparación obligatoria\n5.º | Contramagia (Spell Breaker), Disipar Magia (Dispell) | Preparación obligatoria\n7.º | Protector de Tierra (Land Protector — exclusivo) | Preparación obligatoria\n\nNivel 2: Libro Avanzado (Advanced Book)\n\nTu dominio práctico de la teoría arcana convierte tu grimorio en una herramienta de combate y defensa:\n\nObtienes competencia en Conocimiento Arcano (si ya la posees, ganas pericia y duplicas tu bonificador de competencia en esa habilidad).\n\nPuedes empuñar tu libro de conjuros como un arma cuerpo a cuerpo (cuenta como arma sencilla, inflige 1d6 de daño contundente mágico y utilizas tu modificador de Inteligencia para sus tiradas de ataque y de daño).\n\nMientras sostengas tu libro de conjuros y no lleves armadura ni escudo, tu Clase de Armadura es igual a 13 + tu modificador de Destreza.\n\nNivel 2: Hechizo Automático (Auto Spell)\n\nUna vez por turno, cuando impactas a una criatura con un ataque cuerpo a cuerpo usando tu libro de conjuros, puedes canalizar de inmediato uno de los trucos elementales de tu Tesis Arcana que conozcas (Descarga de Fuego, Rayo de Escarcha o Rayo Voltaico) contra ese mismo objetivo como parte del ataque. El truco impacta automáticamente sin necesidad de tirada de ataque (si el golpe del libro fue un impacto crítico, los dados de daño del truco no se duplican).\n\nNivel 2: Lanzamiento Libre (Free Cast)\n\nCuando impactas con tu libro de conjuros o lanzas un conjuro de Mago de nivel 1 o superior en tu turno, puedes desplazarte hasta 10 pies sin provocar ataques de oportunidad hasta el final de tu turno.\n\nNivel 6: Rompehechizos (Spell Breaker)\n\nCuando interrumpes con éxito un conjuro con Contramagia o terminas al menos un efecto mágico sobre una criatura hostil con Disipar Magia, el lanzador del conjuro interrumpido o la criatura afectada sufre 1d6 de daño de fuerza por cada nivel del conjuro anulado, y tú obtienes puntos de golpe temporales iguales al daño infligido.\n\nNivel 6: Doble Lanzamiento (Double Casting)\n\nCuando activas Hechizo Automático con tu libro de conjuros o impactas a una criatura con uno de los trucos elementales de tu Tesis Arcana (Descarga de Fuego, Rayo de Escarcha o Rayo Voltaico), puedes desencadenar inmediatamente un segundo truco elemental distinto que conozcas de entre esos tres contra el mismo objetivo. Este segundo truco impacta automáticamente e inflige únicamente 1 dado base de su daño (sin escalar por nivel), aplicando también su efecto secundario si corresponde.\n\nPuedes usar este rasgo un número de veces igual a tu bonificador de competencia, recuperando todos los usos tras un descanso corto o largo.\n\nNivel 10: Conversión de Salud (Health Conversion)\n\nComo acción adicional, puedes sacrificar tu propia vitalidad para recuperar un espacio de conjuro gastado de nivel 1 a 3 (hasta nivel 4 a partir del nivel 14). Al hacerlo, sufres daño necrótico igual a 2d6 por cada nivel del espacio recuperado; este daño no puede reducirse ni evitarse de ninguna forma, ignora puntos de golpe temporales y reduce tus puntos de golpe máximos en la misma cantidad hasta finalizar un descanso largo.\n\nPuedes usar este rasgo 2 veces por descanso largo (3 veces a partir del nivel 17).\n\nNivel 10: Cambio de Alma (Soul Change)\n\nComo acción, tocas a una criatura aliada lanzadora de conjuros y gastas uno de tus espacios de conjuro de nivel 1 a 4; el aliado recupera inmediatamente un espacio de conjuro gastado de ese mismo nivel (siempre que su clase posea espacios de ese nivel).\n\nPuedes usar este rasgo un número de veces igual a tu bonificador de competencia, recuperando todos los usos tras un descanso largo.\n\nNivel 14: Rompemente (Mind Breaker)\n\nComo acción adicional, eliges a una criatura que puedas ver a 60 pies o menos para sobrecargar su flujo arcano hasta el final de su siguiente turno (una criatura hostil puede realizar una tirada de salvación de Inteligencia contra tu CD de conjuros para evitar el efecto; una criatura aliada puede fallarla voluntariamente). Mientras permanezca afectada, la criatura tiene desventaja en sus tiradas de salvación contra conjuros, pero el siguiente conjuro que lance inflige 3d8 de daño adicional (del mismo tipo que el conjuro) a uno de sus objetivos.\n\nPuedes usar este rasgo un número de veces igual a tu bonificador de competencia, recuperando todos los usos tras un descanso largo.\n\nNivel 14: Dominio de Campo (Land Protector Mastery)\n\nTu control sobre Protector de Tierra alcanza su máxima expresión:\n\nPuedes lanzar Protector de Tierra una vez por descanso largo sin gastar un espacio de conjuro.\n\nMientras mantengas la Concentración en Protector de Tierra, tienes ventaja en las tiradas de salvación de Constitución realizadas para mantener la Concentración.\n\nUna vez por descanso largo, cuando una criatura que puedas ver lanza un conjuro que genere un área de efecto sobre el suelo a 60 pies o menos de ti, puedes usar tu reacción para lanzar Protector de Tierra (gastando un espacio de conjuro o tu uso gratuito) antes de que el conjuro enemigo se resuelva, anulando su efecto dentro de la zona protegida.",
    "rasgos_por_nivel": [
      {
        "nivel": 2,
        "nombre": "Libro Avanzado (Advanced Book)",
        "descripcion": "Tu dominio práctico de la teoría arcana convierte tu grimorio en una herramienta de combate y defensa:\n\nObtienes competencia en Conocimiento Arcano (si ya la posees, ganas pericia y duplicas tu bonificador de competencia en esa habilidad).\n\nPuedes empuñar tu libro de conjuros como un arma cuerpo a cuerpo (cuenta como arma sencilla, inflige 1d6 de daño contundente mágico y utilizas tu modificador de Inteligencia para sus tiradas de ataque y de daño).\n\nMientras sostengas tu libro de conjuros y no lleves armadura ni escudo, tu Clase de Armadura es igual a 13 + tu modificador de Destreza."
      },
      {
        "nivel": 2,
        "nombre": "Hechizo Automático (Auto Spell)",
        "descripcion": "Una vez por turno, cuando impactas a una criatura con un ataque cuerpo a cuerpo usando tu libro de conjuros, puedes canalizar de inmediato uno de los trucos elementales de tu Tesis Arcana que conozcas (Descarga de Fuego, Rayo de Escarcha o Rayo Voltaico) contra ese mismo objetivo como parte del ataque. El truco impacta automáticamente sin necesidad de tirada de ataque (si el golpe del libro fue un impacto crítico, los dados de daño del truco no se duplican)."
      },
      {
        "nivel": 2,
        "nombre": "Lanzamiento Libre (Free Cast)",
        "descripcion": "Cuando impactas con tu libro de conjuros o lanzas un conjuro de Mago de nivel 1 o superior en tu turno, puedes desplazarte hasta 10 pies sin provocar ataques de oportunidad hasta el final de tu turno."
      },
      {
        "nivel": 6,
        "nombre": "Rompehechizos (Spell Breaker)",
        "descripcion": "Cuando interrumpes con éxito un conjuro con Contramagia o terminas al menos un efecto mágico sobre una criatura hostil con Disipar Magia, el lanzador del conjuro interrumpido o la criatura afectada sufre 1d6 de daño de fuerza por cada nivel del conjuro anulado, y tú obtienes puntos de golpe temporales iguales al daño infligido."
      },
      {
        "nivel": 6,
        "nombre": "Doble Lanzamiento (Double Casting)",
        "descripcion": "Cuando activas Hechizo Automático con tu libro de conjuros o impactas a una criatura con uno de los trucos elementales de tu Tesis Arcana (Descarga de Fuego, Rayo de Escarcha o Rayo Voltaico), puedes desencadenar inmediatamente un segundo truco elemental distinto que conozcas de entre esos tres contra el mismo objetivo. Este segundo truco impacta automáticamente e inflige únicamente 1 dado base de su daño (sin escalar por nivel), aplicando también su efecto secundario si corresponde.\n\nPuedes usar este rasgo un número de veces igual a tu bonificador de competencia, recuperando todos los usos tras un descanso corto o largo."
      },
      {
        "nivel": 10,
        "nombre": "Conversión de Salud (Health Conversion)",
        "descripcion": "Como acción adicional, puedes sacrificar tu propia vitalidad para recuperar un espacio de conjuro gastado de nivel 1 a 3 (hasta nivel 4 a partir del nivel 14). Al hacerlo, sufres daño necrótico igual a 2d6 por cada nivel del espacio recuperado; este daño no puede reducirse ni evitarse de ninguna forma, ignora puntos de golpe temporales y reduce tus puntos de golpe máximos en la misma cantidad hasta finalizar un descanso largo.\n\nPuedes usar este rasgo 2 veces por descanso largo (3 veces a partir del nivel 17)."
      },
      {
        "nivel": 10,
        "nombre": "Cambio de Alma (Soul Change)",
        "descripcion": "Como acción, tocas a una criatura aliada lanzadora de conjuros y gastas uno de tus espacios de conjuro de nivel 1 a 4; el aliado recupera inmediatamente un espacio de conjuro gastado de ese mismo nivel (siempre que su clase posea espacios de ese nivel).\n\nPuedes usar este rasgo un número de veces igual a tu bonificador de competencia, recuperando todos los usos tras un descanso largo."
      },
      {
        "nivel": 14,
        "nombre": "Rompemente (Mind Breaker)",
        "descripcion": "Como acción adicional, eliges a una criatura que puedas ver a 60 pies o menos para sobrecargar su flujo arcano hasta el final de su siguiente turno (una criatura hostil puede realizar una tirada de salvación de Inteligencia contra tu CD de conjuros para evitar el efecto; una criatura aliada puede fallarla voluntariamente). Mientras permanezca afectada, la criatura tiene desventaja en sus tiradas de salvación contra conjuros, pero el siguiente conjuro que lance inflige 3d8 de daño adicional (del mismo tipo que el conjuro) a uno de sus objetivos.\n\nPuedes usar este rasgo un número de veces igual a tu bonificador de competencia, recuperando todos los usos tras un descanso largo."
      },
      {
        "nivel": 14,
        "nombre": "Dominio de Campo (Land Protector Mastery)",
        "descripcion": "Tu control sobre Protector de Tierra alcanza su máxima expresión:\n\nPuedes lanzar Protector de Tierra una vez por descanso largo sin gastar un espacio de conjuro.\n\nMientras mantengas la Concentración en Protector de Tierra, tienes ventaja en las tiradas de salvación de Constitución realizadas para mantener la Concentración.\n\nUna vez por descanso largo, cuando una criatura que puedas ver lanza un conjuro que genere un área de efecto sobre el suelo a 60 pies o menos de ti, puedes usar tu reacción para lanzar Protector de Tierra (gastando un espacio de conjuro o tu uso gratuito) antes de que el conjuro enemigo se resuelva, anulando su efecto dentro de la zona protegida."
      }
    ],
    "conjuros_subclase": {
      "tipo_regla": "tesis_arcana_ocupan_preparacion",
      "nota": "Debes conocer al menos 2 de los 3 trucos elementales (cuentan contra tu límite). Los conjuros de nivel se añaden gratis a tu libro y deben mantenerse siempre preparados (ocupan límite de preparación).",
      "lista": [
        {
          "nivel_clase": 2,
          "requisito": "Conocer al menos 2 (ocupan trucos conocidos)",
          "hechizos": [
            {
              "hechizo_id": 6,
              "nombre": "Descarga de Fuego",
              "nivel_hechizo": 0,
              "exclusivo_ro": false
            },
            {
              "hechizo_id": 20,
              "nombre": "Rayo de Escarcha",
              "nivel_hechizo": 0,
              "exclusivo_ro": false
            },
            {
              "hechizo_id": 519,
              "nombre": "Rayo Voltaico (Lightning Bolt)",
              "nivel_hechizo": 0,
              "exclusivo_ro": true
            }
          ]
        },
        {
          "nivel_clase": 2,
          "requisito": "Preparación obligatoria",
          "hechizos": [
            {
              "hechizo_id": 67,
              "nombre": "Nube de Oscurecimiento",
              "nivel_hechizo": 1,
              "exclusivo_ro": false
            }
          ]
        },
        {
          "nivel_clase": 3,
          "requisito": "Preparación obligatoria",
          "hechizos": [
            {
              "hechizo_id": 142,
              "nombre": "Telaraña",
              "nivel_hechizo": 2,
              "exclusivo_ro": false
            }
          ]
        },
        {
          "nivel_clase": 5,
          "requisito": "Preparación obligatoria",
          "hechizos": [
            {
              "hechizo_id": 159,
              "nombre": "Contrahechizo",
              "nivel_hechizo": 3,
              "exclusivo_ro": false
            },
            {
              "hechizo_id": 163,
              "nombre": "Disipar Magia",
              "nivel_hechizo": 3,
              "exclusivo_ro": false
            }
          ]
        },
        {
          "nivel_clase": 7,
          "requisito": "Preparación obligatoria",
          "hechizos": [
            {
              "hechizo_id": 531,
              "nombre": "Protector de Tierra (Land Protector)",
              "nivel_hechizo": 4,
              "exclusivo_ro": true
            }
          ]
        }
      ]
    }
  },
  {
    "id": 14,
    "nombre": "Camino del Asura",
    "clase_base": "Monje",
    "clase_base_id": 11,
    "arquetipo_ro": "Champion",
    "nivel_subclase": 3,
    "fuente": "Homebrew RO — Camino del Asura",
    "homebrew": true,
    "tematica": "Ragnarok Online",
    "descripcion": "Los monjes del Camino del Asura no buscan la armonía, sino la aniquilación absoluta. Entrenan sus cuerpos para contener cantidades extremas de energía espiritual, condensando su ki en esferas visibles que orbitan a su alrededor listas para liberarse en técnicas devastadoras.\n\nNivel 3: Cuerpo de Acero (Steel Body)\n\nPuedes usar tu modificador de Fuerza en lugar de tu modificador de Destreza para las tiradas de ataque y de daño de tus golpes desarmados y armas de monje.\n\nMientras no lleves armadura ni uses un escudo, tu Clase de Armadura (CA) es igual a 10 + tu modificador de Fuerza + tu modificador de Sabiduría.\n\nNivel 3: Invocar Espíritus (Call Spirits)\n\nManifestación Inmediata: Cuando tiras iniciativa para comenzar un combate, manifiestas gratuitamente un número de esferas espirituales igual a tu bonificador de competencia (hasta un máximo de 5).\n\nInvocación Activa: Como acción adicional, puedes gastar 1 punto de Ki para invocar 2 espíritus (3 espíritus a partir del nivel 5).\n\nLímite y Duración: Puedes mantener un máximo de 5 espíritus activos a la vez. Los espíritus permanecen durante 1 minuto o hasta ser consumidos.\n\nRecuperación del Espíritu (Spirits Recovery): Siempre que un rasgo consuma espíritus para realizar un ataque (como Ofensiva de los Dedos o Golpe Asura), añades tu modificador de Fuerza al daño del ataque por cada espíritu consumido.\n\nNivel 3: Ofensiva de los Dedos (Finger Offensive)\n\nComo acción, consumes espíritus activos para lanzar proyectiles de energía contra una criatura que puedas ver a 30 pies o menos. Esta acción cuenta como la acción de Atacar a efectos de permitirte utilizar el golpe desarmado de Artes Marciales o Ráfaga de Golpes como acción adicional en ese mismo turno.\n\nRealizas una tirada de ataque a distancia especial de ki (no cuenta como un ataque con arma) usando tu modificador de Fuerza + tu bonificador de competencia. Si impactas, el objetivo recibe 1d12 de daño de fuerza por cada espíritu consumido, más tu modificador de Fuerza × la cantidad de espíritus consumidos. Hasta el nivel 10 inclusive, solo puedes consumir un máximo de espíritus igual a tu bonificador de competencia en un mismo uso de este rasgo (este límite se elimina al alcanzar el nivel 11).\n\nNivel 6: Detención de Hoja (Blade Stop)\n\nCuando una criatura te ataca cuerpo a cuerpo, puedes usar tu reacción y gastar 1 espíritu para interceptar el golpe. El atacante debe realizar una tirada de salvación de Destreza contra tu CD de salvación de Ki:\n\nSi el atacante falla la salvación (o si su tirada de ataque original falló contra tu CA), el ataque es bloqueado sin efecto y, si es de hasta una categoría de tamaño mayor que tú, queda Agarrado (Grappled) por ti hasta el final de tu siguiente turno.\n\nMientras permanezca agarrado de esta manera, su velocidad es 0 y puedes utilizar Ofensiva de los Dedos o Golpe Asura contra él incluso si está fuera de tu alcance normal.\n\nNivel 6: Mano de Hierro (Iron Hand)\n\nMientras mantengas 5 espíritus activos orbitando a tu alrededor (o mientras estés bajo los efectos de Explosión Crítica), tus golpes desarmados infligen dos dados de Artes Marciales en lugar de uno. Además, añades un dado de Artes Marciales adicional al daño de tu rasgo Ofensiva de los Dedos.\n\nNivel 11: Recolección Espiritual Peligrosa (Dangerous Soul Collect)\n\nComo acción adicional, puedes gastar 3 puntos de Ki para invocar inmediatamente 5 espíritus. Además, se elimina el límite de espíritus que puedes consumir al utilizar Ofensiva de los Dedos.\n\nNivel 11: Explosión Crítica (Critical Explosion)\n\nComo acción adicional, consumes 5 espíritus activos para entrar en un estado de furia espiritual durante 1 minuto. Mientras permanezca activo:\n\nMantienes activo el beneficio de Mano de Hierro aunque no tengas 5 espíritus orbitando a tu alrededor.\n\nUna vez durante este estado, puedes elegir que un uso de Ofensiva de los Dedos o tu uso de Golpe Asura sea un impacto automático (sin requerir tirada de ataque; decides antes de tirar).\n\nTus ataques de Ofensiva de los Dedos y Golpe Asura infligen daño adicional igual a tu bonificador de competencia × la cantidad de espíritus consumidos.\n\nNivel 17: Golpe Asura (Asura Strike)\n\nComo acción —y solo una vez por descanso largo—, ejecutas una técnica prohibida contra una criatura a tu alcance. Requiere estar bajo los efectos de Explosión Crítica y contar con 5 espíritus activos.\n\nEl ataque consume todos tus espíritus y todos tus puntos de Ki restantes, impacta automáticamente si aún conservas el impacto automático de Explosión Crítica (de lo contrario, realizas una tirada de ataque cuerpo a cuerpo usando Fuerza + tu bonificador de competencia) e inflige la suma de los siguientes daños:\n\nEl daño normal de tu golpe desarmado + tu modificador de Fuerza.\n\n1d12 de daño de fuerza por cada espíritu consumido.\n\nTu modificador de Fuerza por cada espíritu consumido (Recuperación del Espíritu).\n\n2d12 de daño de fuerza por cada punto de Ki consumido.\n\nTu bonificador de competencia por cada espíritu consumido (Explosión Crítica).\n\nColapso Espiritual: Inmediatamente después de resolver el daño, tus puntos de Ki se reducen a 0, no puedes recuperar Ki hasta finalizar un descanso corto o largo y no puedes realizar reacciones hasta el final de tu siguiente turno.",
    "rasgos_por_nivel": [
      {
        "nivel": 3,
        "nombre": "Cuerpo de Acero (Steel Body)",
        "descripcion": "Puedes usar tu modificador de Fuerza en lugar de tu modificador de Destreza para las tiradas de ataque y de daño de tus golpes desarmados y armas de monje.\n\nMientras no lleves armadura ni uses un escudo, tu Clase de Armadura (CA) es igual a 10 + tu modificador de Fuerza + tu modificador de Sabiduría."
      },
      {
        "nivel": 3,
        "nombre": "Invocar Espíritus (Call Spirits)",
        "descripcion": "Manifestación Inmediata: Cuando tiras iniciativa para comenzar un combate, manifiestas gratuitamente un número de esferas espirituales igual a tu bonificador de competencia (hasta un máximo de 5).\n\nInvocación Activa: Como acción adicional, puedes gastar 1 punto de Ki para invocar 2 espíritus (3 espíritus a partir del nivel 5).\n\nLímite y Duración: Puedes mantener un máximo de 5 espíritus activos a la vez. Los espíritus permanecen durante 1 minuto o hasta ser consumidos.\n\nRecuperación del Espíritu (Spirits Recovery): Siempre que un rasgo consuma espíritus para realizar un ataque (como Ofensiva de los Dedos o Golpe Asura), añades tu modificador de Fuerza al daño del ataque por cada espíritu consumido."
      },
      {
        "nivel": 3,
        "nombre": "Ofensiva de los Dedos (Finger Offensive)",
        "descripcion": "Como acción, consumes espíritus activos para lanzar proyectiles de energía contra una criatura que puedas ver a 30 pies o menos. Esta acción cuenta como la acción de Atacar a efectos de permitirte utilizar el golpe desarmado de Artes Marciales o Ráfaga de Golpes como acción adicional en ese mismo turno.\n\nRealizas una tirada de ataque a distancia especial de ki (no cuenta como un ataque con arma) usando tu modificador de Fuerza + tu bonificador de competencia. Si impactas, el objetivo recibe 1d12 de daño de fuerza por cada espíritu consumido, más tu modificador de Fuerza × la cantidad de espíritus consumidos. Hasta el nivel 10 inclusive, solo puedes consumir un máximo de espíritus igual a tu bonificador de competencia en un mismo uso de este rasgo (este límite se elimina al alcanzar el nivel 11)."
      },
      {
        "nivel": 6,
        "nombre": "Detención de Hoja (Blade Stop)",
        "descripcion": "Cuando una criatura te ataca cuerpo a cuerpo, puedes usar tu reacción y gastar 1 espíritu para interceptar el golpe. El atacante debe realizar una tirada de salvación de Destreza contra tu CD de salvación de Ki:\n\nSi el atacante falla la salvación (o si su tirada de ataque original falló contra tu CA), el ataque es bloqueado sin efecto y, si es de hasta una categoría de tamaño mayor que tú, queda Agarrado (Grappled) por ti hasta el final de tu siguiente turno.\n\nMientras permanezca agarrado de esta manera, su velocidad es 0 y puedes utilizar Ofensiva de los Dedos o Golpe Asura contra él incluso si está fuera de tu alcance normal."
      },
      {
        "nivel": 6,
        "nombre": "Mano de Hierro (Iron Hand)",
        "descripcion": "Mientras mantengas 5 espíritus activos orbitando a tu alrededor (o mientras estés bajo los efectos de Explosión Crítica), tus golpes desarmados infligen dos dados de Artes Marciales en lugar de uno. Además, añades un dado de Artes Marciales adicional al daño de tu rasgo Ofensiva de los Dedos."
      },
      {
        "nivel": 11,
        "nombre": "Recolección Espiritual Peligrosa (Dangerous Soul Collect)",
        "descripcion": "Como acción adicional, puedes gastar 3 puntos de Ki para invocar inmediatamente 5 espíritus. Además, se elimina el límite de espíritus que puedes consumir al utilizar Ofensiva de los Dedos."
      },
      {
        "nivel": 11,
        "nombre": "Explosión Crítica (Critical Explosion)",
        "descripcion": "Como acción adicional, consumes 5 espíritus activos para entrar en un estado de furia espiritual durante 1 minuto. Mientras permanezca activo:\n\nMantienes activo el beneficio de Mano de Hierro aunque no tengas 5 espíritus orbitando a tu alrededor.\n\nUna vez durante este estado, puedes elegir que un uso de Ofensiva de los Dedos o tu uso de Golpe Asura sea un impacto automático (sin requerir tirada de ataque; decides antes de tirar).\n\nTus ataques de Ofensiva de los Dedos y Golpe Asura infligen daño adicional igual a tu bonificador de competencia × la cantidad de espíritus consumidos."
      },
      {
        "nivel": 17,
        "nombre": "Golpe Asura (Asura Strike)",
        "descripcion": "Como acción —y solo una vez por descanso largo—, ejecutas una técnica prohibida contra una criatura a tu alcance. Requiere estar bajo los efectos de Explosión Crítica y contar con 5 espíritus activos.\n\nEl ataque consume todos tus espíritus y todos tus puntos de Ki restantes, impacta automáticamente si aún conservas el impacto automático de Explosión Crítica (de lo contrario, realizas una tirada de ataque cuerpo a cuerpo usando Fuerza + tu bonificador de competencia) e inflige la suma de los siguientes daños:\n\nEl daño normal de tu golpe desarmado + tu modificador de Fuerza.\n\n1d12 de daño de fuerza por cada espíritu consumido.\n\nTu modificador de Fuerza por cada espíritu consumido (Recuperación del Espíritu).\n\n2d12 de daño de fuerza por cada punto de Ki consumido.\n\nTu bonificador de competencia por cada espíritu consumido (Explosión Crítica).\n\nColapso Espiritual: Inmediatamente después de resolver el daño, tus puntos de Ki se reducen a 0, no puedes recuperar Ki hasta finalizar un descanso corto o largo y no puedes realizar reacciones hasta el final de tu siguiente turno."
      }
    ],
    "conjuros_subclase": null
  },
  {
    "id": 15,
    "nombre": "Camino del Gladiador Estelar",
    "clase_base": "Monje",
    "clase_base_id": 11,
    "arquetipo_ro": "Taekwon / Star Gladiator",
    "nivel_subclase": 3,
    "fuente": "Homebrew RO — Camino del Gladiador Estelar",
    "homebrew": true,
    "tematica": "Ragnarok Online",
    "descripcion": "Los monjes del Camino del Gladiador Estelar rechazan toda arma forjada por manos mortales. Moldean sus cuerpos bajo la disciplina de patadas del Taekwon y, al alcanzar la madurez marcial, sintonizan su ki con el curso del Sol, la Luna y las Estrellas para leer las debilidades enemigas, canalizar los elementos y desencadenar una velocidad sobrenatural.\n\nNivel 3: Disciplina del Taekwon\n\nTodos los rasgos de esta tradición funcionan únicamente mientras no empuñes armas ni uses escudo:\n\nSenda sin Armas: Tu dado de Artes Marciales sube un escalón: 1d6 en el nivel 3, 1d8 en el nivel 5, 1d10 en el nivel 11 y 1d12 en el nivel 17.\n\nSalto Alto (High Jump): Tu distancia de salto vertical y horizontal se duplica, y puedes saltar sobre criaturas y obstáculos sin que el terreno difícil no mágico reduzca tu movimiento al aterrizar.\n\nArtes de Patada: Una vez por turno, de forma gratuita, al impactar con un golpe desarmado puedes aplicar una de las siguientes técnicas (puedes gastar 1 punto de Ki para aplicar una técnica en otro golpe desarmado del mismo turno):\n\nCarrera y Patada Voladora Lateral (Running & Flying Side Kick): Si te mueves al menos 15 pies en línea recta hacia una criatura que puedas ver, puedes saltar hasta 15 pies adicionales en línea recta hacia ella (sin consumir movimiento extra ni provocar ataques de oportunidad) para rematar con esta patada. Inflige un dado de Artes Marciales adicional y el objetivo tiene desventaja en la tirada de salvación de Constitución para mantener la Concentración provocada por este golpe.\n\nPatada Hacha (Axe Kick): El objetivo debe superar una tirada de salvación de Constitución contra tu CD de salvación de Ki o caer Derribado (Prone) y perder sus reacciones hasta el inicio de tu siguiente turno.\n\nPatada Circular (Round Kick): El objetivo debe superar una tirada de salvación de Fuerza contra tu CD de salvación de Ki o ser empujado 10 pies lejos de ti (sufriendo un dado de Artes Marciales de daño contundente adicional si choca contra un obstáculo sólido). Además, cada criatura hostil a 5 pies de la posición original del objetivo sufre daño igual a un dado de Artes Marciales.\n\nPatada Torbellino (Whirlwind Kick): Todas las demás criaturas hostiles a 5 pies de ti deben realizar una tirada de salvación de Destreza contra tu CD de salvación de Ki, sufriendo daño igual a un dado de Artes Marciales + tu modificador de Destreza si fallan, o la mitad si tienen éxito.\n\nContrapatada (Counter Kick): Cuando una criatura a 5 pies de ti falla una tirada de ataque cuerpo a cuerpo contra ti, puedes usar tu reacción para responder con una patada que impacta automáticamente, infligiendo el daño normal de tu golpe desarmado.\n\nNivel 3: Viento Cálido (Warm Wind)\n\nAl inicio de cada uno de tus turnos (sin gastar acción), eliges un tipo de daño elemental entre los que domines. Hasta que elijas otro elemento, todos tus golpes desarmados y técnicas de patada infligen ese tipo de daño:\n\nNivel 3: Fuego, Frío (Agua), Relámpago (Viento) o Ácido (Tierra).\n\nNivel 6: Añades Radiante (Sagrado) y Necrótico (Oscuridad).\n\nNivel 11: Añades Fuerza (Fantasma).\n\nNivel 6: Caída Amortiguada (Break Fall)\n\nEvasión Acrobática: Cuando eres impactado por un ataque (cuerpo a cuerpo, a distancia o una tirada de ataque de conjuro), puedes usar tu reacción para añadir tu bonificador de competencia a tu CA contra ese ataque, pudiendo provocar que falle.\n\nRespuesta Fluida: Si haces fallar el ataque gracias a Caída Amortiguada, puedes desplazarte hasta 10 pies sin provocar ataques de oportunidad o activar Contrapatada (Counter Kick) contra el atacante como parte de esa misma reacción si está a 5 pies de ti.\n\nEquilibrio Inalterable: Levantarte del estado Derribado solo te cuesta 5 pies de movimiento, y tienes ventaja en pruebas de característica y tiradas de salvación para evitar ser empujado o derribado.\n\nNivel 6: Sentimiento, Odio y Conocimiento Celestial (Feeling, Hatred & Knowledge)\n\nComo acción adicional, entras en comunión astral durante 1 minuto. Puedes activar este rasgo un número de veces igual a tu bonificador de competencia, recuperando todos los usos tras un descanso corto o largo:\n\nOdio y Conocimiento (Hatred & Knowledge): Designas a una criatura que puedas ver a 60 pies o menos como tu Objetivo del Odio. Conoces al instante todas sus vulnerabilidades, resistencias e inmunidades de daño, y puedes aplicar una segunda técnica de patada gratuita contra él una vez por turno sin gastar Ki.\n\nBendición Celestial (Blessing): Si tu Objetivo del Odio cae a 0 puntos de golpe, puedes transferir el Odio inmediatamente a otra criatura que puedas ver a 60 pies sin gastar acción. Además, una vez por cada activación de este rasgo, cuando un Objetivo del Odio cae a 0 puntos de golpe recuperas 2 puntos de Ki y una cantidad de puntos de golpe igual a tu nivel de Monje + tu modificador de Sabiduría.\n\nConfort Celestial (Comfort): Eliges una de las siguientes posturas astrales (puedes cambiarla al inicio de cada uno de tus turnos sin gastar acción):\n\nConfort del Sol: Obtienes +2 a tu CA y ventaja en las tiradas de salvación de Constitución.\n\nConfort de la Luna: Tu velocidad aumenta en 15 pies, puedes moverte a través del espacio de criaturas hostiles sin coste extra y los ataques de oportunidad contra ti tienen desventaja.\n\nConfort de las Estrellas: Siempre que utilices Ráfaga de Golpes, puedes efectuar tres golpes desarmados en lugar de dos.\n\nNivel 11: Calor e Ira del Sol, la Luna y las Estrellas (Warmth & Anger)\n\nIra Celestial (Anger): Cada vez que impactas a tu Objetivo del Odio con un golpe desarmado realizado durante tu acción de Atacar, infliges daño adicional igual a tu modificador de Sabiduría (del tipo de daño activo de Viento Cálido). Además, tu Objetivo del Odio tiene desventaja en las tiradas de salvación contra tus Artes de Patada.\n\nCalor Celestial (Warmth): Al activar Sentimiento, Odio y Conocimiento Celestial (o como acción adicional en un turno posterior mientras esté activo), puedes gastar 2 puntos de Ki para encender un aura astral de 10 pies de radio centrada en ti durante 1 minuto. Cuando una criatura hostil entra en el aura por primera vez en un turno o comienza su turno en ella, debe superar una tirada de salvación de Destreza contra tu CD de salvación de Ki o sufrir dos dados de Artes Marciales de daño (del tipo de Viento Cálido), o la mitad si tiene éxito. Tu Objetivo del Odio tiene desventaja en esta salvación y, si la falla, es empujado 5 pies en la dirección que elijas.\n\nNivel 17: Unión del Sol, la Luna y las Estrellas (Union)\n\nComo acción adicional, entras en estado de Unión durante 1 minuto (una vez por descanso largo):\n\nAscensión Celestial: Obtienes una velocidad de vuelo igual a tu velocidad de movimiento y puedes mantenerte suspendido en el aire (hover).\n\nAlineación Total: Activas simultáneamente Confort del Sol, Confort de la Luna, Confort de las Estrellas y el aura de Calor sin gastar Ki ni usos de Sentimiento (si no tenías un Objetivo del Odio, designas uno de inmediato).\n\nDemonio Celestial (Demon): Tus golpes desarmados y tu aura de Calor Celestial ignoran la resistencia al tipo de daño activo de Viento Cálido, y una vez por turno puedes añadir el daño adicional de tu Ira Celestial también a uno de los golpes de tu Ráfaga de Golpes.\n\nSentencia Astral: Una vez por turno, cuando obtengas entre 2 y 9 en el d20 en una tirada de ataque desarmado contra tu Objetivo del Odio, puedes tratar el resultado del dado como un 10 (un 1 natural sigue siendo fallo automático). Además, siempre que saques un 1 o un 2 en cualquier dado de Artes Marciales lanzado contra él (golpes desarmados, Artes de Patada o Calor Celestial), puedes volver a tirar el dado y quedarte con el nuevo resultado.\n\nPrecio de la Unión: Cada vez que impactas a una criatura con un golpe desarmado mientras permaneces en Unión, pierdes 4 puntos de golpe (esta pérdida no puede reducirse ni evitarse). Puedes terminar la Unión voluntariamente al final de cualquiera de tus turnos; si el drenaje reduce tus puntos de golpe a 0, el estado concluye y caes inconsciente.",
    "rasgos_por_nivel": [
      {
        "nivel": 3,
        "nombre": "Disciplina del Taekwon",
        "descripcion": "Todos los rasgos de esta tradición funcionan únicamente mientras no empuñes armas ni uses escudo:\n\nSenda sin Armas: Tu dado de Artes Marciales sube un escalón: 1d6 en el nivel 3, 1d8 en el nivel 5, 1d10 en el nivel 11 y 1d12 en el nivel 17.\n\nSalto Alto (High Jump): Tu distancia de salto vertical y horizontal se duplica, y puedes saltar sobre criaturas y obstáculos sin que el terreno difícil no mágico reduzca tu movimiento al aterrizar.\n\nArtes de Patada: Una vez por turno, de forma gratuita, al impactar con un golpe desarmado puedes aplicar una de las siguientes técnicas (puedes gastar 1 punto de Ki para aplicar una técnica en otro golpe desarmado del mismo turno):\n\nCarrera y Patada Voladora Lateral (Running & Flying Side Kick): Si te mueves al menos 15 pies en línea recta hacia una criatura que puedas ver, puedes saltar hasta 15 pies adicionales en línea recta hacia ella (sin consumir movimiento extra ni provocar ataques de oportunidad) para rematar con esta patada. Inflige un dado de Artes Marciales adicional y el objetivo tiene desventaja en la tirada de salvación de Constitución para mantener la Concentración provocada por este golpe.\n\nPatada Hacha (Axe Kick): El objetivo debe superar una tirada de salvación de Constitución contra tu CD de salvación de Ki o caer Derribado (Prone) y perder sus reacciones hasta el inicio de tu siguiente turno.\n\nPatada Circular (Round Kick): El objetivo debe superar una tirada de salvación de Fuerza contra tu CD de salvación de Ki o ser empujado 10 pies lejos de ti (sufriendo un dado de Artes Marciales de daño contundente adicional si choca contra un obstáculo sólido). Además, cada criatura hostil a 5 pies de la posición original del objetivo sufre daño igual a un dado de Artes Marciales.\n\nPatada Torbellino (Whirlwind Kick): Todas las demás criaturas hostiles a 5 pies de ti deben realizar una tirada de salvación de Destreza contra tu CD de salvación de Ki, sufriendo daño igual a un dado de Artes Marciales + tu modificador de Destreza si fallan, o la mitad si tienen éxito.\n\nContrapatada (Counter Kick): Cuando una criatura a 5 pies de ti falla una tirada de ataque cuerpo a cuerpo contra ti, puedes usar tu reacción para responder con una patada que impacta automáticamente, infligiendo el daño normal de tu golpe desarmado."
      },
      {
        "nivel": 3,
        "nombre": "Viento Cálido (Warm Wind)",
        "descripcion": "Al inicio de cada uno de tus turnos (sin gastar acción), eliges un tipo de daño elemental entre los que domines. Hasta que elijas otro elemento, todos tus golpes desarmados y técnicas de patada infligen ese tipo de daño:\n\nNivel 3: Fuego, Frío (Agua), Relámpago (Viento) o Ácido (Tierra).\n\nNivel 6: Añades Radiante (Sagrado) y Necrótico (Oscuridad).\n\nNivel 11: Añades Fuerza (Fantasma)."
      },
      {
        "nivel": 6,
        "nombre": "Caída Amortiguada (Break Fall)",
        "descripcion": "Evasión Acrobática: Cuando eres impactado por un ataque (cuerpo a cuerpo, a distancia o una tirada de ataque de conjuro), puedes usar tu reacción para añadir tu bonificador de competencia a tu CA contra ese ataque, pudiendo provocar que falle.\n\nRespuesta Fluida: Si haces fallar el ataque gracias a Caída Amortiguada, puedes desplazarte hasta 10 pies sin provocar ataques de oportunidad o activar Contrapatada (Counter Kick) contra el atacante como parte de esa misma reacción si está a 5 pies de ti.\n\nEquilibrio Inalterable: Levantarte del estado Derribado solo te cuesta 5 pies de movimiento, y tienes ventaja en pruebas de característica y tiradas de salvación para evitar ser empujado o derribado."
      },
      {
        "nivel": 6,
        "nombre": "Sentimiento, Odio y Conocimiento Celestial (Feeling, Hatred & Knowledge)",
        "descripcion": "Como acción adicional, entras en comunión astral durante 1 minuto. Puedes activar este rasgo un número de veces igual a tu bonificador de competencia, recuperando todos los usos tras un descanso corto o largo:\n\nOdio y Conocimiento (Hatred & Knowledge): Designas a una criatura que puedas ver a 60 pies o menos como tu Objetivo del Odio. Conoces al instante todas sus vulnerabilidades, resistencias e inmunidades de daño, y puedes aplicar una segunda técnica de patada gratuita contra él una vez por turno sin gastar Ki.\n\nBendición Celestial (Blessing): Si tu Objetivo del Odio cae a 0 puntos de golpe, puedes transferir el Odio inmediatamente a otra criatura que puedas ver a 60 pies sin gastar acción. Además, una vez por cada activación de este rasgo, cuando un Objetivo del Odio cae a 0 puntos de golpe recuperas 2 puntos de Ki y una cantidad de puntos de golpe igual a tu nivel de Monje + tu modificador de Sabiduría.\n\nConfort Celestial (Comfort): Eliges una de las siguientes posturas astrales (puedes cambiarla al inicio de cada uno de tus turnos sin gastar acción):\n\nConfort del Sol: Obtienes +2 a tu CA y ventaja en las tiradas de salvación de Constitución.\n\nConfort de la Luna: Tu velocidad aumenta en 15 pies, puedes moverte a través del espacio de criaturas hostiles sin coste extra y los ataques de oportunidad contra ti tienen desventaja.\n\nConfort de las Estrellas: Siempre que utilices Ráfaga de Golpes, puedes efectuar tres golpes desarmados en lugar de dos."
      },
      {
        "nivel": 11,
        "nombre": "Calor e Ira del Sol, la Luna y las Estrellas (Warmth & Anger)",
        "descripcion": "Ira Celestial (Anger): Cada vez que impactas a tu Objetivo del Odio con un golpe desarmado realizado durante tu acción de Atacar, infliges daño adicional igual a tu modificador de Sabiduría (del tipo de daño activo de Viento Cálido). Además, tu Objetivo del Odio tiene desventaja en las tiradas de salvación contra tus Artes de Patada.\n\nCalor Celestial (Warmth): Al activar Sentimiento, Odio y Conocimiento Celestial (o como acción adicional en un turno posterior mientras esté activo), puedes gastar 2 puntos de Ki para encender un aura astral de 10 pies de radio centrada en ti durante 1 minuto. Cuando una criatura hostil entra en el aura por primera vez en un turno o comienza su turno en ella, debe superar una tirada de salvación de Destreza contra tu CD de salvación de Ki o sufrir dos dados de Artes Marciales de daño (del tipo de Viento Cálido), o la mitad si tiene éxito. Tu Objetivo del Odio tiene desventaja en esta salvación y, si la falla, es empujado 5 pies en la dirección que elijas."
      },
      {
        "nivel": 17,
        "nombre": "Unión del Sol, la Luna y las Estrellas (Union)",
        "descripcion": "Como acción adicional, entras en estado de Unión durante 1 minuto (una vez por descanso largo):\n\nAscensión Celestial: Obtienes una velocidad de vuelo igual a tu velocidad de movimiento y puedes mantenerte suspendido en el aire (hover).\n\nAlineación Total: Activas simultáneamente Confort del Sol, Confort de la Luna, Confort de las Estrellas y el aura de Calor sin gastar Ki ni usos de Sentimiento (si no tenías un Objetivo del Odio, designas uno de inmediato).\n\nDemonio Celestial (Demon): Tus golpes desarmados y tu aura de Calor Celestial ignoran la resistencia al tipo de daño activo de Viento Cálido, y una vez por turno puedes añadir el daño adicional de tu Ira Celestial también a uno de los golpes de tu Ráfaga de Golpes.\n\nSentencia Astral: Una vez por turno, cuando obtengas entre 2 y 9 en el d20 en una tirada de ataque desarmado contra tu Objetivo del Odio, puedes tratar el resultado del dado como un 10 (un 1 natural sigue siendo fallo automático). Además, siempre que saques un 1 o un 2 en cualquier dado de Artes Marciales lanzado contra él (golpes desarmados, Artes de Patada o Calor Celestial), puedes volver a tirar el dado y quedarte con el nuevo resultado.\n\nPrecio de la Unión: Cada vez que impactas a una criatura con un golpe desarmado mientras permaneces en Unión, pierdes 4 puntos de golpe (esta pérdida no puede reducirse ni evitarse). Puedes terminar la Unión voluntariamente al final de cualquiera de tus turnos; si el drenaje reduce tus puntos de golpe a 0, el estado concluye y caes inconsciente."
      }
    ],
    "conjuros_subclase": null
  },
  {
    "id": 16,
    "nombre": "Juramento del Cruzado",
    "clase_base": "Paladín",
    "clase_base_id": 12,
    "arquetipo_ro": "Crusader / Paladin",
    "nivel_subclase": 3,
    "fuente": "Homebrew RO — Juramento del Cruzado",
    "homebrew": true,
    "tematica": "Ragnarok Online",
    "descripcion": "El Juramento del Cruzado es un voto de sacrificio absoluto. Entrenados para ser el escudo definitivo, estos paladines canalizan una luz divina volátil que convierte sus propios cuerpos en conductos sagrados capaces de absorber el castigo destinado a sus aliados y purgar al mal a costa de su propia sangre.\n\nConjuros del Juramento\n\nObtienes los conjuros de juramento indicados en la tabla. Siempre los tienes preparados y no cuentan contra el número de conjuros que puedes preparar cada día.\n\nNivel de Paladín | Conjuros\n3.º | Escudo de Fe (Shield of Faith), Duelo Obligado (Compelled Duel)\n5.º | Vínculo Protector (Warding Bond), Arma Espiritual (Spiritual Weapon)\n9.º | Manto del Cruzado (Crusader's Mantle), Espíritus Guardianes (Spirit Guardians)\n13.º | Escudo de Fuego (Fire Shield), Guardián de la Fe (Guardian of Faith)\n17.º | Círculo de Poder (Circle of Power), Onda Destructiva (Destructive Wave)\n\nNivel 3: Fe Inquebrantable (Faith)\n\nTus puntos de golpe máximos aumentan en +1 por cada nivel de Paladín que poseas. Este incremento aumenta a +2 por nivel en el nivel 11.\n\nObtienes el Estilo de Combate Protección (si ya lo posees, eliges otro estilo de combate de la lista de Paladín).\n\nNivel 3: Canalizar Divinidad\n\nObtienes las siguientes dos opciones de Canalizar Divinidad:\n\nCruz Santa (Holy Cross): Cuando impactas a una criatura con un ataque de arma cuerpo a cuerpo, puedes activar Cruz Santa para infligir 2d8 de daño radiante adicional (3d8 en nivel 9 y 4d8 en nivel 15). El objetivo debe superar una tirada de salvación de Constitución contra tu CD de salvación de conjuros o quedar Cegado (Blinded) hasta el final de tu siguiente turno. No puedes utilizar Castigo Divino en el mismo ataque en el que activas Cruz Santa.\n\nGran Cruz (Grand Cross): Como acción, liberas una columna de luz sagrada en un radio de 15 pies centrado en ti. Todas las criaturas hostiles en el área deben realizar una tirada de salvación de Destreza contra tu CD de salvación de conjuros, sufriendo 3d10 + tu nivel de Paladín de daño radiante si fallan (+1d10 adicional contra No-Muertos e Infernales), o la mitad si tienen éxito. Tú sufres daño radiante igual a la mitad del resultado total de los dados (sin sumar tu nivel), el cual no puede reducirse ni evitarse mediante resistencias o inmunidades (salvo por tu rasgo de nivel 20).\n\nNivel 7: Aura de Devoción (Devotion)\n\nEmanas un aura de 10 pies de radio (30 pies en el nivel 18) que no atraviesa cobertura total. Cuando una criatura aliada dentro de tu aura recibe daño, puedes usar tu reacción para absorberlo: el aliado no recibe daño y tú sufres la cantidad total original en su lugar. Este daño transferido no puede reducirse por tus resistencias (salvo por el rasgo de nivel 20).\n\nNivel 15: Guardia y Reflejo (Auto Guard & Reflect Shield)\n\nMientras empuñes un escudo, obtienes los siguientes beneficios:\n\nAuto Guardia (Auto Guard): Cuando eres impactado por un ataque, puedes usar tu reacción para aumentar tu CA en +2 contra ese ataque. Puedes usar este rasgo un número de veces igual a tu modificador de Carisma, recuperando todos los usos tras un descanso largo.\n\nEscudo Reflejante (Reflect Shield): Una vez por turno, cuando una criatura a 5 pies de ti te impacta con un ataque cuerpo a cuerpo, el atacante recibe daño radiante igual a la mitad del daño que recibes + tu modificador de Carisma.\n\nNivel 20: Mártir del Sacrificio (Sacrifice)\n\nComo acción adicional, entras en estado de Sacrificio durante 1 minuto (una vez por descanso largo). Mientras permanezca activo:\n\nProtección Divina (Divine Protection): Obtienes resistencia a todo el daño, incluyendo el daño transferido por Aura de Devoción y el autodaño de Gran Cruz.\n\nSacrificio (Sacrifice): Una vez por turno, cuando impactas con un ataque de arma cuerpo a cuerpo, puedes reducir voluntariamente tus puntos de golpe actuales en hasta 15 puntos de golpe para infligir daño de fuerza adicional igual al doble de los puntos de golpe sacrificados.\n\nGloria Final: Si tus puntos de golpe se reducen a 0 mientras permaneces en este estado, antes de caer inconsciente puedes ejecutar inmediatamente una última acción de Gran Cruz sin gastar usos de Canalizar Divinidad, tras lo cual sufres los efectos normales de caer a 0 puntos de golpe.",
    "rasgos_por_nivel": [
      {
        "nivel": 3,
        "nombre": "Fe Inquebrantable (Faith)",
        "descripcion": "Tus puntos de golpe máximos aumentan en +1 por cada nivel de Paladín que poseas. Este incremento aumenta a +2 por nivel en el nivel 11.\n\nObtienes el Estilo de Combate Protección (si ya lo posees, eliges otro estilo de combate de la lista de Paladín)."
      },
      {
        "nivel": 3,
        "nombre": "Canalizar Divinidad",
        "descripcion": "Obtienes las siguientes dos opciones de Canalizar Divinidad:\n\nCruz Santa (Holy Cross): Cuando impactas a una criatura con un ataque de arma cuerpo a cuerpo, puedes activar Cruz Santa para infligir 2d8 de daño radiante adicional (3d8 en nivel 9 y 4d8 en nivel 15). El objetivo debe superar una tirada de salvación de Constitución contra tu CD de salvación de conjuros o quedar Cegado (Blinded) hasta el final de tu siguiente turno. No puedes utilizar Castigo Divino en el mismo ataque en el que activas Cruz Santa.\n\nGran Cruz (Grand Cross): Como acción, liberas una columna de luz sagrada en un radio de 15 pies centrado en ti. Todas las criaturas hostiles en el área deben realizar una tirada de salvación de Destreza contra tu CD de salvación de conjuros, sufriendo 3d10 + tu nivel de Paladín de daño radiante si fallan (+1d10 adicional contra No-Muertos e Infernales), o la mitad si tienen éxito. Tú sufres daño radiante igual a la mitad del resultado total de los dados (sin sumar tu nivel), el cual no puede reducirse ni evitarse mediante resistencias o inmunidades (salvo por tu rasgo de nivel 20)."
      },
      {
        "nivel": 7,
        "nombre": "Aura de Devoción (Devotion)",
        "descripcion": "Emanas un aura de 10 pies de radio (30 pies en el nivel 18) que no atraviesa cobertura total. Cuando una criatura aliada dentro de tu aura recibe daño, puedes usar tu reacción para absorberlo: el aliado no recibe daño y tú sufres la cantidad total original en su lugar. Este daño transferido no puede reducirse por tus resistencias (salvo por el rasgo de nivel 20)."
      },
      {
        "nivel": 15,
        "nombre": "Guardia y Reflejo (Auto Guard & Reflect Shield)",
        "descripcion": "Mientras empuñes un escudo, obtienes los siguientes beneficios:\n\nAuto Guardia (Auto Guard): Cuando eres impactado por un ataque, puedes usar tu reacción para aumentar tu CA en +2 contra ese ataque. Puedes usar este rasgo un número de veces igual a tu modificador de Carisma, recuperando todos los usos tras un descanso largo.\n\nEscudo Reflejante (Reflect Shield): Una vez por turno, cuando una criatura a 5 pies de ti te impacta con un ataque cuerpo a cuerpo, el atacante recibe daño radiante igual a la mitad del daño que recibes + tu modificador de Carisma."
      },
      {
        "nivel": 20,
        "nombre": "Mártir del Sacrificio (Sacrifice)",
        "descripcion": "Como acción adicional, entras en estado de Sacrificio durante 1 minuto (una vez por descanso largo). Mientras permanezca activo:\n\nProtección Divina (Divine Protection): Obtienes resistencia a todo el daño, incluyendo el daño transferido por Aura de Devoción y el autodaño de Gran Cruz.\n\nSacrificio (Sacrifice): Una vez por turno, cuando impactas con un ataque de arma cuerpo a cuerpo, puedes reducir voluntariamente tus puntos de golpe actuales en hasta 15 puntos de golpe para infligir daño de fuerza adicional igual al doble de los puntos de golpe sacrificados.\n\nGloria Final: Si tus puntos de golpe se reducen a 0 mientras permaneces en este estado, antes de caer inconsciente puedes ejecutar inmediatamente una última acción de Gran Cruz sin gastar usos de Canalizar Divinidad, tras lo cual sufres los efectos normales de caer a 0 puntos de golpe."
      }
    ],
    "conjuros_subclase": {
      "tipo_regla": "siempre_preparados_sin_ocupar_limite",
      "lista": [
        {
          "nivel_clase": 3,
          "hechizos": [
            {
              "hechizo_id": 52,
              "nombre": "Escudo de Fe",
              "nivel_hechizo": 1,
              "exclusivo_ro": false
            },
            {
              "hechizo_id": 46,
              "nombre": "Duelo Forzado",
              "nivel_hechizo": 1,
              "exclusivo_ro": false
            }
          ]
        },
        {
          "nivel_clase": 5,
          "hechizos": [
            {
              "hechizo_id": 146,
              "nombre": "Vínculo Protector",
              "nivel_hechizo": 2,
              "exclusivo_ro": false
            },
            {
              "hechizo_id": 94,
              "nombre": "Arma Espiritual",
              "nivel_hechizo": 2,
              "exclusivo_ro": false
            }
          ]
        },
        {
          "nivel_clase": 9,
          "hechizos": [
            {
              "hechizo_id": 181,
              "nombre": "Manto del Cruzado",
              "nivel_hechizo": 3,
              "exclusivo_ro": false
            },
            {
              "hechizo_id": 165,
              "nombre": "Espíritus Guardianes",
              "nivel_hechizo": 3,
              "exclusivo_ro": false
            }
          ]
        },
        {
          "nivel_clase": 13,
          "hechizos": [
            {
              "hechizo_id": 214,
              "nombre": "Escudo de Fuego",
              "nivel_hechizo": 4,
              "exclusivo_ro": false
            },
            {
              "hechizo_id": 216,
              "nombre": "Guardián de la Fe",
              "nivel_hechizo": 4,
              "exclusivo_ro": false
            }
          ]
        },
        {
          "nivel_clase": 17,
          "hechizos": [
            {
              "hechizo_id": 238,
              "nombre": "Círculo de Poder",
              "nivel_hechizo": 5,
              "exclusivo_ro": false
            },
            {
              "hechizo_id": 266,
              "nombre": "Onda Destructiva",
              "nivel_hechizo": 5,
              "exclusivo_ro": false
            }
          ]
        }
      ]
    }
  },
  {
    "id": 17,
    "nombre": "Acechador",
    "clase_base": "Pícaro",
    "clase_base_id": 13,
    "arquetipo_ro": "Stalker",
    "nivel_subclase": 3,
    "fuente": "Homebrew RO — Acechador",
    "homebrew": true,
    "tematica": "Ragnarok Online",
    "descripcion": "Los Acechadores dominan la mímica marcial y el sabotaje quirúrgico para despojar a sus enemigos de armas, armaduras y encantamientos en pleno combate. Capaces de luchar tanto con dagas como con arcos largos, observan las técnicas y conjuros de sus rivales para replicarlos en su contra antes de desvanecerse sin dejar rastro.\n\nNivel 3: Ojo de Buitre y Hurto (Vulture's Eye & Steal)\n\nGanas competencia con arcos largos y en la habilidad Juego de Manos (si ya la posees, eliges otra habilidad de la lista de Pícaro).\n\nTienes ventaja en las pruebas de Destreza (Juego de Manos) realizadas para sustraer objetos de una criatura o deslizar elementos sobre ella sin ser detectado.\n\nNivel 3: Plagio (Plagiarism)\n\nCuando una criatura que puedas ver a 60 pies o menos (aliada o enemiga) lanza un conjuro, o cuando eres afectado por un ataque especial elemental que no sea un conjuro, puedes usar tu reacción para memorizarlo:\n\nCopiar Conjuros: El conjuro debe tener un tiempo de lanzamiento de 1 acción, 1 acción adicional o 1 reacción, y su nivel no puede superar tu máximo: trucos y hasta nivel 2 en nivel 3, nivel 4 en nivel 9, nivel 6 en nivel 13 y nivel 8 en nivel 17.\n\nLanzamiento Mimético: Lanzas el conjuro plagiado sin gastar espacios de conjuro ni componentes materiales sin coste en oro (manteniendo la concentración si corresponde). Tu aptitud mágica es la Destreza (CD = 8 + tu bonificador de competencia + tu modificador de Destreza; ataque de conjuro = tu bonificador de competencia + tu modificador de Destreza).\n\nEsencia Elemental: Si usas tu reacción ante un ataque especial no mágico que te inflija daño o te incluya en su área (como el aliento de un dragón o un rayo ocular), absorbes esa energía en lugar de un conjuro. La próxima vez que apliques tu Ataque Furtivo, puedes cambiar todo el daño de ese ataque al tipo absorbido e infligir 2d6 de daño adicional (3d6 en nivel 9, 4d6 en nivel 13 y 5d6 en nivel 17).\n\nMemoria y Usos: Solo puedes mantener un conjuro o esencia elemental a la vez (uno nuevo reemplaza al anterior, y se desvanece tras un descanso largo). Puedes lanzar conjuros plagiados o liberar esencias un número de veces igual a tu bonificador de competencia por descanso largo. De esos usos, solo puedes lanzar hasta dos conjuros de nivel 4 o 5 por descanso largo en total, y solo puedes lanzar un conjuro de nivel 6 o superior una vez por descanso largo.\n\nNivel 3: Despojar (Strip)\n\nUna vez por turno, cuando impactas a una criatura con un ataque de arma (cuerpo a cuerpo o a distancia dentro de 30 pies) en el que aplicas tu Ataque Furtivo, puedes activar un Despojo. El ataque inflige 1d6 de daño adicional (2d6 a partir del nivel 11) y el objetivo debe realizar una tirada de salvación de Destreza (CD = 8 + tu bonificador de competencia + tu modificador de Destreza); si falla, sufre uno de los siguientes efectos hasta el final de tu siguiente turno:\n\nDespojar Arma (Strip Weapon): El objetivo suelta un arma, escudo o foco de lanzamiento que sostenga (a tu elección), cayendo a sus pies. Si no utiliza equipo o no puede soltarlo, pierde su reacción hasta el inicio de tu siguiente turno y tiene desventaja en su próxima tirada de ataque.\n\nDespojar Yelmo (Strip Helm): El objetivo tiene desventaja en las tiradas de salvación de Constitución para mantener la Concentración y en sus tiradas de salvación de Inteligencia y Sabiduría.\n\nDespojar Armadura (Strip Armor): El objetivo pierde sus resistencias a un tipo de daño de tu elección (o al daño cortante, perforante y contundente) mientras dure el efecto; si no posee resistencias, la siguiente tirada de ataque contra él tiene ventaja. A partir del nivel 9, puedes optar en su lugar por disipar inmediatamente un conjuro beneficioso de nivel 3 o inferior sobre el objetivo (nivel 5 en nivel 13 y nivel 7 en nivel 17).\n\nPuedes usar este rasgo un número de veces igual a tu bonificador de competencia, recuperando todos los usos tras un descanso corto o largo.\n\nNivel 9: Rechazar Espada (Reject Sword)\n\nCuando utilizas tu rasgo de Pícaro Esquiva Asombrosa contra un ataque de arma cuerpo a cuerpo mientras empuñas un arma con la propiedad sutil, el atacante recibe daño igual a la mitad del daño original del ataque (del mismo tipo) y obtienes ventaja en tu próxima tirada de ataque contra esa criatura antes del final de tu siguiente turno.\n\nNivel 9: Preservar (Preserve)\n\nMemoria Sellada: Cuando copias un conjuro o esencia elemental con Plagio, puedes declararlo Preservado. No se sobrescribe al volver a usar Plagio y permanece grabado de forma indefinida, incluso tras descansos largos, hasta que decidas liberarlo. Puedes mantener un elemento preservado aparte de tu espacio activo de Plagio.\n\nMagia Furtiva: Cuando lanzas un conjuro plagiado que requiera una tirada de ataque de conjuro contra una única criatura, puedes aplicar tu daño de Ataque Furtivo si cumples los requisitos habituales (manteniendo el límite de una vez por turno).\n\nNivel 13: Paso de Acecho (Chase Walk)\n\nComo acción adicional, entras en estado de Paso de Acecho durante 1 minuto. Mientras permanezca activo:\n\nEres Invisible y no puedes ser detectado por Visión Verdadera (Truesight) ni por conjuros que revelen criaturas invisibles (como Ver Invisibilidad). Sin embargo, dejas huellas tenues que se desvanecen al inicio de tu siguiente turno; una criatura que use su acción para examinarlas puede superar una prueba de Sabiduría (Percepción) contra tu CD de Despojar para conocer tu dirección.\n\nTu velocidad aumenta en 15 pies, ignoras el terreno difícil no mágico y tu movimiento no provoca ataques de oportunidad.\n\nRuptura de Sigilo: El efecto termina inmediatamente si atacas, lanzas un conjuro, quedas incapacitado o eres alcanzado por el área de efecto de un ataque, conjuro o habilidad en área (incluso si evitas todo el daño con Evasión).\n\nCierre Confinado (Close Confine): Al salir voluntariamente de Paso de Acecho impactando con un ataque de arma, tienes ventaja en esa tirada de ataque, infliges 2d6 de daño adicional y el objetivo debe superar una tirada de salvación de Fuerza o Destreza (a elección del objetivo, contra tu CD de Despojar) o quedar Apresado (Restrained) hasta el inicio de tu siguiente turno.\n\nPuedes usar este rasgo un número de veces igual a tu bonificador de competencia, recuperando todos los usos tras un descanso largo.\n\nNivel 13: Vorágine (Maelstrom)\n\nSiempre que utilices tu reacción de Plagio para copiar un conjuro hostil que te tenga como objetivo o te incluya en su área de efecto, obtienes ventaja en la tirada de salvación contra ese conjuro y resistencia al daño que te inflija ese lanzamiento.\n\nNivel 17: Despojo Total (Full Strip)\n\nCuando impactas a una criatura con un ataque de arma (cuerpo a cuerpo o a distancia dentro de 30 pies) aplicando tu Ataque Furtivo, puedes declarar un Despojo Total sin gastar usos de Despojar (una vez por descanso corto o largo). El objetivo debe realizar una tirada de salvación de Destreza (CD = 8 + tu bonificador de competencia + tu modificador de Destreza):\n\nFallo: El ataque inflige 4d6 de daño adicional y la criatura sufre simultáneamente todos estos efectos hasta el final de tu siguiente turno:\n\nStrip Weapon Absoluto: Suelta cualquier arma, escudo o foco que sostenga; si no depende de equipo, tiene desventaja en todas sus tiradas de ataque y pierde su reacción.\n\nStrip Helm y Ruptura Arcana: Todos los conjuros beneficiosos de nivel 7 o inferior sobre el objetivo se disipan inmediatamente, su Concentración se rompe automáticamente y sufre desventaja en salvaciones de Inteligencia y Sabiduría.\n\nStrip Armor Absoluto: Pierde todas sus resistencias al daño, sus inmunidades al daño se tratan como resistencias y sufre vulnerabilidad al daño del siguiente ataque o conjuro que le impacte antes del final de tu siguiente turno.\n\nÉxito: Recibe 2d6 de daño adicional y puedes aplicarle uno de los efectos básicos de Despojar sin gastar usos.\n\nNivel 17: Reproducir (Reproduce)\n\nPuedes copiar conjuros de hasta nivel 8 con Plagio y mantener hasta dos conjuros o esencias Preservadas al mismo tiempo (además de tu espacio activo de Plagio).\n\nReflejo Instantáneo: Una vez por descanso largo, cuando usas tu reacción para copiar un conjuro enemigo con un tiempo de lanzamiento de 1 acción, puedes lanzarlo inmediatamente como parte de esa misma reacción (gastando un uso de Plagio).",
    "rasgos_por_nivel": [
      {
        "nivel": 3,
        "nombre": "Ojo de Buitre y Hurto (Vulture's Eye & Steal)",
        "descripcion": "Ganas competencia con arcos largos y en la habilidad Juego de Manos (si ya la posees, eliges otra habilidad de la lista de Pícaro).\n\nTienes ventaja en las pruebas de Destreza (Juego de Manos) realizadas para sustraer objetos de una criatura o deslizar elementos sobre ella sin ser detectado."
      },
      {
        "nivel": 3,
        "nombre": "Plagio (Plagiarism)",
        "descripcion": "Cuando una criatura que puedas ver a 60 pies o menos (aliada o enemiga) lanza un conjuro, o cuando eres afectado por un ataque especial elemental que no sea un conjuro, puedes usar tu reacción para memorizarlo:\n\nCopiar Conjuros: El conjuro debe tener un tiempo de lanzamiento de 1 acción, 1 acción adicional o 1 reacción, y su nivel no puede superar tu máximo: trucos y hasta nivel 2 en nivel 3, nivel 4 en nivel 9, nivel 6 en nivel 13 y nivel 8 en nivel 17.\n\nLanzamiento Mimético: Lanzas el conjuro plagiado sin gastar espacios de conjuro ni componentes materiales sin coste en oro (manteniendo la concentración si corresponde). Tu aptitud mágica es la Destreza (CD = 8 + tu bonificador de competencia + tu modificador de Destreza; ataque de conjuro = tu bonificador de competencia + tu modificador de Destreza).\n\nEsencia Elemental: Si usas tu reacción ante un ataque especial no mágico que te inflija daño o te incluya en su área (como el aliento de un dragón o un rayo ocular), absorbes esa energía en lugar de un conjuro. La próxima vez que apliques tu Ataque Furtivo, puedes cambiar todo el daño de ese ataque al tipo absorbido e infligir 2d6 de daño adicional (3d6 en nivel 9, 4d6 en nivel 13 y 5d6 en nivel 17).\n\nMemoria y Usos: Solo puedes mantener un conjuro o esencia elemental a la vez (uno nuevo reemplaza al anterior, y se desvanece tras un descanso largo). Puedes lanzar conjuros plagiados o liberar esencias un número de veces igual a tu bonificador de competencia por descanso largo. De esos usos, solo puedes lanzar hasta dos conjuros de nivel 4 o 5 por descanso largo en total, y solo puedes lanzar un conjuro de nivel 6 o superior una vez por descanso largo."
      },
      {
        "nivel": 3,
        "nombre": "Despojar (Strip)",
        "descripcion": "Una vez por turno, cuando impactas a una criatura con un ataque de arma (cuerpo a cuerpo o a distancia dentro de 30 pies) en el que aplicas tu Ataque Furtivo, puedes activar un Despojo. El ataque inflige 1d6 de daño adicional (2d6 a partir del nivel 11) y el objetivo debe realizar una tirada de salvación de Destreza (CD = 8 + tu bonificador de competencia + tu modificador de Destreza); si falla, sufre uno de los siguientes efectos hasta el final de tu siguiente turno:\n\nDespojar Arma (Strip Weapon): El objetivo suelta un arma, escudo o foco de lanzamiento que sostenga (a tu elección), cayendo a sus pies. Si no utiliza equipo o no puede soltarlo, pierde su reacción hasta el inicio de tu siguiente turno y tiene desventaja en su próxima tirada de ataque.\n\nDespojar Yelmo (Strip Helm): El objetivo tiene desventaja en las tiradas de salvación de Constitución para mantener la Concentración y en sus tiradas de salvación de Inteligencia y Sabiduría.\n\nDespojar Armadura (Strip Armor): El objetivo pierde sus resistencias a un tipo de daño de tu elección (o al daño cortante, perforante y contundente) mientras dure el efecto; si no posee resistencias, la siguiente tirada de ataque contra él tiene ventaja. A partir del nivel 9, puedes optar en su lugar por disipar inmediatamente un conjuro beneficioso de nivel 3 o inferior sobre el objetivo (nivel 5 en nivel 13 y nivel 7 en nivel 17).\n\nPuedes usar este rasgo un número de veces igual a tu bonificador de competencia, recuperando todos los usos tras un descanso corto o largo."
      },
      {
        "nivel": 9,
        "nombre": "Rechazar Espada (Reject Sword)",
        "descripcion": "Cuando utilizas tu rasgo de Pícaro Esquiva Asombrosa contra un ataque de arma cuerpo a cuerpo mientras empuñas un arma con la propiedad sutil, el atacante recibe daño igual a la mitad del daño original del ataque (del mismo tipo) y obtienes ventaja en tu próxima tirada de ataque contra esa criatura antes del final de tu siguiente turno."
      },
      {
        "nivel": 9,
        "nombre": "Preservar (Preserve)",
        "descripcion": "Memoria Sellada: Cuando copias un conjuro o esencia elemental con Plagio, puedes declararlo Preservado. No se sobrescribe al volver a usar Plagio y permanece grabado de forma indefinida, incluso tras descansos largos, hasta que decidas liberarlo. Puedes mantener un elemento preservado aparte de tu espacio activo de Plagio.\n\nMagia Furtiva: Cuando lanzas un conjuro plagiado que requiera una tirada de ataque de conjuro contra una única criatura, puedes aplicar tu daño de Ataque Furtivo si cumples los requisitos habituales (manteniendo el límite de una vez por turno)."
      },
      {
        "nivel": 13,
        "nombre": "Paso de Acecho (Chase Walk)",
        "descripcion": "Como acción adicional, entras en estado de Paso de Acecho durante 1 minuto. Mientras permanezca activo:\n\nEres Invisible y no puedes ser detectado por Visión Verdadera (Truesight) ni por conjuros que revelen criaturas invisibles (como Ver Invisibilidad). Sin embargo, dejas huellas tenues que se desvanecen al inicio de tu siguiente turno; una criatura que use su acción para examinarlas puede superar una prueba de Sabiduría (Percepción) contra tu CD de Despojar para conocer tu dirección.\n\nTu velocidad aumenta en 15 pies, ignoras el terreno difícil no mágico y tu movimiento no provoca ataques de oportunidad.\n\nRuptura de Sigilo: El efecto termina inmediatamente si atacas, lanzas un conjuro, quedas incapacitado o eres alcanzado por el área de efecto de un ataque, conjuro o habilidad en área (incluso si evitas todo el daño con Evasión).\n\nCierre Confinado (Close Confine): Al salir voluntariamente de Paso de Acecho impactando con un ataque de arma, tienes ventaja en esa tirada de ataque, infliges 2d6 de daño adicional y el objetivo debe superar una tirada de salvación de Fuerza o Destreza (a elección del objetivo, contra tu CD de Despojar) o quedar Apresado (Restrained) hasta el inicio de tu siguiente turno.\n\nPuedes usar este rasgo un número de veces igual a tu bonificador de competencia, recuperando todos los usos tras un descanso largo."
      },
      {
        "nivel": 13,
        "nombre": "Vorágine (Maelstrom)",
        "descripcion": "Siempre que utilices tu reacción de Plagio para copiar un conjuro hostil que te tenga como objetivo o te incluya en su área de efecto, obtienes ventaja en la tirada de salvación contra ese conjuro y resistencia al daño que te inflija ese lanzamiento."
      },
      {
        "nivel": 17,
        "nombre": "Despojo Total (Full Strip)",
        "descripcion": "Cuando impactas a una criatura con un ataque de arma (cuerpo a cuerpo o a distancia dentro de 30 pies) aplicando tu Ataque Furtivo, puedes declarar un Despojo Total sin gastar usos de Despojar (una vez por descanso corto o largo). El objetivo debe realizar una tirada de salvación de Destreza (CD = 8 + tu bonificador de competencia + tu modificador de Destreza):\n\nFallo: El ataque inflige 4d6 de daño adicional y la criatura sufre simultáneamente todos estos efectos hasta el final de tu siguiente turno:\n\nStrip Weapon Absoluto: Suelta cualquier arma, escudo o foco que sostenga; si no depende de equipo, tiene desventaja en todas sus tiradas de ataque y pierde su reacción.\n\nStrip Helm y Ruptura Arcana: Todos los conjuros beneficiosos de nivel 7 o inferior sobre el objetivo se disipan inmediatamente, su Concentración se rompe automáticamente y sufre desventaja en salvaciones de Inteligencia y Sabiduría.\n\nStrip Armor Absoluto: Pierde todas sus resistencias al daño, sus inmunidades al daño se tratan como resistencias y sufre vulnerabilidad al daño del siguiente ataque o conjuro que le impacte antes del final de tu siguiente turno.\n\nÉxito: Recibe 2d6 de daño adicional y puedes aplicarle uno de los efectos básicos de Despojar sin gastar usos."
      },
      {
        "nivel": 17,
        "nombre": "Reproducir (Reproduce)",
        "descripcion": "Puedes copiar conjuros de hasta nivel 8 con Plagio y mantener hasta dos conjuros o esencias Preservadas al mismo tiempo (además de tu espacio activo de Plagio).\n\nReflejo Instantáneo: Una vez por descanso largo, cuando usas tu reacción para copiar un conjuro enemigo con un tiempo de lanzamiento de 1 acción, puedes lanzarlo inmediatamente como parte de esa misma reacción (gastando un uso de Plagio)."
      }
    ],
    "conjuros_subclase": null
  },
  {
    "id": 18,
    "nombre": "Cruz de Guillotina",
    "clase_base": "Pícaro",
    "clase_base_id": 13,
    "arquetipo_ro": "Assassin Cross / Guillotine Cross",
    "nivel_subclase": 3,
    "fuente": "Homebrew RO — Cruz de Guillotina",
    "homebrew": true,
    "tematica": "Ragnarok Online",
    "descripcion": "Los miembros de la orden Cruz de Guillotina alteran su fisiología mediante alquimia prohibida para dominar toxinas capaces de corroer incluso a espectros y constructos. Combinando el combate ambidiestro con ráfagas que rompen la barrera del sonido, convierten cada enfrentamiento en una ejecución relámpago.\n\nNivel 3: Encantar Veneno y Dominio de Katar (Enchant Poison & Katar Mastery)\n\nAlquimia Letal: Ganas competencia con el Kit de Envenenador, puedes manipular y aplicar venenos sin riesgo de autolesión, obtienes resistencia al daño de veneno y tienes ventaja en las tiradas de salvación contra el estado Envenenado (Poisoned).\n\nDominio de Katar: Cuando realizas la acción de Atacar empuñando dos armas con la propiedad ligera (como dagas o katars), puedes realizar el ataque con tu arma secundaria como parte de esa misma acción de Atacar en lugar de usar tu acción adicional (una vez por turno). No sumas tu modificador de característica al daño de este segundo golpe hasta el nivel 9, a menos que un Estilo de Combate lo permita, y atacar de esta forma te impide realizar otro ataque con arma usando tu acción adicional durante ese mismo turno.\n\nNivel 3: Encantar Veneno Mortal (Enchant Deadly Poison)\n\nComo acción adicional, imbuyes tus armas con una toxina espiritual durante 1 minuto. Mientras permanezca activa:\n\nTodo tu daño de arma y de Ataque Furtivo se convierte en daño de veneno.\n\nEste daño ignora la resistencia al daño de veneno (y a partir del nivel 13, trata la inmunidad al daño de veneno como si fuera resistencia).\n\nCada ataque con arma que impactes durante tu propio turno inflige daño de veneno adicional igual a la mitad de tu bonificador de competencia (redondeado hacia arriba).\n\nPuedes usar este rasgo un número de veces igual a tu bonificador de competencia, recuperando todos los usos al finalizar un descanso largo.\n\nNivel 9: Golpe Sónico (Sonic Blow)\n\nAtaque Doble (Double Attack): Ahora sumas tu modificador de característica al daño del ataque con arma secundaria de Dominio de Katar.\n\nRáfaga Sónica: Cuando impactas a una criatura y aplicas tu Ataque Furtivo, puedes desatar una ráfaga de impactos para añadir 2d6 de daño adicional (3d6 en nivel 13 y 4d6 en nivel 17).\n\nReactivo de Veneno (Poison React): Si tienes activo Encantar Veneno Mortal al usar Ráfaga Sónica, añades 1d6 de daño adicional y el objetivo debe superar una tirada de salvación de Constitución (CD = 8 + tu bonificador de competencia + tu modificador de Destreza) o quedar Aturdido (Stunned) hasta el final de tu siguiente turno.\n\nPuedes usar Ráfaga Sónica un número de veces igual a la mitad de tu bonificador de competencia (redondeado hacia arriba), recuperando todos los usos tras un descanso largo.\n\nNivel 13: Camuflaje (Cloaking)\n\nComo acción adicional, te vuelves Invisible hasta el inicio de tu siguiente turno, o hasta que realices un ataque o lances un conjuro:\n\nMaestría de Paredes: Si activas este rasgo estando adyacente a una pared u obstáculo vertical, la invisibilidad dura hasta 1 minuto (o hasta que te separes de la superficie, ataques o lances un conjuro) y tu velocidad de movimiento se duplica mientras permanezcas camuflado junto a la superficie.\n\nEmboscada: Si atacas saliendo inmediatamente de Camuflaje, tienes ventaja en la tirada de ataque y sumas la mitad de tu nivel de Pícaro (redondeado hacia arriba) al daño del primer impacto.\n\nPuedes usar este rasgo un número de veces igual a la mitad de tu bonificador de competencia (redondeado hacia arriba), recuperando todos los usos tras un descanso largo.\n\nNivel 17: Asalto de Meteoros (Meteor Assault)\n\nMientras tengas activo Encantar Veneno Mortal, puedes usar tu acción para desatar una onda cortante en un radio de 10 pies centrado en ti. Todas las criaturas en el área deben realizar una tirada de salvación de Destreza (CD = 8 + tu bonificador de competencia + tu modificador de Destreza):\n\nFallo: Reciben daño de veneno igual a daño de tu arma + tu modificador de Destreza + tu daño de Ataque Furtivo + tu daño adicional de Encantar Veneno Mortal + 1d6 (Reactivo de Veneno).\n\nÉxito: Reciben la mitad del daño.\n\nUna vez utilizado, no puedes volver a usar este rasgo hasta finalizar un descanso corto o largo.\n\nNivel 17: Aceleración Sónica (Sonic Acceleration)\n\nMientras empuñes un arma con la propiedad ligera en cada mano y tengas activo Encantar Veneno Mortal, puedes aplicar tu Ataque Furtivo una segunda vez durante tu turno contra el mismo objetivo utilizando la mitad de tus dados de Ataque Furtivo (redondeado hacia abajo). No puedes activar Ráfaga Sónica en este segundo impacto, y en cualquier ronda en la que utilices este rasgo no puedes volver a aplicar tu Ataque Furtivo fuera de tu turno hasta el inicio de tu siguiente turno. Puedes usar este rasgo un número de veces igual a la mitad de tu bonificador de competencia (redondeado hacia arriba), recuperando todos los usos al finalizar un descanso largo.",
    "rasgos_por_nivel": [
      {
        "nivel": 3,
        "nombre": "Encantar Veneno y Dominio de Katar (Enchant Poison & Katar Mastery)",
        "descripcion": "Alquimia Letal: Ganas competencia con el Kit de Envenenador, puedes manipular y aplicar venenos sin riesgo de autolesión, obtienes resistencia al daño de veneno y tienes ventaja en las tiradas de salvación contra el estado Envenenado (Poisoned).\n\nDominio de Katar: Cuando realizas la acción de Atacar empuñando dos armas con la propiedad ligera (como dagas o katars), puedes realizar el ataque con tu arma secundaria como parte de esa misma acción de Atacar en lugar de usar tu acción adicional (una vez por turno). No sumas tu modificador de característica al daño de este segundo golpe hasta el nivel 9, a menos que un Estilo de Combate lo permita, y atacar de esta forma te impide realizar otro ataque con arma usando tu acción adicional durante ese mismo turno."
      },
      {
        "nivel": 3,
        "nombre": "Encantar Veneno Mortal (Enchant Deadly Poison)",
        "descripcion": "Como acción adicional, imbuyes tus armas con una toxina espiritual durante 1 minuto. Mientras permanezca activa:\n\nTodo tu daño de arma y de Ataque Furtivo se convierte en daño de veneno.\n\nEste daño ignora la resistencia al daño de veneno (y a partir del nivel 13, trata la inmunidad al daño de veneno como si fuera resistencia).\n\nCada ataque con arma que impactes durante tu propio turno inflige daño de veneno adicional igual a la mitad de tu bonificador de competencia (redondeado hacia arriba).\n\nPuedes usar este rasgo un número de veces igual a tu bonificador de competencia, recuperando todos los usos al finalizar un descanso largo."
      },
      {
        "nivel": 9,
        "nombre": "Golpe Sónico (Sonic Blow)",
        "descripcion": "Ataque Doble (Double Attack): Ahora sumas tu modificador de característica al daño del ataque con arma secundaria de Dominio de Katar.\n\nRáfaga Sónica: Cuando impactas a una criatura y aplicas tu Ataque Furtivo, puedes desatar una ráfaga de impactos para añadir 2d6 de daño adicional (3d6 en nivel 13 y 4d6 en nivel 17).\n\nReactivo de Veneno (Poison React): Si tienes activo Encantar Veneno Mortal al usar Ráfaga Sónica, añades 1d6 de daño adicional y el objetivo debe superar una tirada de salvación de Constitución (CD = 8 + tu bonificador de competencia + tu modificador de Destreza) o quedar Aturdido (Stunned) hasta el final de tu siguiente turno.\n\nPuedes usar Ráfaga Sónica un número de veces igual a la mitad de tu bonificador de competencia (redondeado hacia arriba), recuperando todos los usos tras un descanso largo."
      },
      {
        "nivel": 13,
        "nombre": "Camuflaje (Cloaking)",
        "descripcion": "Como acción adicional, te vuelves Invisible hasta el inicio de tu siguiente turno, o hasta que realices un ataque o lances un conjuro:\n\nMaestría de Paredes: Si activas este rasgo estando adyacente a una pared u obstáculo vertical, la invisibilidad dura hasta 1 minuto (o hasta que te separes de la superficie, ataques o lances un conjuro) y tu velocidad de movimiento se duplica mientras permanezcas camuflado junto a la superficie.\n\nEmboscada: Si atacas saliendo inmediatamente de Camuflaje, tienes ventaja en la tirada de ataque y sumas la mitad de tu nivel de Pícaro (redondeado hacia arriba) al daño del primer impacto.\n\nPuedes usar este rasgo un número de veces igual a la mitad de tu bonificador de competencia (redondeado hacia arriba), recuperando todos los usos tras un descanso largo."
      },
      {
        "nivel": 17,
        "nombre": "Asalto de Meteoros (Meteor Assault)",
        "descripcion": "Mientras tengas activo Encantar Veneno Mortal, puedes usar tu acción para desatar una onda cortante en un radio de 10 pies centrado en ti. Todas las criaturas en el área deben realizar una tirada de salvación de Destreza (CD = 8 + tu bonificador de competencia + tu modificador de Destreza):\n\nFallo: Reciben daño de veneno igual a daño de tu arma + tu modificador de Destreza + tu daño de Ataque Furtivo + tu daño adicional de Encantar Veneno Mortal + 1d6 (Reactivo de Veneno).\n\nÉxito: Reciben la mitad del daño.\n\nUna vez utilizado, no puedes volver a usar este rasgo hasta finalizar un descanso corto o largo."
      },
      {
        "nivel": 17,
        "nombre": "Aceleración Sónica (Sonic Acceleration)",
        "descripcion": "Mientras empuñes un arma con la propiedad ligera en cada mano y tengas activo Encantar Veneno Mortal, puedes aplicar tu Ataque Furtivo una segunda vez durante tu turno contra el mismo objetivo utilizando la mitad de tus dados de Ataque Furtivo (redondeado hacia abajo). No puedes activar Ráfaga Sónica en este segundo impacto, y en cualquier ronda en la que utilices este rasgo no puedes volver a aplicar tu Ataque Furtivo fuera de tu turno hasta el inicio de tu siguiente turno. Puedes usar este rasgo un número de veces igual a la mitad de tu bonificador de competencia (redondeado hacia arriba), recuperando todos los usos al finalizar un descanso largo."
      }
    ],
    "conjuros_subclase": null
  }
];
