window.DND_DATA = window.DND_DATA || {};
window.DND_DATA.reglas_ro = {
  "version": "Completo (Parte 1 + Parte 2)",
  "tematica": "Ragnarok Online para D&D 5e",
  "multiclase": [
    {
      "clase": "Novice",
      "clase_id": 19,
      "permite_multiclase": false,
      "nota": "El Novice no puede multiclasear (ni entrar ni salir); su subclase Super Novice reemplaza el multiclaseo tradicional."
    }
  ],
  "reglas_compartidas": [
    {
      "nombre": "Tambor en el Campo de Batalla (Ensemble)",
      "requisito": "Un bardo del Colegio del Arlequín y un bardo del Colegio de la Danza de nivel 6 o superior a 30 pies o menos uno del otro que puedan verse u oírse.",
      "activacion": "Uno usa acción adicional + 1 Inspiración Bárdica; el otro usa reacción + 1 Inspiración Bárdica.",
      "efecto": "Hasta 6 criaturas aliadas a elección (pudiendo incluirse mutuamente) a 30 pies o menos de cualquiera de los dos reciben un dado de Inspiración Bárdica (usando el dado de mayor tamaño entre ambos bardos, dura 10 minutos).",
      "frecuencia": "Una vez por descanso corto o largo por pareja de bardos."
    }
  ],
  "companeros": {
    "homunculo_creador": {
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
  "resumen_completo": {
    "total_clases_base": 1,
    "total_subclases_para_clases_oficiales": 18,
    "total_hechizos_exclusivos": 31,
    "rango_ids_hechizos": "501-531",
    "clases_base": [
      {
        "id": 19,
        "nombre": "Novice",
        "subclases": [
          "Super Novice"
        ]
      }
    ],
    "subclases_por_clase_oficial": {
      "Artificiero": [
        {
          "id": 1,
          "nombre": "El Creador (Alquimista)",
          "arquetipo_ro": "Creator / Alchemist",
          "nivel_subclase": 3
        }
      ],
      "Bárbaro": [
        {
          "id": 2,
          "nombre": "Senda de la Forja Incandescente",
          "arquetipo_ro": "Whitesmith",
          "nivel_subclase": 3
        }
      ],
      "Bardo": [
        {
          "id": 3,
          "nombre": "Colegio de la Danza",
          "arquetipo_ro": "Gypsy",
          "nivel_subclase": 3
        },
        {
          "id": 4,
          "nombre": "Colegio del Arlequín",
          "arquetipo_ro": "Clown",
          "nivel_subclase": 3
        }
      ],
      "Brujo": [
        {
          "id": 5,
          "nombre": "Los Espíritus Ancestrales (Vínculo de Alma)",
          "arquetipo_ro": "Soul Linker",
          "nivel_subclase": 1
        }
      ],
      "Clérigo": [
        {
          "id": 6,
          "nombre": "Dominio del Sumo Sacerdote",
          "arquetipo_ro": "Acolyte / Priest / High Priest",
          "nivel_subclase": 1
        }
      ],
      "Explorador": [
        {
          "id": 7,
          "nombre": "Francotirador",
          "arquetipo_ro": "Sniper",
          "nivel_subclase": 3
        },
        {
          "id": 8,
          "nombre": "Ninja",
          "arquetipo_ro": "Ninja",
          "nivel_subclase": 3
        }
      ],
      "Guerrero": [
        {
          "id": 9,
          "nombre": "Caballero Soberano",
          "arquetipo_ro": "Lord Knight (Senda de la Lanza)",
          "nivel_subclase": 3
        },
        {
          "id": 10,
          "nombre": "Pistolero",
          "arquetipo_ro": "Gunslinger",
          "nivel_subclase": 3
        },
        {
          "id": 11,
          "nombre": "Señor de la Hoja",
          "arquetipo_ro": "Lord Knight (Senda del Mandoble)",
          "nivel_subclase": 3
        }
      ],
      "Mago": [
        {
          "id": 12,
          "nombre": "Escuela de Alta Magia",
          "arquetipo_ro": "Wizard / High Wizard",
          "nivel_subclase": 2
        },
        {
          "id": 13,
          "nombre": "Escuela del Profesor",
          "arquetipo_ro": "Sage / Professor",
          "nivel_subclase": 2
        }
      ],
      "Monje": [
        {
          "id": 14,
          "nombre": "Camino del Asura",
          "arquetipo_ro": "Champion",
          "nivel_subclase": 3
        },
        {
          "id": 15,
          "nombre": "Camino del Gladiador Estelar",
          "arquetipo_ro": "Taekwon / Star Gladiator",
          "nivel_subclase": 3
        }
      ],
      "Paladín": [
        {
          "id": 16,
          "nombre": "Juramento del Cruzado",
          "arquetipo_ro": "Crusader / Paladin",
          "nivel_subclase": 3
        }
      ],
      "Pícaro": [
        {
          "id": 17,
          "nombre": "Acechador",
          "arquetipo_ro": "Stalker",
          "nivel_subclase": 3
        },
        {
          "id": 18,
          "nombre": "Cruz de Guillotina",
          "arquetipo_ro": "Assassin Cross / Guillotine Cross",
          "nivel_subclase": 3
        }
      ]
    }
  }
};
