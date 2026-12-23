/* nucleo.js — Motor unificado del Creador de Personajes D&D 5e (v1.5.0)
   Soporta window.DND_MODE = 'oficial' | 'homebrew' | 'ro'
   Guárdalo dentro de la carpeta app/ junto a app/estilos.css (no requiere editar los HTML).
*/
(function() {
  window.DND_DATA = window.DND_DATA || {};
  const DATA = window.DND_DATA;
  const MODE = String(window.DND_MODE || "oficial").toLowerCase(); // "oficial" | "homebrew" | "ro"
  const IS_HB = MODE === "homebrew";
  const IS_RO = MODE === "ro";
  const IS_OF = !IS_HB && !IS_RO;

  const STORAGE_KEY = IS_HB ? "dnd5e_char_homebrew_v1" : IS_RO ? "dnd5e_char_ro_v1" : "dnd5e_char_editorial_v2";

  // Inyecta estilos complementarios para no requerir cambios en app/estilos.css ni en los HTML
  (function injectExtraCss() {
    if (document.getElementById("nucleoExtraCss")) return;
    const st = document.createElement("style");
    st.id = "nucleoExtraCss";
    st.textContent = `
      html,body,#app{overflow-anchor:none;}
      .roster-bar{max-width:1320px;margin:0 auto;padding:6px 18px;border-top:1px dashed var(--border);display:flex;gap:8px;align-items:center;flex-wrap:wrap;background:var(--bg-surface);font-size:12px;}
      .roster-bar select{min-width:210px;max-width:300px;padding:4px 8px;font-size:12px;font-weight:700;}
      .roster-meta{margin-left:auto;display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;}
      .ver-pill{font-size:10.5px;font-weight:700;padding:2px 8px;border-radius:99px;background:var(--bg-subtle);border:1px solid var(--border);color:var(--ink-muted);letter-spacing:.2px;}
      .warn-pill{font-size:10.5px;font-weight:700;padding:2px 8px;border-radius:99px;background:var(--err-soft);border:1px solid var(--err);color:var(--err);cursor:pointer;}
      .carry-bar{height:7px;background:var(--bg-subtle);border-radius:99px;overflow:hidden;margin-top:5px;border:1px solid var(--border);}
      .carry-fill{height:100%;background:var(--ok);transition:width .2s;}
      .carry-fill.warn{background:var(--gold);}
      .carry-fill.over{background:var(--err);}
      .opt-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(265px,1fr));gap:6px;margin-top:6px;}
      .uses-badge-inline{display:inline-flex;align-items:center;gap:5px;padding:2px 7px;border-radius:4px;background:var(--bg-card);border:1px solid var(--border);font-size:11px;color:var(--ink-muted);}
      .uses-box-mini{display:inline-block;width:10px;height:10px;border:1.4px solid var(--accent);border-radius:2px;background:var(--bg-card);vertical-align:-1px;margin-left:2px;}
      .start-eq-box{background:var(--bg-subtle);border:1px solid var(--border);border-left:4px solid var(--gold);border-radius:6px;padding:10px 12px;margin-bottom:14px;font-size:12px;}
      .start-eq-list{list-style:none;margin:7px 0 0;padding:0;display:flex;flex-direction:column;gap:5px;}
      .start-eq-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:5px 8px;border-radius:5px;background:var(--bg-card);border:1px solid var(--border);}
      .start-eq-row.done{background:var(--ok-soft);border-color:var(--ok);}
      .start-eq-or{font-size:10.5px;font-weight:800;color:var(--ink-muted);text-transform:uppercase;padding:0 2px;}
      .start-eq-opt{display:inline-flex;align-items:center;gap:5px;flex-wrap:wrap;}
      .start-eq-btn{padding:2px 7px !important;font-size:11px !important;line-height:1.3;}
      .spell-limit-banner{margin:0 0 10px;padding:8px 11px;border-radius:6px;font-size:12px;border-left:4px solid var(--gold);background:var(--gold-soft);}
      .spell-limit-banner.full{border-left-color:var(--ok);background:var(--ok-soft);}
      .spell-limit-banner.over{border-left-color:var(--err);background:var(--err-soft);}
      .auto-spells-box{background:var(--bg-subtle);border:1px solid var(--border);border-left:4px solid var(--ok);border-radius:6px;padding:10px 12px;margin-bottom:12px;}
      .auto-spells-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:6px;margin-top:8px;}
      .auto-spell-card{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 9px;background:var(--bg-card);border:1px solid var(--border);border-radius:5px;font-size:12px;}
      .auto-hidden-bar{margin-top:8px;padding-top:7px;border-top:1px dashed var(--border);display:flex;gap:6px;flex-wrap:wrap;align-items:center;font-size:11.5px;color:var(--ink-muted);}
      .race-results-box{border:1px solid var(--border-strong);border-radius:6px;background:var(--bg-card);max-height:185px;overflow-y:auto;margin-bottom:9px;box-shadow:var(--shadow);}
      .race-result-item{width:100%;text-align:left;border:none;border-bottom:1px solid var(--border);background:transparent;color:var(--ink);padding:6px 10px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:12px;}
      .race-result-item:last-child{border-bottom:none;}
      .race-result-item:hover{background:var(--accent-soft);}
      .race-result-item.active{background:var(--ok-soft);font-weight:700;}
      .prose-rich{font-size:13px;line-height:1.58;color:var(--ink);}
      .prose-rich p{margin:0 0 9px;}
      .prose-rich ul{margin:4px 0 10px 20px;padding:0;}
      .prose-rich li{margin-bottom:4px;line-height:1.5;}
      .prose-subhead{font-family:Georgia,serif;font-weight:700;font-size:0.97rem;color:var(--accent);margin:13px 0 6px;padding-bottom:2px;border-bottom:1px dashed var(--border);}
      .prose-feat-card{margin:0 0 14px;padding-bottom:10px;border-bottom:1px solid var(--border);}
      .prose-feat-card:last-child{border-bottom:none;margin-bottom:0;padding-bottom:0;}
      .prose-feat-head{display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap;margin:0 0 7px;padding-bottom:3px;border-bottom:1.5px solid var(--accent);}
      .prose-feat-title{font-family:Georgia,serif;font-size:1.03rem;font-weight:700;color:var(--accent);}
      .prose-feat-lvl{font-size:11px;font-weight:700;padding:1px 8px;border-radius:99px;background:var(--accent-soft);color:var(--accent);white-space:nowrap;}
      @media (min-width: 769px) {
        .nav-tabs{overflow-x:visible !important;flex-wrap:wrap;align-items:center;gap:2px;padding:0 10px;}
        .nav-tabs .tab-btn{padding:8px 9px;font-size:12.2px;gap:4px;}
        .nav-tabs .tab-btn.tab-sheet{margin-left:auto;}
      }
      @media (max-width: 768px) {
        .nav-tabs{overflow-x:auto !important;flex-wrap:nowrap;-webkit-overflow-scrolling:touch;scrollbar-width:thin;}
      }
      @media print { .roster-bar { display:none !important; } }
    `;
    document.head.appendChild(st);
  })();
  const APP_VERSION = "v1.5.0";
  const MODE_LABEL = IS_HB ? "Homebrew" : IS_RO ? "Ragnarok Online" : "Oficial";
  const EXPORT_SUFFIX = IS_HB ? "_DnD5e_Homebrew.json" : IS_RO ? "_DnD5e_RO.json" : "_DnD5e.json";
  let DATA_WARNINGS = [];
  let _compatCollisions = [];

  // Compatibilidad e integración modular según el modo activo (oficial / homebrew / ro)
  function compat() {
    if (!DATA._rawClases && Array.isArray(DATA.clases)) {
      DATA._rawClases = DATA.clases;
    }
    const eq = DATA.equipo || {};

    if (IS_HB) {
      DATA.clases = Array.isArray(DATA.clases_homebrew) ? DATA.clases_homebrew : [];
      if (DATA.multiclase_homebrew) {
        DATA.multiclase = DATA.multiclase || {};
        DATA.multiclase.requisitos = DATA.multiclase_homebrew.requisitos || [];
        DATA.multiclase.competencias = DATA.multiclase_homebrew.competencias || [];
      }
      if (DATA.equipo_homebrew && Array.isArray(DATA.equipo_homebrew.armas_shinobi) && Array.isArray(eq.armas)) {
        const byId = new Map(eq.armas.map(a => [a.id, a]));
        DATA.equipo_homebrew.armas_shinobi.forEach(w => {
          if (!byId.has(w.id)) { eq.armas.push(w); byId.set(w.id, w); }
          else if (byId.get(w.id).nombre !== w.nombre) {
            _compatCollisions.push(`Colisión de ID en armas Homebrew: #${w.id} "${w.nombre}" choca con "${byId.get(w.id).nombre}"`);
          }
        });
      }
      if (DATA.hechizos_hoja_espiritual && Array.isArray(DATA.hechizos_hoja_espiritual.lista_base) && Array.isArray(DATA.hechizos)) {
        const hojaIds = new Set(DATA.hechizos_hoja_espiritual.lista_base.map(x => x.id));
        DATA.hechizos.forEach(sp => {
          if (hojaIds.has(sp.id) && Array.isArray(sp.clases) && !sp.clases.includes("Hoja Espiritual")) {
            sp.clases.push("Hoja Espiritual");
          }
        });
      }
    } else if (IS_RO) {
      // Modo RO estricto: solo se incluyen clases con subclases RO custom y clases base RO
      const rawClases = DATA._rawClases || [];
      const roSubs = Array.isArray(DATA.subclases_ro) ? DATA.subclases_ro : [];
      if (roSubs.length) {
        const byBase = new Map();
        roSubs.forEach(s => {
          const bid = Number(s.clase_base_id);
          if (!byBase.has(bid)) byBase.set(bid, []);
          byBase.get(bid).push(s);
        });
        const officialWithRo = rawClases
          .filter(c => byBase.has(c.id))
          .map(c => Object.assign({}, c, { subclases: byBase.get(c.id) }));
        const roBaseClasses = Array.isArray(DATA.clases_ro) ? DATA.clases_ro : [];
        DATA.clases = officialWithRo.concat(roBaseClasses);
      } else {
        DATA.clases = Array.isArray(DATA.clases_ro) ? [...DATA.clases_ro] : [];
      }
      if (Array.isArray(DATA.hechizos_ro) && Array.isArray(DATA.hechizos)) {
        const spById = new Map(DATA.hechizos.map(s => [s.id, s]));
        DATA.hechizos_ro.forEach(sp => {
          if (!spById.has(sp.id)) { DATA.hechizos.push(sp); spById.set(sp.id, sp); }
          else if (spById.get(sp.id).nombre !== sp.nombre) {
            _compatCollisions.push(`Colisión de ID en hechizos RO: #${sp.id} "${sp.nombre}" choca con "${spById.get(sp.id).nombre}"`);
          }
        });
      }
      if (DATA.equipo_ro && Array.isArray(DATA.equipo_ro.armas_ro) && Array.isArray(eq.armas)) {
        const wById = new Map(eq.armas.map(w => [w.id, w]));
        DATA.equipo_ro.armas_ro.forEach(w => {
          const roId = 100 + Number(w.id);
          if (!wById.has(roId)) { const nw = Object.assign({}, w, { id: roId }); eq.armas.push(nw); wById.set(roId, nw); }
          else if (wById.get(roId).nombre !== w.nombre) {
            _compatCollisions.push(`Colisión de ID en armas RO: #${roId} "${w.nombre}" choca con "${wById.get(roId).nombre}"`);
          }
        });
      }
    }

    Object.keys(eq).forEach(k => { if (Array.isArray(eq[k])) eq[k].forEach((x, i) => { if (x && typeof x === "object" && x.id == null) x.id = i + 1; }); });
    (DATA.razas || []).forEach(r => { if (Array.isArray(r.subrazas)) r.subrazas = r.subrazas.map(x => typeof x === "string" ? { nombre: x } : x); });
  }

  function validateDataIntegrity() {
    const warns = [..._compatCollisions];
    const checkDupIds = (arr, label) => {
      if (!Array.isArray(arr)) return;
      const seen = new Map();
      arr.forEach(item => {
        if (!item || item.id == null) return;
        const k = String(item.id);
        if (seen.has(k)) {
          warns.push(`ID duplicado en ${label}: #${k} ("${seen.get(k)}" y "${item.nombre || "?"}")`);
        } else {
          seen.set(k, item.nombre || "?");
        }
      });
    };
    checkDupIds(DATA.hechizos, "hechizos");
    checkDupIds(DATA.razas, "razas");
    checkDupIds(DATA.clases, "clases");
    checkDupIds(DATA.trasfondos, "trasfondos");
    checkDupIds(DATA.dotes, "dotes");
    if (DATA.equipo) {
      checkDupIds(DATA.equipo.armas, "armas");
      checkDupIds(DATA.equipo.armaduras, "armaduras");
    }
    const spellIds = new Set((DATA.hechizos || []).map(s => s.id));
    if (spellIds.size) {
      if (IS_OF && typeof OFFICIAL_SUBCLASS_SPELLS !== "undefined") {
        Object.entries(OFFICIAL_SUBCLASS_SPELLS).forEach(([sub, pairs]) => {
          pairs.forEach(([, sid]) => {
            if (!spellIds.has(sid)) warns.push(`Conjuro inexistente en subclase oficial "${sub}": hechizo_id #${sid}`);
          });
        });
      }
      (DATA.clases || []).forEach(cl => {
        (cl.subclases || []).forEach(sb => {
          if (sb.conjuros_subclase && Array.isArray(sb.conjuros_subclase.lista)) {
            sb.conjuros_subclase.lista.forEach(row => (row.hechizos || []).forEach(h => {
              if (!spellIds.has(h.hechizo_id)) warns.push(`Conjuro inexistente en subclase "${sb.nombre}": #${h.hechizo_id} (${h.nombre || "?"})`);
            }));
          }
          if (Array.isArray(sb.conjuros_vinculo)) {
            sb.conjuros_vinculo.forEach(v => {
              if (!spellIds.has(v.hechizo_id)) warns.push(`Conjuro inexistente en vínculo "${sb.nombre}": #${v.hechizo_id}`);
            });
          }
        });
      });
    }
    DATA_WARNINGS = [...new Set(warns)];
    if (DATA_WARNINGS.length) {
      console.warn(`[Creador D&D 5e ${APP_VERSION} — Validador de datos] ${DATA_WARNINGS.length} aviso(s):`, DATA_WARNINGS);
    }
  }
  compat();

  // =========================================================================
  // CONSTANTES Y REGLAS OFICIALES D&D 5e
  // =========================================================================
  const STATS = [
    { key: "FUE", name: "Fuerza" },
    { key: "DES", name: "Destreza" },
    { key: "CON", name: "Constitución" },
    { key: "INT", name: "Inteligencia" },
    { key: "SAB", name: "Sabiduría" },
    { key: "CAR", name: "Carisma" }
  ];

  const SKILLS = [
    { name: "Acrobacias", stat: "DES" },
    { name: "Atletismo", stat: "FUE" },
    { name: "Conocimiento Arcano", stat: "INT" },
    { name: "Engaño", stat: "CAR" },
    { name: "Historia", stat: "INT" },
    { name: "Interpretación", stat: "CAR" },
    { name: "Intimidación", stat: "CAR" },
    { name: "Investigación", stat: "INT" },
    { name: "Juego de Manos", stat: "DES" },
    { name: "Medicina", stat: "SAB" },
    { name: "Naturaleza", stat: "INT" },
    { name: "Percepción", stat: "SAB" },
    { name: "Perspicacia", stat: "SAB" },
    { name: "Persuasión", stat: "CAR" },
    { name: "Religión", stat: "INT" },
    { name: "Sigilo", stat: "DES" },
    { name: "Supervivencia", stat: "SAB" },
    { name: "Trato con Animales", stat: "SAB" }
  ];
  const ALL_SKILL_NAMES = SKILLS.map(s => s.name);

  const ALIGNMENTS = [
    "Legal Bueno", "Neutral Bueno", "Caótico Bueno",
    "Legal Neutral", "Neutral", "Caótico Neutral",
    "Legal Malvado", "Neutral Malvado", "Caótico Malvado", "Sin alineamiento"
  ];

  const POINT_BUY_COST = { 8: 0, 9: 1, 10: 2, 11: 3, 12: 4, 13: 5, 14: 7, 15: 9 };
  const STANDARD_ARRAY = [15, 14, 13, 12, 10, 8];

  const CANTRIPS_BY_CLASS = {
    "Artificiero": [2,2,2,2,2,2,2,2,2,3,3,3,3,4,4,4,4,4,4,4],
    "Bardo":       [2,2,2,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4],
    "Brujo":       [2,2,2,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4],
    "Clérigo":     [3,3,3,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5],
    "Druida":      [2,2,2,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4],
    "Hechicero":   [4,4,4,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,6,6],
    "Mago":        [3,3,3,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5],
    "Caballero Arcano": [0,0,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,3,3,3],
    "Bribón Arcano":    [0,0,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4],
    "Onmyoji":          [0,0,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,3,3,3]
  };

  const KNOWN_SPELLS_BY_CLASS = {
    "Bardo":       [4,5,6,7,8,9,10,11,12,14,15,15,16,18,19,19,20,22,22,22],
    "Brujo":       [2,3,4,5,6,7,8,9,10,10,11,11,12,12,13,13,14,14,15,15],
    "Explorador":  [0,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11],
    "Hechicero":   [2,3,4,5,6,7,8,9,10,11,12,12,13,13,14,14,15,15,15,15],
    "Caballero Arcano": [0,0,3,4,4,4,5,6,6,7,8,8,9,10,10,11,11,11,12,13],
    "Bribón Arcano":    [0,0,3,4,4,4,5,6,6,7,8,8,9,10,10,11,11,11,12,13],
    "Onmyoji":          [0,0,3,4,4,4,5,6,6,7,8,8,9,10,10,11,11,11,12,13]
  };

  const MC_REQS = {
    "Artificiero": [{ stat: "INT", min: 13 }],
    "Bárbaro":     [{ stat: "FUE", min: 13 }],
    "Bardo":       [{ stat: "CAR", min: 13 }],
    "Brujo":       [{ stat: "CAR", min: 13 }],
    "Clérigo":     [{ stat: "SAB", min: 13 }],
    "Druida":      [{ stat: "SAB", min: 13 }],
    "Explorador":  [{ stat: "DES", min: 13 }, { stat: "SAB", min: 13 }],
    "Guerrero":    [{ any: ["FUE", "DES"], min: 13 }],
    "Hechicero":   [{ stat: "CAR", min: 13 }],
    "Mago":        [{ stat: "INT", min: 13 }],
    "Monje":       [{ stat: "DES", min: 13 }, { stat: "SAB", min: 13 }],
    "Paladín":            [{ stat: "FUE", min: 13 }, { stat: "CAR", min: 13 }],
    "Pícaro":             [{ stat: "DES", min: 13 }],
    "Samurái (Homebrew)": [{ stat: "FUE", min: 13 }, { stat: "DES", min: 13 }],
    "Defensor":           [{ stat: "FUE", min: 13 }],
    "El Luchador":        [{ stat: "FUE", min: 13 }],
    "Hoja Espiritual":    [{ any: ["FUE", "DES"], min: 13 }, { stat: "SAB", min: 13 }],
    "Vexilario":          [{ stat: "CAR", min: 13 }]
  };

  // Kits de inicio permitidos por clase (IDs de equipo.kits_inicio: 1=Ladrón, 2=Diplomático, 3=Dungeons, 4=Actor, 5=Explorador, 6=Sacerdote, 7=Erudito)
  const CLASS_ALLOWED_KITS = {
    "Artificiero": [3],
    "Bárbaro": [5],
    "Bardo": [2, 4],
    "Brujo": [3, 7],
    "Clérigo": [5, 6],
    "Druida": [5],
    "Explorador": [3, 5],
    "Guerrero": [3, 5],
    "Hechicero": [3, 5],
    "Mago": [5, 7],
    "Monje": [3, 5],
    "Paladín":            [5, 6],
    "Pícaro":             [1, 3, 5],
    "Samurái (Homebrew)": [2, 5],
    "Defensor":           [3, 5],
    "El Luchador":        [4, 5],
    "Hoja Espiritual":    [3, 5],
    "Vexilario":          [3, 5],
    "Novice":             [1, 2, 3, 4, 5, 6, 7]
  };


  // =========================================================================
  // CONJUROS SIEMPRE PREPARADOS / GRATIS DE SUBCLASES OFICIALES (36 SUBCLASES)
  // =========================================================================
  const OFFICIAL_SUBCLASS_SPELLS = {"Alquimista": [[3, 39], [3, 78], [5, 115], [5, 117], [9, 169], [9, 249], [13, 222], [13, 210], [17, 265], [17, 271]], "Blindado": [[3, 74], [3, 68], [5, 120], [5, 119], [9, 186], [9, 191], [13, 214], [13, 219], [17, 263], [17, 267]], "Artillero": [[3, 51], [3, 68], [5, 136], [5, 119], [9, 152], [9, 183], [13, 232], [13, 224], [17, 263], [17, 244]], "Herrero de Batalla": [[3, 59], [3, 51], [5, 104], [5, 146], [9, 151], [9, 158], [13, 201], [13, 214], [17, 237], [17, 249]], "Dominio del Conocimiento": [[1, 60], [1, 70], [3, 96], [3, 141], [5, 176], [5, 173], [7, 225], [7, 206], [9, 245], [9, 255]], "Dominio de la Guerra": [[1, 52], [1, 54], [3, 94], [3, 95], [5, 181], [5, 165], [7, 220], [7, 226], [9, 250], [9, 257]], "Dominio de Luz": [[1, 65], [1, 55], [3, 115], [3, 135], [5, 180], [5, 152], [7, 216], [7, 224], [9, 250], [9, 255]], "Dominio de la Naturaleza": [[1, 47], [1, 57], [3, 132], [3, 101], [5, 162], [5, 183], [7, 212], [7, 217], [9, 268], [9, 275]], "Dominio de la Tempestad": [[1, 67], [1, 68], [3, 134], [3, 119], [5, 179], [5, 197], [7, 209], [7, 232], [9, 268], [9, 266]], "Dominio del Engaño": [[1, 58], [1, 44], [3, 61], [3, 130], [5, 177], [5, 163], [7, 228], [7, 227], [9, 253], [9, 262]], "Dominio de la Vida": [[1, 31], [1, 39], [3, 138], [3, 94], [5, 166], [5, 195], [7, 210], [7, 216], [9, 249], [9, 271]], "Dominio de la Forja": [[1, 34], [1, 60], [3, 102], [3, 95], [5, 150], [5, 188], [7, 213], [7, 224], [9, 234], [9, 248]], "Dominio de la Tumba": [[1, 72], [1, 53], [3, 111], [3, 136], [5, 195], [5, 196], [7, 222], [7, 210], [9, 235], [9, 271]], "Dominio del Saber Arcano": [[1, 41], [1, 74], [3, 95], [3, 98], [5, 163], [5, 155], [7, 225], [7, 204], [9, 259], [9, 239]], "Dominio de la Muerte": [[1, 53], [1, 78], [3, 105], [3, 136], [5, 192], [5, 196], [7, 222], [7, 210], [9, 235], [9, 265]], "Dominio del Orden": [[1, 70], [1, 59], [3, 121], [3, 148], [5, 185], [5, 190], [7, 205], [7, 221], [9, 240], [9, 253]], "Dominio de la Paz": [[1, 59], [1, 85], [3, 99], [3, 146], [5, 166], [5, 193], [7, 201], [7, 215], [9, 270], [9, 260]], "Dominio del Crepúsculo": [[1, 55], [1, 45], [3, 137], [3, 145], [5, 151], [5, 187], [7, 202], [7, 219], [9, 238], [9, 252]], "Círculo de las Esporas": [[2, 27], [3, 105], [3, 111], [5, 192], [5, 169], [7, 222], [7, 206], [9, 265], [9, 247]], "Círculo del Fuego Fatuo": [[2, 65], [2, 39], [3, 115], [3, 135], [5, 162], [5, 195], [7, 202], [7, 214], [9, 250], [9, 249]], "Acechador de la Penumbra": [[3, 44], [5, 143], [9, 182], [13, 219], [17, 273]], "El Caminante del Horizonte": [[3, 73], [5, 131], [9, 149], [13, 211], [17, 239]], "Asesino de Monstruos": [[3, 73], [5, 148], [9, 155], [13, 211], [17, 257]], "Errante Feérico": [[3, 58], [5, 131], [9, 163], [13, 228], [17, 252]], "Guardian del Enjambre": [[3, 16], [3, 55], [5, 142], [9, 169], [13, 225], [17, 268]], "Mente Aberrante": [[1, 33], [1, 87], [1, 461], [3, 103], [3, 110], [5, 174], [5, 193], [7, 230], [7, 470], [9, 260], [9, 274]], "Alma Mecánica": [[1, 73], [1, 28], [3, 99], [3, 138], [5, 188], [5, 163], [7, 220], [7, 471], [9, 270], [9, 263]], "Juramento de Devoción": [[3, 73], [3, 85], [5, 138], [5, 148], [9, 166], [9, 163], [13, 216], [13, 220], [17, 240], [17, 250]], "Juramento de los Ancestros": [[3, 62], [3, 57], [5, 137], [5, 131], [9, 162], [9, 188], [13, 232], [13, 226], [17, 241], [17, 275]], "Juramento de la Venganza": [[3, 72], [3, 66], [5, 121], [5, 131], [9, 149], [9, 188], [13, 211], [13, 228], [17, 257], [17, 255]], "Paladín Rompejuramentos": [[3, 79], [3, 63], [5, 109], [5, 129], [9, 192], [9, 178], [13, 222], [13, 206], [17, 253], [17, 247]], "Juramento de la Corona": [[3, 46], [3, 70], [5, 148], [5, 146], [9, 151], [9, 165], [13, 211], [13, 216], [17, 238], [17, 256]], "Juramento de Conquista": [[3, 70], [3, 29], [5, 121], [5, 95], [9, 178], [9, 182], [13, 212], [13, 226], [17, 265], [17, 253]], "Juramento de Redención": [[3, 85], [3, 45], [5, 103], [5, 121], [9, 159], [9, 186], [13, 215], [13, 226], [17, 257], [17, 263]], "Juramento de Gloria": [[3, 83], [3, 59], [5, 95], [5, 97], [9, 149], [9, 188], [13, 205], [13, 220], [17, 250], [17, 240]], "Juramento de los Vigilantes": [[3, 28], [3, 41], [5, 137], [5, 145], [9, 159], [9, 176], [13, 201], [13, 211], [17, 255], [17, 257]]};

  // =========================================================================
  // ESTILOS DE COMBATE Y OPCIONES DE CLASE (METAMAGIA, MANIOBRAS, INVOCACIONES, INFUSIONES)
  // =========================================================================
  const FIGHTING_STYLES = [
    { id: "arqueria", name: "Arquería", classes: ["Guerrero", "Explorador", "Samurái (Homebrew)", "Hoja Espiritual", "Vexilario"], desc: "Ganas un bonificador +2 a las tiradas de ataque que realices con armas a distancia." },
    { id: "defensa", name: "Defensa", classes: ["Guerrero", "Paladín", "Explorador", "Samurái (Homebrew)", "Defensor", "Hoja Espiritual", "Vexilario"], desc: "Mientras lleves armadura, ganas un bonificador +1 a tu Clase de Armadura (CA)." },
    { id: "duelo", name: "Duelo", classes: ["Guerrero", "Paladín", "Explorador", "Bardo", "Samurái (Homebrew)", "Hoja Espiritual", "Vexilario"], desc: "Cuando empuñas un arma cuerpo a cuerpo en una mano y ningún otro arma, ganas un bonificador +2 a las tiradas de daño con esa arma." },
    { id: "dos_manos", name: "Combate a Dos Manos", classes: ["Guerrero", "Paladín", "Samurái (Homebrew)", "Hoja Espiritual", "Vexilario"], desc: "Cuando saques un 1 o un 2 en un dado de daño con un arma cuerpo a cuerpo a dos manos o versátil empuñada a dos manos, puedes volver a tirar el dado." },
    { id: "dos_armas", name: "Combate con Dos Armas", classes: ["Guerrero", "Explorador", "Bardo", "Samurái (Homebrew)", "Hoja Espiritual"], desc: "Cuando combates con dos armas, puedes añadir tu modificador de característica al daño del segundo ataque." },
    { id: "proteccion", name: "Protección", classes: ["Guerrero", "Paladín", "Defensor", "Vexilario"], desc: "Reacción (con escudo): impone desventaja al ataque de una criatura contra un aliado a 5 pies de ti." },
    { id: "interceptar", name: "Interceptación", classes: ["Guerrero", "Paladín", "Defensor", "Vexilario"], desc: "Reacción (con escudo o arma): reduce en 1d10 + bono de competencia el daño sufrido por un aliado a 5 pies de ti." },
    { id: "ciegas", name: "Lucha a Ciegas", classes: ["Guerrero", "Paladín", "Explorador", "Samurái (Homebrew)", "Defensor", "Hoja Espiritual"], desc: "Ganas visión ciega con un alcance de 10 pies." },
    { id: "arrojadizas", name: "Combate con Armas Arrojadizas", classes: ["Guerrero", "Explorador", "Samurái (Homebrew)"], desc: "Puedes desenfundar un arma arrojadiza como parte del ataque y sumas +2 al daño al impactar con un ataque a distancia usando un arma arrojadiza." },
    { id: "desarmado", name: "Lucha Desarmada", classes: ["Guerrero"], desc: "Tus golpes desarmados infligen 1d6 + FUE (1d8 + FUE si no empuñas armas ni escudo). Al inicio de tu turno infliges 1d4 contundente a una criatura que tengas agarrada." },
    { id: "tecnica_superior", name: "Técnica Superior", classes: ["Guerrero", "Defensor"], desc: "Aprendes 1 maniobra del Maestro de Batalla y obtienes 1 dado de superioridad (1d6), que recuperas tras un descanso corto o largo." },
    { id: "guerrero_druidico", name: "Guerrero Druídico", classes: ["Explorador"], desc: "Aprendes 2 trucos de la lista de conjuros de Druida (SAB)." },
    { id: "guerrero_bendito", name: "Guerrero Bendito", classes: ["Paladín"], desc: "Aprendes 2 trucos de la lista de conjuros de Clérigo (CAR)." }
  ];

  const METAMAGIC_OPTIONS = [
    { id: "cuidadoso", name: "Conjuro Cuidadoso", cost: "1 pt", desc: "Elige hasta tu mod. de CAR (mín. 1) criaturas que superan automáticamente la salvación de tu conjuro." },
    { id: "distante", name: "Conjuro Distante", cost: "1 pt", desc: "Duplica el alcance de un conjuro (o convierte alcance de toque en 30 pies)." },
    { id: "potenciado", name: "Conjuro Potenciado", cost: "1 pt", desc: "Vuelve a tirar hasta tu mod. de CAR (mín. 1) dados de daño. Combinable con otra metamagia." },
    { id: "ampliado", name: "Conjuro Ampliado", cost: "1 pt", desc: "Duplica la duración de un conjuro de 1 minuto o más (hasta 24 horas)." },
    { id: "aumentado", name: "Conjuro Aumentado", cost: "3 pts", desc: "Impone desventaja a un objetivo en su primera tirada de salvación contra el conjuro." },
    { id: "acelerado", name: "Conjuro Acelerado", cost: "2 pts", desc: "Cambia el tiempo de lanzamiento de 1 acción a 1 acción adicional." },
    { id: "sutil", name: "Conjuro Sutil", cost: "1 pt", desc: "Lanzas el conjuro sin componentes verbales ni somáticos." },
    { id: "gemelo", name: "Conjuro Gemelo", cost: "Niv. (1 truco)", desc: "Añade un segundo objetivo a un conjuro de un solo objetivo que no sea de alcance Personal." },
    { id: "buscador", name: "Conjuro Buscador (Tasha)", cost: "2 pts", desc: "Si fallas una tirada de ataque de conjuro, vuelve a tirar el d20. Combinable con otra metamagia." },
    { id: "transmutado", name: "Conjuro Transmutado (Tasha)", cost: "1 pt", desc: "Cambia el tipo de daño entre ácido, frío, fuego, relámpago, veneno o trueno." }
  ];

  const MANEUVER_OPTIONS = [
    { id: "acometida", name: "Acometida", desc: "Añade 5 pies de alcance a un ataque cuerpo a cuerpo y suma el dado de superioridad al daño." },
    { id: "amenaza", name: "Ataque Amenazador", desc: "Suma el dado al daño; salvación de SAB o el objetivo queda asustado hasta el final de tu siguiente turno." },
    { id: "barrido", name: "Ataque de Barrido", desc: "Al impactar, daña a otra criatura a 5 pies de ti y del objetivo por el resultado del dado de superioridad." },
    { id: "comandante", name: "Ataque del Comandante", desc: "Renuncia a un ataque y usa tu acción adicional para que un aliado ataque con su reacción sumando tu dado al daño." },
    { id: "derribo", name: "Ataque de Derribo", desc: "Suma el dado al daño; si es Grande o menor, salvación de FUE o cae derribado." },
    { id: "desarmar", name: "Ataque de Desarme", desc: "Suma el dado al daño; salvación de FUE o suelta un objeto que lleve en la mano." },
    { id: "distraccion", name: "Ataque de Distracción", desc: "Suma el dado al daño; el siguiente ataque de un aliado contra el objetivo tiene ventaja." },
    { id: "empujon", name: "Ataque de Empujón", desc: "Suma el dado al daño; si es Grande o menor, salvación de FUE o lo empujas hasta 15 pies." },
    { id: "finta", name: "Ataque con Finta", desc: "Acción adicional: ventaja en tu siguiente ataque este turno contra un objetivo a 5 pies y sumas el dado al daño." },
    { id: "incitante", name: "Ataque Incitante", desc: "Suma el dado al daño; salvación de SAB o el objetivo tiene desventaja al atacar a objetivos distintos de ti." },
    { id: "maniobra", name: "Ataque de Maniobra", desc: "Suma el dado al daño; un aliado puede moverse la mitad de su velocidad con su reacción sin provocar ataques de oportunidad." },
    { id: "precision", name: "Ataque de Precisión", desc: "Suma el dado de superioridad a una tirada de ataque con arma (antes o después de tirar)." },
    { id: "contragolpe", name: "Contragolpe (Riposte)", desc: "Reacción cuando fallan un ataque cuerpo a cuerpo contra ti: atacas al atacante y sumas el dado al daño." },
    { id: "juego_pies", name: "Juego de Pies Evasivo", desc: "Al moverte, suma el dado de superioridad a tu CA hasta que dejes de moverte." },
    { id: "parada", name: "Parada", desc: "Reacción al recibir daño cuerpo a cuerpo: reduce el daño en el dado de superioridad + mod. DES." },
    { id: "reagrupar", name: "Reagrupar", desc: "Acción adicional: otorga PG temporales a un aliado a 30 pies igual al dado de superioridad + mod. CAR." },
    { id: "emboscada", name: "Emboscada (Tasha)", desc: "Suma el dado de superioridad a una prueba de Sigilo o a tu tirada de Iniciativa." },
    { id: "cebo_cambio", name: "Cebo y Cambio (Tasha)", desc: "Cambia de lugar con un aliado a 5 pies (sin ataques de oportunidad) y suma el dado a la CA de uno de los dos." },
    { id: "abrazadera", name: "Abrazadera / Brace (Tasha)", desc: "Reacción cuando una criatura entra en tu alcance: atacas con arma cuerpo a cuerpo y sumas el dado al daño." },
    { id: "presencia_mando", name: "Presencia de Mando (Tasha)", desc: "Suma el dado de superioridad a una prueba de Intimidación, Interpretación o Persuasión." },
    { id: "golpe_agarre", name: "Golpe de Agarre (Tasha)", desc: "Acción adicional tras impactar cuerpo a cuerpo: intentas agarrar sumando el dado a tu Atletismo." },
    { id: "lanzamiento_rapido", name: "Lanzamiento Rápido (Tasha)", desc: "Acción adicional: atacas con un arma arrojadiza (puedes desenfundarla gratis) y sumas el dado al daño." },
    { id: "evaluacion_tactica", name: "Evaluación Táctica (Tasha)", desc: "Suma el dado de superioridad a una prueba de Historia, Investigación o Perspicacia." }
  ];

  const PACT_BOONS = [
    { id: "", name: "-- Elegir Don del Pacto (Nv. 3+) --" },
    { id: "cadena", name: "Pacto de la Cadena (Familiar especial)" },
    { id: "espada", name: "Pacto de la Espada (Arma del Pacto)" },
    { id: "tomo", name: "Pacto del Tomo (Libro de las Sombras)" },
    { id: "talisman", name: "Pacto del Talismán (Tasha — +1d4 a pruebas fallidas)" }
  ];

  const INVOCATION_OPTIONS = [
    { id: "armadura_sombras", name: "Armadura de las Sombras", lvl: 2, pact: "", desc: "Lanzas Armadura de Mago sobre ti a voluntad sin gastar espacio." },
    { id: "descarga_agonizante", name: "Descarga Agonizante", lvl: 2, pact: "", desc: "Sumas tu modificador de CAR al daño de cada rayo de Descarga Sobrenatural." },
    { id: "descarga_repulsora", name: "Descarga Repulsora", lvl: 2, pact: "", desc: "Al impactar con Descarga Sobrenatural, empujas al objetivo hasta 10 pies." },
    { id: "lanza_sobrenatural", name: "Lanza Sobrenatural", lvl: 2, pact: "", desc: "El alcance de Descarga Sobrenatural pasa a ser 300 pies." },
    { id: "vista_diablo", name: "Vista del Diablo", lvl: 2, pact: "", desc: "Ves normalmente en oscuridad mágica y no mágica hasta 120 pies." },
    { id: "vista_sobrenatural", name: "Vista Sobrenatural", lvl: 2, pact: "", desc: "Lanzas Detectar Magia a voluntad sin gastar espacio." },
    { id: "mascara_rostros", name: "Máscara de los Muchos Rostros", lvl: 2, pact: "", desc: "Lanzas Disfrazarse a voluntad sin gastar espacio." },
    { id: "vigor_infernal", name: "Vigor Infernal", lvl: 2, pact: "", desc: "Lanzas Falsa Vida (niv. 1) sobre ti a voluntad sin gastar espacio." },
    { id: "influencia_seductora", name: "Influencia Seductora", lvl: 2, pact: "", desc: "Competencia en Engaño y Persuasión." },
    { id: "ojos_guardian_runas", name: "Ojos del Guardián de las Runas", lvl: 2, pact: "", desc: "Puedes leer cualquier escritura." },
    { id: "visiones_brumosas", name: "Visiones Brumosas", lvl: 2, pact: "", desc: "Lanzas Imagen Silenciosa a voluntad sin gastar espacio." },
    { id: "habla_bestias", name: "Habla de las Bestias", lvl: 2, pact: "", desc: "Lanzas Hablar con los Animales a voluntad sin gastar espacio." },
    { id: "mirada_dos_mentes", name: "Mirada de Dos Mentes", lvl: 2, pact: "", desc: "Acción: percibes a través de los sentidos de un humanoide voluntario que toques." },
    { id: "mente_sobrenatural", name: "Mente Sobrenatural (Tasha)", lvl: 2, pact: "", desc: "Ventaja en salvaciones de CON para mantener concentración en conjuros." },
    { id: "agarre_hadar", name: "Agarre de Hadar (Xanathar)", lvl: 2, pact: "", desc: "1/turno al impactar con Descarga Sobrenatural, atraes al objetivo 10 pies." },
    { id: "lanza_letargo", name: "Lanza de Letargo (Xanathar)", lvl: 2, pact: "", desc: "1/turno al impactar con Descarga Sobrenatural, reduces la velocidad del objetivo en 10 pies." },
    { id: "libro_secretos", name: "Libro de Secretos Antiguos", lvl: 3, pact: "tomo", desc: "Aprende 2 rituales de nivel 1 de cualquier clase y puedes transcribir rituales en tu Libro de las Sombras." },
    { id: "aspecto_luna", name: "Aspecto de la Luna (Xanathar)", lvl: 3, pact: "tomo", desc: "No necesitas dormir; puedes hacer actividad ligera durante un descanso largo." },
    { id: "voz_maestro_cadena", name: "Voz del Maestro de la Cadena", lvl: 3, pact: "cadena", desc: "Comunícate telepáticamente y percibe a través de tu familiar a cualquier distancia en el mismo plano." },
    { id: "investidura_cadena", name: "Investidura del Maestro de la Cadena (Tasha)", lvl: 3, pact: "cadena", desc: "Tu familiar gana vuelo/nado 40 pies, ataques mágicos, acción adicional para atacar y usa tu CD de conjuros." },
    { id: "arma_mejorada_pacto", name: "Arma Mejorada del Pacto (Xanathar)", lvl: 3, pact: "espada", desc: "Tu arma del pacto es foco arcano, otorga +1 ataque/daño y puede ser arco o ballesta." },
    { id: "reproche_talisman", name: "Reproche del Talismán (Tasha)", lvl: 3, pact: "talisman", desc: "Reacción cuando golpean al portador del talismán: inflige tu bono de competencia de daño psíquico y empuja 10 pies." },
    { id: "hoja_sedienta", name: "Hoja Sedienta", lvl: 5, pact: "espada", desc: "Puedes atacar dos veces con tu arma del pacto cuando usas la acción de Atacar." },
    { id: "castigo_sobrenatural", name: "Castigo Sobrenatural (Xanathar)", lvl: 5, pact: "espada", desc: "1/turno al impactar con tu arma del pacto: gasta un espacio de Brujo para infligir 1d8 + 1d8/niv. de daño de fuerza y derribar." },
    { id: "capa_moscas", name: "Capa de Moscas (Xanathar)", lvl: 5, pact: "", desc: "1/descanso corto o largo: aura de 5 pies que otorga ventaja en Intimidación y hace daño de veneno igual a mod. CAR." },
    { id: "uno_sombras", name: "Uno con las Sombras", lvl: 5, pact: "", desc: "Acción en luz tenue u oscuridad: te vuelves invisible hasta moverte o actuar." },
    { id: "paso_sombrio", name: "Paso Sombrío / Signo de Mal Presagio", lvl: 5, pact: "", desc: "1/descanso largo: lanzas Lanzar Maldición usando un espacio de Brujo." },
    { id: "escribe_lejana", name: "Escriba Lejano (Tasha)", lvl: 5, pact: "tomo", desc: "Hasta tu bono de competencia criaturas pueden enviarse Recado a voluntad mediante tu Libro de las Sombras." },
    { id: "mortaja_sombras", name: "Sudario de Sombras / Escultor de Carne", lvl: 7, pact: "", desc: "1/descanso largo: lanzas Polimorfar usando un espacio de Brujo." },
    { id: "caminante_fantasmal", name: "Mirada Fantasmal (Xanathar)", lvl: 7, pact: "", desc: "1/descanso corto o largo (1 min): ves a través de objetos sólidos hasta 30 pies." },
    { id: "proteccion_talisman", name: "Protección del Talismán (Tasha)", lvl: 7, pact: "talisman", desc: "El portador puede sumar 1d4 a una tirada de salvación fallida (usos = bono de competencia, descanso largo)." },
    { id: "don_protectores", name: "Don de los Protectores (Tasha)", lvl: 9, pact: "tomo", desc: "1/descanso largo: cuando alguien inscrito en tu libro cae a 0 PG, queda en 1 PG." },
    { id: "paso_ascendente", name: "Paso Ascendente", lvl: 9, pact: "", desc: "Lanzas Levitar sobre ti mismo a voluntad sin gastar espacio." },
    { id: "susurros_tumba", name: "Susurros de la Tumba", lvl: 9, pact: "", desc: "Lanzas Hablar con los Muertos a voluntad sin gastar espacio." },
    { id: "bebedor_vidas", name: "Bebedor de Vidas", lvl: 12, pact: "espada", desc: "Tu arma del pacto inflige daño necrótico adicional igual a tu mod. de CAR (mín. 1)." },
    { id: "vinculo_talisman", name: "Vínculo del Talismán (Tasha)", lvl: 12, pact: "talisman", desc: "Acción: teletranspórtate junto al portador del talismán (usos = bono de competencia, descanso largo)." },
    { id: "cadenas_carceri", name: "Cadenas de Carceri", lvl: 15, pact: "cadena", desc: "Lanzas Inmovilizar Monstruo a voluntad sobre celestiales, infernales o elementales (1/descanso largo por criatura)." },
    { id: "vision_verdadera", name: "Visión de Brujo", lvl: 15, pact: "", desc: "Ves la forma verdadera de cambiaformas y criaturas ocultas por ilusión/transmutación a 30 pies." },
    { id: "velo_sombras", name: "Velo de Sombras (Xanathar)", lvl: 15, pact: "", desc: "Lanzas Invisibilidad sobre ti a voluntad sin gastar espacio." }
  ];

  const INFUSION_OPTIONS = [
    { id: "defensa_mejorada", name: "Defensa Mejorada", lvl: 2, desc: "Armadura o escudo: +1 a la CA (+2 a nivel 10)." },
    { id: "arma_mejorada", name: "Arma Mejorada", lvl: 2, desc: "Arma simple o marcial: +1 ataque y daño (+2 a nivel 10)." },
    { id: "foco_mejorado", name: "Foco Arcano Mejorado", lvl: 2, desc: "Vara, bastón o varita (vinc.): +1 ataques de conjuro (+2 a nivel 10) e ignora cobertura media." },
    { id: "disparo_repeticion", name: "Disparo de Repetición", lvl: 2, desc: "Arma a distancia con munición (vinc.): +1 ataque/daño, ignora Recarga y genera su propia munición mágica." },
    { id: "arma_retornante", name: "Arma Retornante", lvl: 2, desc: "Arma arrojadiza: +1 ataque y daño; regresa a tu mano inmediatamente tras ser lanzada." },
    { id: "bolsa_contencion", name: "Replicar: Bolsa de Contención", lvl: 2, desc: "Crea una Bolsa de Contención (500 lb / 64 pies cúbicos, peso fijo 15 lb)." },
    { id: "gafas_noche", name: "Replicar: Gafas de la Noche", lvl: 2, desc: "Otorga visión en la oscuridad de 60 pies (o +60 pies si ya tienes)." },
    { id: "jarra_alquimia", name: "Replicar: Jarra de Alquimia", lvl: 2, desc: "Produce distintos líquidos (agua, aceite, ácido, veneno, miel, cerveza, etc.) 1/día." },
    { id: "mente_afilada", name: "Mente Afilada", lvl: 2, desc: "Armadura o túnica: 4 cargas (recupera 1d4 al amanecer); reacción para superar una salvación de concentración fallida." },
    { id: "homunculo", name: "Sirviente Homúnculo", lvl: 2, desc: "Gema de 100 po: crea un constructo aliado que actúa tras tu turno (ataque Golpe de Fuerza 1d4 + comp.)." },
    { id: "armadura_fuerza", name: "Armadura de Fuerza Mágica", lvl: 2, desc: "Armadura (vinc.): 6 cargas (1d6 al amanecer); añade INT a pruebas/salvaciones de FUE y reacción para evitar ser derribado." },
    { id: "arma_radiante", name: "Arma Radiante", lvl: 6, desc: "Arma (vinc.): +1 ataque/daño, emite luz, 4 cargas para cegar al atacante con tu reacción (salv. CON)." },
    { id: "escudo_repulsion", name: "Escudo de Repulsión", lvl: 6, desc: "Escudo (vinc.): +1 CA y 4 cargas; reacción al recibir golpe cuerpo a cuerpo para empujar 15 pies." },
    { id: "botas_sendero", name: "Botas del Sendero Sinuoso", lvl: 6, desc: "Botas (vinc.): acción adicional para teletransportarte hasta 15 pies a un espacio ocupado este turno." },
    { id: "armadura_resistente", name: "Armadura Resistente", lvl: 6, desc: "Armadura (vinc.): otorga resistencia a un tipo de daño elegido al infundirla." },
    { id: "anillo_recarga", name: "Anillo de Recarga de Hechizos", lvl: 6, desc: "Anillo (vinc.): acción 1/día para recuperar un espacio de conjuro de nivel 3 o inferior." },
    { id: "capa_elfica", name: "Replicar: Capa Élfica / Botas Élficas", lvl: 6, desc: "Ventaja en Sigilo (Capa: percepción visual / Botas: moverse en silencio)." },
    { id: "yelmo_conciencia", name: "Yelmo de Conciencia", lvl: 10, desc: "Yelmo (vinc.): ventaja en Iniciativa y no puedes ser sorprendido mientras no estés incapacitado." },
    { id: "botas_aladas", name: "Replicar: Botas Aladas", lvl: 10, desc: "Botas (vinc.): velocidad de vuelo igual a tu velocidad caminando hasta 4 horas." },
    { id: "guanteletes_ogro", name: "Replicar: Guanteletes de Fuerza de Ogro", lvl: 10, desc: "Guanteletes (vinc.): tu puntuación de Fuerza pasa a ser 19." },
    { id: "capa_proteccion", name: "Replicar: Capa de Protección", lvl: 10, desc: "Capa (vinc.): +1 a CA y a todas las tiradas de salvación." },
    { id: "cinturon_gigante", name: "Replicar: Cinturón de Fuerza de Gigante de las Colinas", lvl: 14, desc: "Cinturón (vinc.): tu puntuación de Fuerza pasa a ser 21." },
    { id: "amuleto_salud", name: "Replicar: Amuleto de Salud", lvl: 14, desc: "Amuleto (vinc.): tu puntuación de Constitución pasa a ser 19." },
    { id: "anillo_proteccion", name: "Replicar: Anillo de Protección", lvl: 14, desc: "Anillo (vinc.): +1 a CA y a todas las tiradas de salvación." }
  ];


  // =========================================================================
  // ASCENDENCIAS DRACÓNIDAS (PHB, WILDEMOUNT Y FIZBAN)
  // =========================================================================
  const DRAGON_ANCESTRIES = {
    phb: [
      { id: "Rojo",   dmg: "Fuego",  area: "Cono de 15 pies",      save: "DES" },
      { id: "Azul",   dmg: "Rayo",   area: "Línea de 5 × 30 pies", save: "DES" },
      { id: "Blanco", dmg: "Frío",   area: "Cono de 15 pies",      save: "CON" },
      { id: "Negro",  dmg: "Ácido",  area: "Línea de 5 × 30 pies", save: "DES" },
      { id: "Verde",  dmg: "Veneno", area: "Cono de 15 pies",      save: "CON" },
      { id: "Oro",    dmg: "Fuego",  area: "Cono de 15 pies",      save: "DES" },
      { id: "Plata",  dmg: "Frío",   area: "Cono de 15 pies",      save: "CON" },
      { id: "Bronce", dmg: "Rayo",   area: "Línea de 5 × 30 pies", save: "DES" },
      { id: "Cobre",  dmg: "Ácido",  area: "Línea de 5 × 30 pies", save: "DES" },
      { id: "Latón",  dmg: "Fuego",  area: "Línea de 5 × 30 pies", save: "DES" }
    ],
    cromatico: [
      { id: "Negro",  dmg: "Ácido",  area: "Línea de 5 × 30 pies", save: "DES" },
      { id: "Azul",   dmg: "Rayo",   area: "Línea de 5 × 30 pies", save: "DES" },
      { id: "Verde",  dmg: "Veneno", area: "Línea de 5 × 30 pies", save: "DES" },
      { id: "Rojo",   dmg: "Fuego",  area: "Línea de 5 × 30 pies", save: "DES" },
      { id: "Blanco", dmg: "Frío",   area: "Línea de 5 × 30 pies", save: "DES" }
    ],
    gematico: [
      { id: "Amatista",  dmg: "Fuerza",    area: "Cono de 15 pies", save: "DES" },
      { id: "Cristal",   dmg: "Radiante",  area: "Cono de 15 pies", save: "DES" },
      { id: "Esmeralda", dmg: "Psíquico",  area: "Cono de 15 pies", save: "DES" },
      { id: "Zafiro",    dmg: "Trueno",    area: "Cono de 15 pies", save: "DES" },
      { id: "Topacio",   dmg: "Necrótico", area: "Cono de 15 pies", save: "DES" }
    ],
    metalico: [
      { id: "Latón",  dmg: "Fuego", area: "Cono de 15 pies", save: "DES" },
      { id: "Bronce", dmg: "Rayo",  area: "Cono de 15 pies", save: "DES" },
      { id: "Cobre",  dmg: "Ácido", area: "Cono de 15 pies", save: "DES" },
      { id: "Oro",    dmg: "Fuego", area: "Cono de 15 pies", save: "DES" },
      { id: "Plata",  dmg: "Frío",  area: "Cono de 15 pies", save: "DES" }
    ]
  };

  function getDragonGroup(subName) {
    const s = norm(subName || "");
    if (s.includes("cromatic")) return "cromatico";
    if (s.includes("gematic")) return "gematico";
    if (s.includes("metalic")) return "metalico";
    return "phb";
  }

  function getDragonAncestryObj(subName, pickedId) {
    const grp = getDragonGroup(subName);
    const list = DRAGON_ANCESTRIES[grp] || DRAGON_ANCESTRIES.phb;
    return list.find(x => x.id === pickedId) || list[0];
  }


  // =========================================================================
  // OPCIONES RACIALES ESPECÍFICAS (ELADRÍN, SHIFTER, SIMIC, SEMIELFO VAR., LINAJE, TIEFLING VAR.)
  // =========================================================================
  const ELADRIN_SEASONS = [
    { id: "Otoño",     descLegado: "Tras usar Paso Feérico, hasta 2 criaturas que veas a 10 pies hacen salvación de SAB (CD {dc}) o quedan hechizadas durante 1 minuto (o hasta recibir daño).",
                       descMpmm:   "Tras usar Paso Feérico, hasta 2 criaturas que veas a 10 pies hacen salvación de SAB (CD {dc}) o quedan hechizadas durante 1 minuto (o hasta recibir daño)." },
    { id: "Invierno",  descLegado: "Al usar Paso Feérico, 1 criatura que veas a 5 pies antes de teletransportarte hace salvación de SAB (CD {dc}) o queda asustada hasta el final de tu próximo turno.",
                       descMpmm:   "Al usar Paso Feérico, 1 criatura que veas a 5 pies antes de teletransportarte hace salvación de SAB (CD {dc}) o queda asustada hasta el final de tu próximo turno." },
    { id: "Primavera", descLegado: "Al usar Paso Feérico, puedes tocar a 1 criatura voluntaria a 5 pies para teletransportarla a ella en tu lugar hasta 30 pies.",
                       descMpmm:   "Al usar Paso Feérico, puedes tocar a 1 criatura voluntaria a 5 pies para teletransportarla a ella en tu lugar hasta 30 pies." },
    { id: "Verano",    descLegado: "Tras usar Paso Feérico, cada criatura a tu elección que veas a 5 pies recibe daño de fuego igual a tu mod. de CAR ({carDmg}).",
                       descMpmm:   "Tras usar Paso Feérico, cada criatura a tu elección que veas a 5 pies recibe daño de fuego igual a tu bono de competencia ({pb})." }
  ];

  const SHIFTER_FORMS = [
    { id: "Piel Bestial",    desc: "Al transformarte ganas 1d6 PG temporales adicionales y +1 a la CA mientras estés transformado." },
    { id: "Dientes Filosos", desc: "Al transformarte y como acción adicional en tus turnos mientras estés transformado, muerdes con colmillos (1d6 + FUE perforante)." },
    { id: "Patas Veloces",   desc: "Mientras estás transformado, tu velocidad aumenta en +10 pies y puedes moverte 10 pies como reacción (sin ataques de oportunidad) cuando una criatura termina su turno a 5 pies." },
    { id: "Cazador Salvaje", desc: "Mientras estás transformado, tienes ventaja en pruebas de Sabiduría y ninguna criatura a 30 pies o menos puede atacarte con ventaja (salvo si estás incapacitado)." }
  ];

  const SIMIC_LVL1 = [
    { id: "manta",     name: "Planeo de Manta (Manta Glide)", desc: "Si caes sin estar incapacitado, restas hasta 100 pies a la caída y puedes planear 2 pies horizontalmente por cada 1 pie descendido." },
    { id: "escalador", name: "Escalador Ágil", desc: "Obtienes una velocidad de escalada igual a tu velocidad al caminar." },
    { id: "acuatica",  name: "Adaptación Subacuática", desc: "Puedes respirar aire y agua y obtienes una velocidad de nado igual a tu velocidad al caminar." }
  ];
  const SIMIC_LVL5 = [
    { id: "apendices", name: "Apéndices de Agarre", desc: "Garras o tentáculos (arma natural 1d6 + FUE contundente); al golpear puedes intentar agarrar como acción adicional." },
    { id: "caparazon", name: "Caparazón (+1 CA)", desc: "Ganas +1 a tu Clase de Armadura mientras no lleves armadura pesada." },
    { id: "acido",     name: "Escupitajo Ácido", desc: "Acción (30 pies): salvación de DES (CD {dc}) o {die} de daño por ácido. Puedes usarlo un número de veces igual a tu modificador de Constitución ({conUses} usos) por descanso largo." }
  ];

  const HALFELF_HERITAGES = [
    { id: "armas",    name: "Entrenamiento con Armas Élfico (Alto / Bosques)", desc: "Competencia con espada larga, espada corta, arco corto y arco largo." },
    { id: "truco",    name: "Truco de Mago (Alto Elfo)", desc: "Conoces 1 truco de la lista de Mago (aptitud Inteligencia)." },
    { id: "pies",     name: "Ligero de Pies (Elfo de los Bosques)", desc: "Tu velocidad base caminando aumenta a 35 pies." },
    { id: "espesura", name: "Máscara de la Espesura (Elfo de los Bosques)", desc: "Puedes intentar esconderte cuando estés solo parcialmente cubierto por follaje, lluvia fuerte, nieve, niebla u otro fenómeno natural." },
    { id: "drow",     name: "Magia Drow (Drow)", desc: "Conoces Luces Danzantes. Al nivel 3 lanzas Fuego Feérico una vez y al nivel 5 Oscuridad una vez (descanso largo, Carisma)." },
    { id: "nado",     name: "Nado (Elfo del Mar)", desc: "Tienes una velocidad de nado de 30 pies." }
  ];

  const TIEFLING_VARIANTS = [
    { id: "lengua", name: "Lengua del Diablo", desc: "Conoces Burla Dañina. Al nivel 3 lanzas Hechizar Persona (niv. 2) una vez y al nivel 5 Embelesar una vez (descanso largo, Carisma). Reemplaza Legado Infernal." },
    { id: "fuego",  name: "Fuego Infernal", desc: "Conoces Taumaturgia. Al nivel 3 lanzas Manos Ardientes (niv. 2) una vez y al nivel 5 Oscuridad una vez (descanso largo, Carisma)." },
    { id: "alado",  name: "Alado (Vuelo 30 pies)", desc: "Tienes alas de murciélago con velocidad de vuelo de 30 pies mientras no lleves armadura pesada. Reemplaza Legado Infernal." }
  ];

  // =========================================================================
  // GUÍA DE EQUIPO INICIAL POR CLASE (INTERACTIVA CON DETECCIÓN EN EQUIPO)
  // =========================================================================
  const STARTING_EQUIPMENT = {
    "Artificiero": {
      gold: "5d4 × 10 po",
      slots: [
        [{ label: "2 armas simples a elección (elige abajo en Armas Competentes)", grants: [] }],
        [{ label: "Ballesta ligera y 20 virotes", grants: [{ type: "weapon", match: ["ballesta ligera"] }, { type: "inv", text: "20 virotes de ballesta", match: ["virote"] }] }],
        [{ label: "Armadura de cuero tachonado", grants: [{ type: "armor", match: ["cuero tachonado", "tachonad"] }] }, { label: "Cota de escamas", grants: [{ type: "armor", match: ["cota de escamas", "escamas"] }] }],
        [{ label: "Herramientas de ladrón y Equipo de Explorador de Mazmorras", grants: [{ type: "tool", match: ["ladron"], text: "Herramientas de ladrón" }, { type: "kit", id: 3, aliases: ["dungeon", "mazmorra"] }] }]
      ]
    },
    "Bárbaro": {
      gold: "2d4 × 10 po",
      slots: [
        [{ label: "Gran hacha", grants: [{ type: "weapon", match: ["gran hacha", "hacha grande"] }] }, { label: "Cualquier arma marcial cuerpo a cuerpo (elige abajo)", grants: [] }],
        [{ label: "2 hachas de mano", grants: [{ type: "weapon", match: ["hacha de mano"] }, { type: "weapon", match: ["hacha de mano"] }] }, { label: "Cualquier arma simple (elige abajo)", grants: [] }],
        [{ label: "Equipo de Explorador y 4 jabalinas", grants: [{ type: "kit", id: 5, aliases: ["explorador"], exclude: ["mazmorra", "dungeon"] }, { type: "weapon", match: ["jabalina"] }, { type: "inv", text: "4 jabalinas", match: ["jabalina"] }] }]
      ]
    },
    "Bardo": {
      gold: "5d4 × 10 po",
      slots: [
        [{ label: "Estoque", grants: [{ type: "weapon", match: ["estoque"] }] }, { label: "Espada larga", grants: [{ type: "weapon", match: ["espada larga"] }] }, { label: "Cualquier arma simple (elige abajo)", grants: [] }],
        [{ label: "Equipo de Diplomático", grants: [{ type: "kit", id: 2, aliases: ["diplomatico"] }] }, { label: "Equipo de Artista", grants: [{ type: "kit", id: 4, aliases: ["actor", "artista"] }] }],
        [{ label: "Laúd / lira", grants: [{ type: "tool", match: ["laud", "lira"], text: "Lira (instrumento musical)" }] }, { label: "Cualquier otro instrumento musical (elige abajo)", grants: [] }],
        [{ label: "Armadura de cuero y 1 daga", grants: [{ type: "armor", match: ["cuero"], exclude: ["tachonad"] }, { type: "weapon", match: ["daga"] }] }]
      ]
    },
    "Brujo": {
      gold: "4d4 × 10 po",
      slots: [
        [{ label: "Ballesta ligera y 20 virotes", grants: [{ type: "weapon", match: ["ballesta ligera"] }, { type: "inv", text: "20 virotes de ballesta", match: ["virote"] }] }, { label: "Cualquier arma simple (elige abajo)", grants: [] }],
        [{ label: "Bolsa de componentes", grants: [{ type: "adv", match: ["bolsa de componentes", "componentes"], text: "Bolsa de componentes" }] }, { label: "Foco arcano", grants: [{ type: "adv", match: ["foco arcano", "cristal", "orbe", "varita"], subMatch: "foco arcano", text: "Foco arcano" }] }],
        [{ label: "Equipo de Erudito", grants: [{ type: "kit", id: 7, aliases: ["erudito", "estudioso"] }] }, { label: "Equipo de Explorador de Mazmorras", grants: [{ type: "kit", id: 3, aliases: ["dungeon", "mazmorra"] }] }],
        [{ label: "Armadura de cuero y 2 dagas (+ 1 arma simple abajo)", grants: [{ type: "armor", match: ["cuero"], exclude: ["tachonad"] }, { type: "weapon", match: ["daga"] }, { type: "weapon", match: ["daga"] }] }]
      ]
    },
    "Clérigo": {
      gold: "5d4 × 10 po",
      slots: [
        [{ label: "Maza", grants: [{ type: "weapon", match: ["maza"] }] }, { label: "Martillo de guerra (si eres competente)", grants: [{ type: "weapon", match: ["martillo de guerra"] }] }],
        [{ label: "Cota de escamas", grants: [{ type: "armor", match: ["cota de escamas", "escamas"] }] }, { label: "Armadura de cuero", grants: [{ type: "armor", match: ["cuero"], exclude: ["tachonad"] }] }, { label: "Cota de malla (si eres competente)", grants: [{ type: "armor", match: ["cota de malla", "malla"] }] }],
        [{ label: "Ballesta ligera y 20 virotes", grants: [{ type: "weapon", match: ["ballesta ligera"] }, { type: "inv", text: "20 virotes de ballesta", match: ["virote"] }] }, { label: "Cualquier arma simple (elige abajo)", grants: [] }],
        [{ label: "Equipo de Sacerdote", grants: [{ type: "kit", id: 6, aliases: ["sacerdote"] }] }, { label: "Equipo de Explorador", grants: [{ type: "kit", id: 5, aliases: ["explorador"], exclude: ["mazmorra", "dungeon"] }] }],
        [{ label: "Escudo y símbolo sagrado", grants: [{ type: "shield" }, { type: "adv", match: ["simbolo sagrado", "amuleto", "emblema", "relicario"], subMatch: "simbolo sagrado", text: "Símbolo sagrado" }] }]
      ]
    },
    "Druida": {
      gold: "2d4 × 10 po",
      slots: [
        [{ label: "Escudo de madera", grants: [{ type: "shield" }] }, { label: "Cualquier arma simple (elige abajo)", grants: [] }],
        [{ label: "Cimitarra", grants: [{ type: "weapon", match: ["cimitarra"] }] }, { label: "Cualquier arma simple cuerpo a cuerpo (elige abajo)", grants: [] }],
        [{ label: "Armadura de cuero, Equipo de Explorador y foco druídico", grants: [{ type: "armor", match: ["cuero"], exclude: ["tachonad"] }, { type: "kit", id: 5, aliases: ["explorador"], exclude: ["mazmorra", "dungeon"] }, { type: "adv", match: ["foco druidico", "muerdago", "totem", "varita de tejo"], subMatch: "foco druidico", text: "Foco druídico" }] }]
      ]
    },
    "Explorador": {
      gold: "5d4 × 10 po",
      slots: [
        [{ label: "Cota de escamas", grants: [{ type: "armor", match: ["cota de escamas", "escamas"] }] }, { label: "Armadura de cuero", grants: [{ type: "armor", match: ["cuero"], exclude: ["tachonad"] }] }],
        [{ label: "2 espadas cortas", grants: [{ type: "weapon", match: ["espada corta"] }, { type: "weapon", match: ["espada corta"] }] }, { label: "2 armas simples cuerpo a cuerpo (elige abajo)", grants: [] }],
        [{ label: "Equipo de Explorador de Mazmorras", grants: [{ type: "kit", id: 3, aliases: ["dungeon", "mazmorra"] }] }, { label: "Equipo de Explorador", grants: [{ type: "kit", id: 5, aliases: ["explorador"], exclude: ["mazmorra", "dungeon"] }] }],
        [{ label: "Arco largo y carcaj con 20 flechas", grants: [{ type: "weapon", match: ["arco largo"] }, { type: "inv", text: "Carcaj con 20 flechas", match: ["flecha"] }] }]
      ]
    },
    "Guerrero": {
      gold: "5d4 × 10 po",
      slots: [
        [{ label: "Cota de malla", grants: [{ type: "armor", match: ["cota de malla", "malla"] }] }, { label: "Armadura de cuero, arco largo y 20 flechas", grants: [{ type: "armor", match: ["cuero"], exclude: ["tachonad"] }, { type: "weapon", match: ["arco largo"] }, { type: "inv", text: "Carcaj con 20 flechas", match: ["flecha"] }] }],
        [{ label: "Escudo (+ 1 arma marcial abajo)", grants: [{ type: "shield" }] }, { label: "2 armas marciales (elige abajo)", grants: [] }],
        [{ label: "Ballesta ligera y 20 virotes", grants: [{ type: "weapon", match: ["ballesta ligera"] }, { type: "inv", text: "20 virotes de ballesta", match: ["virote"] }] }, { label: "2 hachas de mano", grants: [{ type: "weapon", match: ["hacha de mano"] }, { type: "weapon", match: ["hacha de mano"] }] }],
        [{ label: "Equipo de Explorador de Mazmorras", grants: [{ type: "kit", id: 3, aliases: ["dungeon", "mazmorra"] }] }, { label: "Equipo de Explorador", grants: [{ type: "kit", id: 5, aliases: ["explorador"], exclude: ["mazmorra", "dungeon"] }] }]
      ]
    },
    "Hechicero": {
      gold: "3d4 × 10 po",
      slots: [
        [{ label: "Ballesta ligera y 20 virotes", grants: [{ type: "weapon", match: ["ballesta ligera"] }, { type: "inv", text: "20 virotes de ballesta", match: ["virote"] }] }, { label: "Cualquier arma simple (elige abajo)", grants: [] }],
        [{ label: "Bolsa de componentes", grants: [{ type: "adv", match: ["bolsa de componentes", "componentes"], text: "Bolsa de componentes" }] }, { label: "Foco arcano", grants: [{ type: "adv", match: ["foco arcano", "cristal", "orbe", "varita"], subMatch: "foco arcano", text: "Foco arcano" }] }],
        [{ label: "Equipo de Explorador de Mazmorras", grants: [{ type: "kit", id: 3, aliases: ["dungeon", "mazmorra"] }] }, { label: "Equipo de Explorador", grants: [{ type: "kit", id: 5, aliases: ["explorador"], exclude: ["mazmorra", "dungeon"] }] }],
        [{ label: "2 dagas", grants: [{ type: "weapon", match: ["daga"] }, { type: "weapon", match: ["daga"] }] }]
      ]
    },
    "Mago": {
      gold: "4d4 × 10 po",
      slots: [
        [{ label: "Bastón", grants: [{ type: "weapon", match: ["baston"] }] }, { label: "Daga", grants: [{ type: "weapon", match: ["daga"] }] }],
        [{ label: "Bolsa de componentes", grants: [{ type: "adv", match: ["bolsa de componentes", "componentes"], text: "Bolsa de componentes" }] }, { label: "Foco arcano", grants: [{ type: "adv", match: ["foco arcano", "cristal", "orbe", "varita"], subMatch: "foco arcano", text: "Foco arcano" }] }],
        [{ label: "Equipo de Erudito", grants: [{ type: "kit", id: 7, aliases: ["erudito", "estudioso"] }] }, { label: "Equipo de Explorador", grants: [{ type: "kit", id: 5, aliases: ["explorador"], exclude: ["mazmorra", "dungeon"] }] }],
        [{ label: "Libro de conjuros", grants: [{ type: "adv", match: ["libro de conjuros"], text: "Libro de conjuros" }] }]
      ]
    },
    "Monje": {
      gold: "5d4 po",
      slots: [
        [{ label: "Espada corta", grants: [{ type: "weapon", match: ["espada corta"] }] }, { label: "Cualquier arma simple (elige abajo)", grants: [] }],
        [{ label: "Equipo de Explorador de Mazmorras", grants: [{ type: "kit", id: 3, aliases: ["dungeon", "mazmorra"] }] }, { label: "Equipo de Explorador", grants: [{ type: "kit", id: 5, aliases: ["explorador"], exclude: ["mazmorra", "dungeon"] }] }],
        [{ label: "10 dardos", grants: [{ type: "weapon", match: ["dardo"] }, { type: "inv", text: "10 dardos", match: ["dardo"] }] }]
      ]
    },
    "Paladín": {
      gold: "5d4 × 10 po",
      slots: [
        [{ label: "Escudo (+ 1 arma marcial abajo)", grants: [{ type: "shield" }] }, { label: "2 armas marciales (elige abajo)", grants: [] }],
        [{ label: "5 jabalinas", grants: [{ type: "weapon", match: ["jabalina"] }, { type: "inv", text: "5 jabalinas", match: ["jabalina"] }] }, { label: "Cualquier arma simple cuerpo a cuerpo (elige abajo)", grants: [] }],
        [{ label: "Equipo de Sacerdote", grants: [{ type: "kit", id: 6, aliases: ["sacerdote"] }] }, { label: "Equipo de Explorador", grants: [{ type: "kit", id: 5, aliases: ["explorador"], exclude: ["mazmorra", "dungeon"] }] }],
        [{ label: "Cota de malla y símbolo sagrado", grants: [{ type: "armor", match: ["cota de malla", "malla"] }, { type: "adv", match: ["simbolo sagrado", "amuleto", "emblema", "relicario"], subMatch: "simbolo sagrado", text: "Símbolo sagrado" }] }]
      ]
    },
    "Pícaro": {
      gold: "4d4 × 10 po",
      slots: [
        [{ label: "Estoque", grants: [{ type: "weapon", match: ["estoque"] }] }, { label: "Espada corta", grants: [{ type: "weapon", match: ["espada corta"] }] }],
        [{ label: "Arco corto y 20 flechas", grants: [{ type: "weapon", match: ["arco corto"] }, { type: "inv", text: "Carcaj con 20 flechas", match: ["flecha"] }] }, { label: "Espada corta", grants: [{ type: "weapon", match: ["espada corta"] }] }],
        [{ label: "Equipo de Ladrón", grants: [{ type: "kit", id: 1, aliases: ["ladron"] }] }, { label: "Equipo de Explorador de Mazmorras", grants: [{ type: "kit", id: 3, aliases: ["dungeon", "mazmorra"] }] }, { label: "Equipo de Explorador", grants: [{ type: "kit", id: 5, aliases: ["explorador"], exclude: ["mazmorra", "dungeon"] }] }],
        [{ label: "Armadura de cuero, 2 dagas y herramientas de ladrón", grants: [{ type: "armor", match: ["cuero"], exclude: ["tachonad"] }, { type: "weapon", match: ["daga"] }, { type: "weapon", match: ["daga"] }, { type: "tool", match: ["ladron"], text: "Herramientas de ladrón" }] }]
      ]
    },
    "Samurái (Homebrew)": {
      gold: "5d4 × 10 po",
      slots: [
        [{ label: "Cota de escamas", grants: [{ type: "armor", match: ["cota de escamas", "escamas"] }] }, { label: "Armadura de cuero, arco largo y 20 flechas", grants: [{ type: "armor", match: ["cuero"], exclude: ["tachonad"] }, { type: "weapon", match: ["arco largo"] }, { type: "inv", text: "Carcaj con 20 flechas", match: ["flecha"] }] }],
        [{ label: "Espada larga (katana) y espada corta (wakizashi)", grants: [{ type: "weapon", match: ["espada larga"] }, { type: "weapon", match: ["espada corta"] }] }, { label: "2 armas marciales (elige abajo)", grants: [] }],
        [{ label: "Equipo de Diplomático", grants: [{ type: "kit", id: 2, aliases: ["diplomatico"] }] }, { label: "Equipo de Explorador", grants: [{ type: "kit", id: 5, aliases: ["explorador"], exclude: ["mazmorra", "dungeon"] }] }],
        [{ label: "Materiales de caligrafía", grants: [{ type: "tool", match: ["caligrafia"], text: "Materiales de caligrafía" }] }, { label: "Herramientas de herrero", grants: [{ type: "tool", match: ["herrero"], text: "Herramientas de herrero" }] }]
      ]
    },
    "Defensor": {
      gold: "5d4 × 10 po",
      slots: [
        [{ label: "Cota de malla y 2 escudos", grants: [{ type: "armor", match: ["cota de malla", "malla"] }, { type: "shield" }, { type: "inv", text: "Escudo secundario", match: ["escudo secundario"] }] }],
        [{ label: "Equipo de Explorador", grants: [{ type: "kit", id: 5, aliases: ["explorador"], exclude: ["mazmorra", "dungeon"] }] }, { label: "Equipo de Explorador de Mazmorras", grants: [{ type: "kit", id: 3, aliases: ["dungeon", "mazmorra"] }] }]
      ]
    },
    "El Luchador": {
      gold: "4d4 × 10 po",
      slots: [
        [{ label: "1 arma sencilla (elige abajo)", grants: [] }, { label: "Objeto pesado (arma improvisada predilecta)", grants: [{ type: "customWeapon", name: "Arma improvisada predilecta", damage: "1d8 contundente" }] }],
        [{ label: "Atuendo de combate y máscara de lucha", grants: [{ type: "inv", text: "Atuendo de combate y máscara de lucha", match: ["atuendo de combate", "mascara de lucha"] }] }],
        [{ label: "Equipo de Explorador", grants: [{ type: "kit", id: 5, aliases: ["explorador"], exclude: ["mazmorra", "dungeon"] }] }, { label: "Equipo de Artista", grants: [{ type: "kit", id: 4, aliases: ["actor", "artista"] }] }]
      ]
    },
    "Hoja Espiritual": {
      gold: "5d4 × 10 po",
      slots: [
        [{ label: "Cota de escamas", grants: [{ type: "armor", match: ["cota de escamas", "escamas"] }] }, { label: "Armadura de cuero", grants: [{ type: "armor", match: ["cuero"], exclude: ["tachonad"] }] }],
        [{ label: "Arma o par de armas base de tu Vínculo del Alma (elige abajo)", grants: [] }],
        [{ label: "Equipo de Explorador", grants: [{ type: "kit", id: 5, aliases: ["explorador"], exclude: ["mazmorra", "dungeon"] }] }, { label: "Equipo de Explorador de Mazmorras", grants: [{ type: "kit", id: 3, aliases: ["dungeon", "mazmorra"] }] }]
      ]
    },
    "Vexilario": {
      gold: "5d4 × 10 po",
      slots: [
        [{ label: "Cota de escamas", grants: [{ type: "armor", match: ["cota de escamas", "escamas"] }] }, { label: "Armadura de cuero", grants: [{ type: "armor", match: ["cuero"], exclude: ["tachonad"] }] }],
        [{ label: "Escudo (+ 1 arma marcial abajo)", grants: [{ type: "shield" }] }, { label: "Arma de asta marcial o 2 armas marciales (elige abajo)", grants: [] }],
        [{ label: "Estandarte de guerra con arnés dorsal y cuerno de batalla", grants: [{ type: "inv", text: "Estandarte de guerra con arnés dorsal y cuerno de batalla", match: ["estandarte de guerra", "cuerno de batalla"] }] }],
        [{ label: "Equipo de Explorador", grants: [{ type: "kit", id: 5, aliases: ["explorador"], exclude: ["mazmorra", "dungeon"] }] }, { label: "Equipo de Explorador de Mazmorras", grants: [{ type: "kit", id: 3, aliases: ["dungeon", "mazmorra"] }] }]
      ]
    },
    "Novice": {
      gold: "4d4 × 10 po",
      slots: [
        [{ label: "Armadura de cuero", grants: [{ type: "armor", match: ["cuero"], exclude: ["tachonad"] }] }],
        [{ label: "2 armas simples a elección (elige abajo en Armas Competentes)", grants: [] }],
        [{ label: "1 herramienta de artesano o kit a elección (elige abajo)", grants: [] }],
        [{ label: "Cualquier kit de inicio (elige abajo en Kits de Inicio)", grants: [] }]
      ]
    }
  };

  const EXTRA_SPELL_SOURCES = ["Pergamino / Libro", "Subclase", "Objeto mágico", "Bendición / Campaña", "Raza", "Dote"];

  // Dotes que otorgan acceso a magia
  const MAGIC_FEATS = new Set([
    "Iniciado en la Magia", "Ritualista", "Francotirador de Conjuros",
    "Tocado por lo Desconocido", "Tocado por las Sombras", "Artificiero Iniciado",
    "Telequinético", "Telepatía", "Magia Alta de Drow", "Magia de Elfo del Bosque",
    "Teletransportación Feérica"
  ]);

  // =========================================================================
  // ESTADO DEL PERSONAJE
  // =========================================================================
  function createDefaultChar() {
    return {
      nombre: "",
      jugador: "",
      alineamiento: "",
      xp: 0,
      razaId: null,
      subrazaIdx: 0,
      dragonAncestry: "Rojo",
      eladrinSeason: "Otoño",
      shifterForm: "Piel Bestial",
      simic1: "manta",
      simic5: "caparazon",
      halfElfHeritage: "truco",
      customLineageTrait: "darkvision",
      tieflingVariant: "alado",
      tamanoElegido: "Mediano",
      usarTashaFlex: false,
      flexMode: "2-1",
      flexPicks: ["FUE", "CON", "DES"],
      statMethod: "standard", // standard | pointbuy | roll | manual
      baseStats: { FUE: 15, DES: 13, CON: 14, INT: 8, SAB: 12, CAR: 10 },
      rolledPool: [],
      clases: [{ classId: null, nivel: 1, subclaseId: null }],
      novice: {
        enfoque: "acero",
        catA: [],
        oficiosMode: ["2hab", "2hab"],
        catBD: [],
        unarmoredVariant: "barb",
        explorerVariant: "tasha"
      },
      hpMethod: "average",
      hpManualBase: 10,
      hpBonusExtra: 0,
      trasfondoId: null,
      pickedSkills: [],
      pickedExpertise: [],
      usarAstutoTasha: !IS_HB,
      idiomasExtra: "",
      competenciasExtra: "",
      asiChoices: [],
      extraFeatCount: 0,
      fightingStyles: [],
      pactBoon: "",
      metamagic: [],
      maneuvers: [],
      invocations: [],
      infusions: [],
      armorMode: "none",
      useShield: false,
      acBonus: 0,
      initBonus: 0,
      speedBonus: 0,
      weapons: [],
      inventory: [],
      coins: { pc: 0, pp: 0, pe: 0, po: 0, ppt: 0 },
      equipmentNotes: "",
      spells: [],
      extraSpells: [],
      hiddenAutoSpells: [],
      allowExtraSpells: false,
      edad: "", altura: "", peso: "", ojos: "", piel: "", pelo: "",
      personalidad: "", ideales: "", vinculos: "", defectos: "",
      historia: "", aliados: ""
    };
  }

  const UI = {
    tab: "atributos",
    raceCatFilter: "",
    raceSearch: "",
    spellSearch: "",
    spellLevelFilter: "",
    spellClassFilter: "AUTO",
    spellShowAll: false,
    extraSpellSearch: "",
    extraSpellLevel: "",
    extraSpellSource: "Pergamino / Libro",
    sheetDetailedSpells: false,
    sheetIncludePage1: true,
    sheetIncludePage2: true,
    sheetIncludeSpells: true,
    sheetBlankSpells: false,
    sheetSpellLines: false,
    sheetDensity: "comfy",
    weaponSelectId: 18,
    itemSelectCat: "kits_inicio",
    itemSelectId: 5
  };

  const ROSTER_KEY = STORAGE_KEY + "_roster";
  function makeCharId() { return "ch_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6); }

  function sanitizeCharClasses(cObj) {
    const validIds = new Set((DATA.clases || []).map(c => c.id));
    if (!Array.isArray(cObj.clases) || !cObj.clases.length) {
      cObj.clases = [{ classId: null, nivel: 1, subclaseId: null }];
    } else if (validIds.size) {
      const kept = cObj.clases.filter((x, idx) => (idx === 0 && (x.classId == null || x.classId === "")) || validIds.has(Number(x.classId)));
      cObj.clases = kept.length ? kept : [{ classId: null, nivel: 1, subclaseId: null }];
    }
    const def = createDefaultChar();
    cObj.novice = Object.assign({}, def.novice, cObj.novice || {});
    if (!Array.isArray(cObj.novice.catA)) cObj.novice.catA = [];
    if (!Array.isArray(cObj.novice.catBD)) cObj.novice.catBD = [];
    if (!Array.isArray(cObj.novice.oficiosMode) || cObj.novice.oficiosMode.length < 2) cObj.novice.oficiosMode = ["2hab", "2hab"];
    ["fightingStyles", "metamagic", "maneuvers", "invocations", "infusions", "extraSpells", "hiddenAutoSpells"].forEach(k => {
      if (!Array.isArray(cObj[k])) cObj[k] = [];
    });
    if (typeof cObj.pactBoon !== "string") cObj.pactBoon = "";
    if (typeof cObj.dragonAncestry !== "string" || !cObj.dragonAncestry) cObj.dragonAncestry = "Rojo";
    if (!cObj.eladrinSeason) cObj.eladrinSeason = "Otoño";
    if (!cObj.shifterForm) cObj.shifterForm = "Piel Bestial";
    if (!cObj.simic1) cObj.simic1 = "manta";
    if (!cObj.simic5) cObj.simic5 = "caparazon";
    if (!cObj.halfElfHeritage) cObj.halfElfHeritage = "truco";
    if (!cObj.customLineageTrait) cObj.customLineageTrait = "darkvision";
    if (!cObj.tieflingVariant) cObj.tieflingVariant = "alado";
    return cObj;
  }

  function loadRoster() {
    try {
      const raw = localStorage.getItem(ROSTER_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.list) && parsed.list.length) {
          parsed.list.forEach(item => { item.data = sanitizeCharClasses(Object.assign(createDefaultChar(), item.data || {})); });
          if (!parsed.list.some(x => x.id === parsed.activeId)) parsed.activeId = parsed.list[0].id;
          return parsed;
        }
      }
    } catch {}
    // Migración automática desde el guardado único anterior para no perder tu personaje actual
    let first = createDefaultChar();
    try {
      const legacy = localStorage.getItem(STORAGE_KEY);
      if (legacy) first = Object.assign(createDefaultChar(), JSON.parse(legacy));
    } catch {}
    first = sanitizeCharClasses(first);
    const id = makeCharId();
    return { activeId: id, list: [{ id, data: first }] };
  }

  validateDataIntegrity();
  let roster = loadRoster();
  let char = roster.list.find(x => x.id === roster.activeId).data;

  function saveChar() {
    const slot = roster.list.find(x => x.id === roster.activeId);
    if (slot) slot.data = char;
    try {
      localStorage.setItem(ROSTER_KEY, JSON.stringify(roster));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(char));
    } catch {}
  }

  window.switchChar = function(id) {
    const found = roster.list.find(x => x.id === id);
    if (!found) return;
    roster.activeId = id;
    char = sanitizeCharClasses(found.data);
    saveChar(); render();
    toast("Personaje activo: " + (char.nombre || "Sin nombre"));
  };
  window.newCharSlot = function() {
    const fresh = sanitizeCharClasses(createDefaultChar());
    const id = makeCharId();
    roster.list.push({ id, data: fresh });
    roster.activeId = id;
    char = fresh;
    saveChar(); render();
    toast("Nuevo personaje creado");
  };
  window.dupCharSlot = function() {
    const clone = sanitizeCharClasses(JSON.parse(JSON.stringify(char)));
    clone.nombre = (char.nombre || "Personaje") + " (Copia)";
    const id = makeCharId();
    roster.list.push({ id, data: clone });
    roster.activeId = id;
    char = clone;
    saveChar(); render();
    toast("Personaje duplicado");
  };
  window.delCharSlot = function() {
    if (roster.list.length <= 1) { resetChar(); return; }
    if (!confirm(`¿Eliminar a "${char.nombre || "este personaje"}" de la lista guardada?`)) return;
    roster.list = roster.list.filter(x => x.id !== roster.activeId);
    roster.activeId = roster.list[0].id;
    char = sanitizeCharClasses(roster.list[0].data);
    saveChar(); render();
    toast("Personaje eliminado");
  };

  // =========================================================================
  // UTILIDADES
  // =========================================================================
  function norm(s) {
    return (s || "").toString().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }
  function esc(s) {
    return (s === null || s === undefined ? "" : String(s))
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function mod(score) { return Math.floor((score - 10) / 2); }
  function fmtMod(n) { return n >= 0 ? "+" + n : String(n); }
  function toast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._id);
    t._id = setTimeout(() => t.classList.remove("show"), 2300);
  }
  function getRace() { return char.razaId ? ((DATA.razas || []).find(r => r.id === Number(char.razaId)) || null) : null; }
  function getSubrace(r) {
    if (!r || !r.subrazas || !r.subrazas.length) return null;
    const idx = Math.min(Math.max(0, Number(char.subrazaIdx) || 0), r.subrazas.length - 1);
    return r.subrazas[idx];
  }
  function getClassById(id) { return id ? ((DATA.clases || []).find(c => c.id === Number(id)) || null) : null; }
  function getSubclass(cl, subId) {
    if (!cl || !subId) return null;
    return (cl.subclases || []).find(s => s.id === Number(subId)) || null;
  }
  function getBackground() { return char.trasfondoId ? ((DATA.trasfondos || []).find(t => t.id === Number(char.trasfondoId)) || null) : null; }
  function getFeatById(id) { return (DATA.dotes || []).find(d => d.id === Number(id)) || null; }

  // =========================================================================
  // REGLAS RACIALES (HABILIDADES, ARMAS, ARMADURAS, HERRAMIENTAS, MAGIA)
  // =========================================================================
  function getRacialRules(race, subrace, totalLevel) {
    const fixedSkills = [];
    const skillPools = []; // { label, count, options }
    const armors = new Set(); // Ligera, Media, Pesada, Escudo
    const weapons = new Set(); // nombres exactos normalizados o "marciales"/"simples"
    const tools = { artesano: false, artesanoSpecific: new Set(), instrumento: false, juego: false, ladron: false, navegacion: false, disfraz: false, envenenador: false, falsificacion: false, herboristeria: false };
    let naturalArmor = false;
    let innateMagic = false;
    let innateMagicLabel = "";

    if (!race) return { fixedSkills, skillPools, armors, weapons, tools, naturalArmor, innateMagic, innateMagicLabel };
    const id = race.id;
    const sname = subrace ? subrace.nombre : "";

    // Habilidades raciales
    if (id === 1 && char.customLineageTrait === "skill") skillPools.push({ source: "Raza", label: "Linaje Customizado (Rasgo Variable)", count: 1, options: ALL_SKILL_NAMES });
    if (id === 3) fixedSkills.push("Percepción"); // Elfo (Sentidos Agudos)
    if (id === 4 && sname === "Humano Variante") skillPools.push({ source: "Raza", label: "Humano Variante", count: 1, options: ALL_SKILL_NAMES });
    if (id === 8 && sname !== "Semielfo Variante (Herencia Élfica)") skillPools.push({ source: "Raza", label: "Semielfo", count: 2, options: ALL_SKILL_NAMES });
    if (id === 9) fixedSkills.push("Intimidación"); // Semiorco
    if (id === 11 || id === 36) fixedSkills.push("Sigilo"); // Bugbear
    if (id === 13) fixedSkills.push("Percepción"); // Grung
    if (id === 16) skillPools.push({ source: "Raza", label: "Lizardfolk (Legado)", count: 2, options: ["Trato con Animales", "Naturaleza", "Percepción", "Sigilo", "Supervivencia"] });
    if (id === 17) skillPools.push({ source: "Raza", label: "Orco (Legado)", count: 2, options: ["Trato con Animales", "Perspicacia", "Intimidación", "Medicina", "Naturaleza", "Percepción", "Supervivencia"] });
    if (id === 21) fixedSkills.push("Sigilo"); // Owlin
    if (id === 22 || id === 51) fixedSkills.push("Percepción"); // Harengon
    if (id === 25 && sname === "Githyanki") skillPools.push({ source: "Raza", label: "Githyanki", count: 1, options: ALL_SKILL_NAMES });
    if (id === 26 || id === 49) fixedSkills.push("Atletismo"); // Goliath
    if (id === 28) skillPools.push({ source: "Raza", label: "Kenku (Legado)", count: 2, options: ["Acrobacias", "Engaño", "Juego de Manos", "Sigilo"] });
    if (id === 29) fixedSkills.push("Atletismo", "Percepción"); // Locathah
    if (id === 30 || id === 60) fixedSkills.push("Percepción", "Sigilo"); // Tabaxi
    if (id === 31) fixedSkills.push("Supervivencia"); // Tortuga Legado
    if (id === 33) fixedSkills.push("Persuasión"); // Verdan
    if (id === 37 || id === 66) skillPools.push({ source: "Raza", label: "Centauro", count: 1, options: ["Trato con Animales", "Medicina", "Naturaleza", "Supervivencia"] });
    if (id === 38) skillPools.push({ source: "Raza", label: "Cambiaformas", count: 1, options: ["Acrobacias", "Atletismo", "Intimidación", "Supervivencia"] });
    if (id === 39) skillPools.push({ source: "Raza", label: "Cambiante", count: 2, options: ["Engaño", "Perspicacia", "Intimidación", "Interpretación", "Persuasión"] });
    if (id === 41 || id === 42 || id === 59) fixedSkills.push("Percepción"); // Eladrín, Elfo Mar, Shadar-Kai Multiverso
    if (id === 45) skillPools.push({ source: "Raza", label: "Githyanki (Multiverso)", count: 1, options: ALL_SKILL_NAMES });
    if (id === 53) skillPools.push({ source: "Raza", label: "Kenku (Multiverso)", count: 2, options: ALL_SKILL_NAMES });
    if (id === 54 && sname.includes("Astucia")) skillPools.push({ source: "Raza", label: "Kobold (Astucia)", count: 1, options: ["Conocimiento Arcano", "Investigación", "Medicina", "Juego de Manos", "Supervivencia"] });
    if (id === 55) skillPools.push({ source: "Raza", label: "Lizardfolk", count: 2, options: ["Trato con Animales", "Medicina", "Naturaleza", "Percepción", "Sigilo", "Supervivencia"] });
    if (id === 58 || id === 65) fixedSkills.push("Interpretación", "Persuasión"); // Sátiro
    if (id === 61) skillPools.push({ source: "Raza", label: "Tortuga", count: 1, options: ["Trato con Animales", "Medicina", "Naturaleza", "Percepción", "Sigilo", "Supervivencia"] });
    if (id === 64) skillPools.push({ source: "Raza", label: "Leónido", count: 1, options: ["Atletismo", "Intimidación", "Percepción", "Supervivencia"] });
    if (id === 68) skillPools.push({ source: "Raza", label: "Minotauro (Ravnica)", count: 1, options: ["Intimidación", "Persuasión"] });
    if (id === 70) skillPools.push({ source: "Raza", label: "Vedalken", count: 1, options: ["Conocimiento Arcano", "Historia", "Investigación", "Medicina", "Interpretación", "Juego de Manos"] });
    if (id === 71 || id === 72 || id === 73) skillPools.push({ source: "Raza", label: race.nombre, count: 2, options: ALL_SKILL_NAMES });

    // Armaduras, armas y herramientas raciales
    if (id === 2) { // Enano
      ["hacha de guerra", "hacha de mano", "martillo ligero", "martillo de guerra"].forEach(w => weapons.add(w));
      ["herramientas de herrero", "materiales de cervecería", "herramientas de albañil"].forEach(t => tools.artesanoSpecific.add(t));
      if (sname === "Enano de la Montaña") { armors.add("Ligera"); armors.add("Media"); }
    }
    if (id === 3) { // Elfo
      if (sname === "Alto Elfo" || sname === "Elfo de los Bosques") {
        ["espada larga", "espada corta", "arco corto", "arco largo"].forEach(w => weapons.add(w));
      } else if (sname === "Elfo Oscuro o Drow") {
        ["estoque", "espada corta", "ballesta de mano"].forEach(w => weapons.add(w));
      } else if (sname === "Elfo del Mar (Legado)") {
        ["lanza", "tridente", "ballesta ligera", "red"].forEach(w => weapons.add(w));
      }
    }
    if (id === 42) { ["lanza", "tridente", "ballesta ligera", "red"].forEach(w => weapons.add(w)); } // Elfo de Mar MPMM
    if (id === 7 && sname === "Gnomo de las Rocas") tools.artesanoSpecific.add("herramientas de hojalatero");
    if (id === 8 && sname === "Semielfo Variante (Herencia Élfica)" && char.halfElfHeritage === "armas") { ["espada larga", "espada corta", "arco corto", "arco largo"].forEach(w => weapons.add(w)); }
    if (id === 14) { armors.add("Ligera"); weapons.add("marciales"); } // Hobgoblin Legado
    if (id === 25 && sname === "Githyanki") { armors.add("Ligera"); armors.add("Media"); ["espada corta", "espada larga", "espadón"].forEach(w => weapons.add(w)); tools.artesano = true; }
    if (id === 45) { weapons.add("marciales"); tools.artesano = true; } // Githyanki MPMM
    if (id === 41 || id === 42 || id === 59) { tools.artesano = true; } // Trance MPMM
    if (id === 58 || id === 65) tools.instrumento = true; // Sátiro
    if (id === 70) tools.artesano = true; // Vedalken

    // Armadura natural racial
    if ([16, 29, 31, 55, 61, 67].includes(id)) naturalArmor = true;

    // Magia innata racial
    if (id === 2 && sname.includes("Duergar") && totalLevel >= 3) { innateMagic = true; innateMagicLabel = "Magia Duergar"; }
    if (id === 3 && (sname === "Alto Elfo" || sname === "Elfo Oscuro o Drow" || sname === "Elfo Pálido (Exandria)")) { innateMagic = true; innateMagicLabel = `Magia racial (${sname})`; }
    if (id === 5 && sname === "Mediano de Lotusden") { innateMagic = true; innateMagicLabel = "Hijo de los Bosques"; }
    if (id === 7 && sname === "Gnomo del Bosque") { innateMagic = true; innateMagicLabel = "Ilusionista Natural"; }
    if (id === 8 && sname === "Semielfo Variante (Herencia Élfica)" && (char.halfElfHeritage === "truco" || char.halfElfHeritage === "drow")) { innateMagic = true; innateMagicLabel = char.halfElfHeritage === "drow" ? "Magia Drow (Semielfo)" : "Truco de Alto Elfo (Semielfo)"; }
    if (id === 10 && !(sname.includes("Salvaje") && char.tieflingVariant === "alado")) { innateMagic = true; innateMagicLabel = sname.includes("Salvaje") ? `Tiefling (${char.tieflingVariant === "lengua" ? "Lengua del Diablo" : "Fuego Infernal"})` : "Legado Infernal (Tiefling)"; }
    if ([18, 20, 23, 24, 25, 27, 32, 35, 43, 44, 45, 46, 50, 62, 63, 72].includes(id)) {
      innateMagic = true; innateMagicLabel = `Magia innata (${race.nombre})`;
    }
    if ([34, 40, 47].includes(id) && totalLevel >= 3) {
      innateMagic = true; innateMagicLabel = `Magia innata (${race.nombre} N3+)`;
    }
    if (id === 54 && sname.includes("Hechicería")) { innateMagic = true; innateMagicLabel = "Hechicería Draconiana (Kobold)"; }

    return { fixedSkills, skillPools, armors, weapons, tools, naturalArmor, innateMagic, innateMagicLabel };
  }

  // =========================================================================
  // VALIDACIÓN DE ASIGNACIÓN DE HABILIDADES POR POOLS (BIPARTITE MATCHING)
  // =========================================================================
  // Dado un conjunto de pools [{id, label, count, options}] y un conjunto de habilidades elegidas `picked`,
  // verifica si `picked` puede asignarse legalmente a los pools sin exceder el cupo de ninguno.
  const TOOL_THIEF = "Herramientas de ladrón";
  function canAssignSkillsToPools(pickedList, pools) {
    // Expand pools into individual slots: each slot has allowed options set
    const slots = [];
    pools.forEach(p => {
      const optSet = new Set(p.options);
      for (let i = 0; i < p.count; i++) slots.push(optSet);
    });
    if (pickedList.length > slots.length) return false;
    // Standard augmenting-path bipartite matching (pickedList -> slots)
    const matchSlot = new Array(slots.length).fill(-1);
    function dfs(u, visited) {
      const sk = pickedList[u];
      for (let v = 0; v < slots.length; v++) {
        if (!visited[v] && slots[v].has(sk)) {
          visited[v] = true;
          if (matchSlot[v] === -1 || dfs(matchSlot[v], visited)) {
            matchSlot[v] = u;
            return true;
          }
        }
      }
      return false;
    }
    for (let u = 0; u < pickedList.length; u++) {
      if (!dfs(u, new Array(slots.length).fill(false))) return false;
    }
    return true;
  }


  // =========================================================================
  // MOTOR DE REGLAS NOVICE / SUPER NOVICE (MODO RO)
  // =========================================================================
  const SN_CAST_CLASSES = ["Bardo", "Clérigo", "Druida", "Explorador", "Hechicero", "Mago", "Paladín"];
  const SN_CANTRIP_CLASSES = new Set(["Bardo", "Clérigo", "Druida", "Hechicero", "Mago"]);
  const SN_INT_SAB_SKILLS = ["Conocimiento Arcano", "Historia", "Investigación", "Medicina", "Naturaleza", "Percepción", "Perspicacia", "Religión", "Supervivencia", "Trato con Animales"];

  function getNoviceState(classEntries) {
    const novEntry = classEntries.find(ce => ce.cl.nombre === "Novice");
    if (!novEntry) return null;
    const nov = char.novice || createDefaultChar().novice;
    const lvl = novEntry.nivel;
    const isSuper = lvl >= 3 && novEntry.sub && novEntry.sub.nombre === "Super Novice";
    const row = (novEntry.cl.tabla_progresion || []).find(r => r.nivel === lvl) || {};
    const maxCatA = isSuper ? (Number(row.competencias_cat_a) || 0) : 0;
    const maxCatBD = isSuper ? (Number(row.aprendizajes_cat_b_d) || 0) : 0;
    const snSub = (novEntry.cl.subclases || [])[0] || null;
    const cats = (snSub && snSub.catalogos) || { catalogo_a_competencias: [], catalogo_b_pasivos: [], catalogo_c_activos: [], catalogo_d_magicos: [] };

    let catA = (nov.catA || []).slice(0, maxCatA);
    if (!catA.includes("Armaduras Medias")) catA = catA.filter(x => x !== "Armaduras Pesadas");
    const cleanA = [];
    const cntA = {};
    catA.forEach(p => {
      const lim = p === "Oficios y Habilidades" ? 2 : 1;
      if ((cntA[p] || 0) < lim && cleanA.length < maxCatA) {
        cntA[p] = (cntA[p] || 0) + 1;
        cleanA.push(p);
      }
    });
    nov.catA = cleanA;

    let bd = [...new Set(nov.catBD || [])].slice(0, maxCatBD);
    function checkBDReq(key, list) {
      const hasSpellAny = list.some(k => k.startsWith("D:Lanzamiento:"));
      const hasSpell = cl => list.includes("D:Lanzamiento:" + cl);
      const hasPact = list.includes("D:Magia del Pacto (Pact Magic)");
      const hasFont = list.includes("D:Fuente de Magia (Font of Magic)");
      if (key === "D:Beneficio del Pacto (Pact Boon)") return hasPact ? "" : "Requiere Magia del Pacto";
      if (key === "D:Invocaciones Sobrenaturales (Eldritch Invocations)") return hasPact ? "" : "Requiere Magia del Pacto";
      if (key === "D:Canalizar Divinidad (Turn Undead & Harness Divine Power)") return (hasSpell("Clérigo") || hasSpell("Paladín")) ? "" : "Requiere Lanzamiento de Conjuros (Clérigo o Paladín)";
      if (key === "D:Conciencia Primordial (Primeval / Primal Awareness)") return (hasSpell("Explorador") || hasSpell("Druida")) ? "" : "Requiere Lanzamiento de Conjuros (Explorador o Druida)";
      if (key === "D:Fuente de Magia (Font of Magic)") return hasSpellAny ? "" : "Requiere Lanzamiento de Conjuros";
      if (key === "D:Golpe Divino (Divine Smite)") return (hasSpellAny || hasPact) ? "" : "Requiere Lanzamiento de Conjuros o Magia del Pacto";
      if (key === "D:Metamagia (Metamagic)") return hasFont ? "" : "Requiere Fuente de Magia";
      if (key === "D:Recuperación Arcana (Arcane Recovery)") return hasSpellAny ? "" : "Requiere Lanzamiento de Conjuros";
      return "";
    }
    let changed = true;
    while (changed) {
      changed = false;
      const next = bd.filter(k => !checkBDReq(k, bd));
      if (next.length !== bd.length) { bd = next; changed = true; }
    }
    nov.catBD = bd;

    const spellClasses = bd.filter(k => k.startsWith("D:Lanzamiento:")).map(k => k.replace("D:Lanzamiento:", ""));
    const hasPactMagic = bd.includes("D:Magia del Pacto (Pact Magic)");
    const enfoque = lvl >= 5 ? (nov.enfoque === "magia" ? "magia" : "acero") : "acero";

    return {
      entry: novEntry, lvl, isSuper, maxCatA, maxCatBD, snSub, cats,
      catA: cleanA, catBD: bd, oficiosMode: nov.oficiosMode || ["2hab", "2hab"],
      unarmoredVariant: nov.unarmoredVariant || "barb",
      explorerVariant: nov.explorerVariant || "tasha",
      enfoque, spellClasses, hasPactMagic, checkBDReq
    };
  }


  // =========================================================================
  // MOTOR DE CONJUROS OTORGADOS AUTOMÁTICAMENTE (SUBCLASE, RAZA, DOTE, INVOCACIÓN)
  // =========================================================================
  let _spellNameCacheLen = -1;
  let _spellNameCache = null;

  function findSpellByNames(names) {
    const list = DATA.hechizos || [];
    if (_spellNameCacheLen !== list.length || !_spellNameCache) {
      _spellNameCache = new Map();
      list.forEach(sp => {
        const k1 = norm(sp.nombre);
        if (k1 && !_spellNameCache.has(k1)) _spellNameCache.set(k1, sp);
        const k2 = norm(fixName(sp.nombre));
        if (k2 && !_spellNameCache.has(k2)) _spellNameCache.set(k2, sp);
      });
      _spellNameCacheLen = list.length;
    }
    const arr = Array.isArray(names) ? names : [names];
    for (let i = 0; i < arr.length; i++) {
      const hit = _spellNameCache.get(norm(arr[i]));
      if (hit) return hit;
    }
    return null;
  }

  function computeAutoSpells({ race, subrace, classEntries, casters, chosenFeats, activeInvocations, totalLevel }) {
    const allSpells = DATA.hechizos || [];
    const byId = new Map(); // id -> { sp, sources: [], shortTags: [], notes: [] }

    function grantSpell(sp, sourceLabel, shortTag, note) {
      if (!sp) return;
      let rec = byId.get(sp.id);
      if (!rec) {
        rec = { sp, sources: [], shortTags: [], notes: [] };
        byId.set(sp.id, rec);
      }
      if (sourceLabel && !rec.sources.includes(sourceLabel)) rec.sources.push(sourceLabel);
      if (shortTag && !rec.shortTags.includes(shortTag)) rec.shortTags.push(shortTag);
      if (note && !rec.notes.includes(note)) rec.notes.push(note);
    }
    function grantByNames(names, sourceLabel, shortTag, note) {
      grantSpell(findSpellByNames(names), sourceLabel, shortTag, note);
    }

    // 1. Subclases (oficiales, RO y Homebrew ya resueltos en casters.freeSpellIds)
    casters.forEach(c => {
      const lbl = c.subclase ? `Subclase: ${fixName(c.subclase)}` : `Clase: ${c.clase}`;
      (c.freeSpellIds || []).forEach(sid => {
        const sp = allSpells.find(x => x.id === sid);
        if (sp) grantSpell(sp, lbl, "Subclase", sp.nivel === 0 ? "Truco gratuito" : "Siempre preparado");
      });
    });

    // 1b. Subclases con conjuros fijos adicionales (trucos de dominio, patrono celestial, sombra, totémico, soberano)
    classEntries.forEach(ce => {
      const cn = ce.cl.nombre, lv = ce.nivel, sn = ce.sub ? ce.sub.nombre : "";
      if (cn === "Clérigo" && sn === "Dominio de Luz") {
        grantByNames(["Luz"], "Subclase: Dominio de Luz", "Subclase", "Truco gratuito");
      }
      if (cn === "Clérigo" && sn === "Dominio de la Tumba") {
        grantByNames(["Piedad con los moribundos", "Piedad con los Moribundos", "Estabilizar", "Salvar a los moribundos"], "Subclase: Dominio de la Tumba", "Subclase", "Truco gratuito (30 pies, acción adicional)");
      }
      if (cn === "Brujo" && sn === "El Celestial") {
        grantByNames(["Luz"], "Subclase: El Celestial", "Subclase", "Truco gratuito");
        grantByNames(["Llama Sagrada", "Llama sagrada"], "Subclase: El Celestial", "Subclase", "Truco gratuito");
      }
      if (cn === "Bárbaro" && sn === "Senda del Guerrero Totémico" && lv >= 3) {
        grantByNames(["Sentido de la Bestia", "Sentido animal", "Sentidos de la bestia"], "Subclase: Guerrero Totémico", "Subclase", "Solo ritual");
        grantByNames(["Hablar con los Animales", "Hablar con animales"], "Subclase: Guerrero Totémico", "Subclase", "Solo ritual");
        if (lv >= 10) grantByNames(["Comunión con la Naturaleza", "Comunion con la naturaleza"], "Subclase: Guerrero Totémico", "Subclase", "Solo ritual");
      }
      if (cn === "Monje" && sn === "Camino de la Sombra" && lv >= 3) {
        grantByNames(["Ilusión Menor", "Ilusion menor"], "Subclase: Camino de la Sombra", "Subclase", "A voluntad");
        grantByNames(["Oscuridad"], "Subclase: Camino de la Sombra", "Subclase", "2 puntos de Ki");
        grantByNames(["Visión en la Oscuridad", "Vision en la oscuridad"], "Subclase: Camino de la Sombra", "Subclase", "2 puntos de Ki");
        grantByNames(["Pasar sin dejar rastro", "Pasar sin rastro"], "Subclase: Camino de la Sombra", "Subclase", "2 puntos de Ki");
        grantByNames(["Silencio"], "Subclase: Camino de la Sombra", "Subclase", "2 puntos de Ki");
      }
      if (cn === "Guerrero" && sn === "Caballero Soberano" && lv >= 10) {
        grantByNames(["Encontrar Corcel", "Encontrar montura", "Convocar montura"], "Subclase: Caballero Soberano", "Subclase", "1/descanso largo");
      }
    });

    // 2. Razas y Subrazas con magia innata fija según nivel total
    if (race) {
      const id = race.id;
      const sn = norm(subrace ? subrace.nombre : "");
      const rLbl = `Raza: ${fixName(race.nombre)}${subrace ? " (" + fixName(subrace.nombre) + ")" : ""}`;

      if ((id === 2 && sn.includes("duergar")) || id === 40) {
        if (totalLevel >= 3) grantByNames(["Agrandar/Reducir", "Agrandar / Reducir", "Agrandar o reducir"], rLbl, "Raza", "1/descanso largo");
        if (totalLevel >= 5) grantByNames(["Invisibilidad"], rLbl, "Raza", "1/descanso largo");
      }
      if (id === 3 && (sn.includes("drow") || sn.includes("oscuro"))) {
        grantByNames(["Luces Danzantes", "Luces danzantes"], rLbl, "Raza", "Truco (CAR)");
        if (totalLevel >= 3) grantByNames(["Fuego Feérico", "Fuego feerico", "Fuego de hadas"], rLbl, "Raza", "1/descanso largo (CAR)");
        if (totalLevel >= 5) grantByNames(["Oscuridad"], rLbl, "Raza", "1/descanso largo (CAR)");
      }
      if (id === 3 && sn.includes("palido")) {
        grantByNames(["Luz"], rLbl, "Raza", "Truco (SAB)");
        if (totalLevel >= 3) grantByNames(["Dormir", "Sueño"], rLbl, "Raza", "1/descanso largo (SAB)");
        if (totalLevel >= 5) grantByNames(["Invisibilidad"], rLbl, "Raza", "1/descanso largo (SAB, personal)");
      }
      if (id === 5 && sn.includes("lotusden")) {
        grantByNames(["Arte Druídico", "Arte druidico", "Druidismo"], rLbl, "Raza", "Truco (SAB)");
        if (totalLevel >= 3) grantByNames(["Enmarañar", "Enredar"], rLbl, "Raza", "1/descanso largo (SAB)");
        if (totalLevel >= 5) grantByNames(["Brote de Espinas", "Crecimiento de espinas", "Crecer espinas"], rLbl, "Raza", "1/descanso largo (SAB)");
      }
      if (id === 7 && sn.includes("bosque")) {
        grantByNames(["Ilusión Menor", "Ilusion menor"], rLbl, "Raza", "Truco (INT)");
      }
      if (id === 8 && sn.includes("variante") && char.halfElfHeritage === "drow") {
        grantByNames(["Luces Danzantes", "Luces danzantes"], "Raza: Semielfo (Magia Drow)", "Raza", "Truco (CAR)");
        if (totalLevel >= 3) grantByNames(["Fuego Feérico", "Fuego feerico", "Fuego de hadas"], "Raza: Semielfo (Magia Drow)", "Raza", "1/descanso largo (CAR)");
        if (totalLevel >= 5) grantByNames(["Oscuridad"], "Raza: Semielfo (Magia Drow)", "Raza", "1/descanso largo (CAR)");
      }
      if (id === 10) { // Tiefling (9 linajes + Variantes)
        if (sn.includes("salvaje")) {
          if (char.tieflingVariant === "lengua") {
            grantByNames(["Burla Dañina", "Burla cruel", "Burla viciosa"], "Raza: Tiefling (Lengua del Diablo)", "Raza", "Truco (CAR)");
            if (totalLevel >= 3) grantByNames(["Hechizar Persona", "Hechizar persona", "Encantar persona"], "Raza: Tiefling (Lengua del Diablo)", "Raza", "1/descanso largo (Niv. 2, CAR)");
            if (totalLevel >= 5) grantByNames(["Embelesar", "Cautivar"], "Raza: Tiefling (Lengua del Diablo)", "Raza", "1/descanso largo (CAR)");
          } else if (char.tieflingVariant === "fuego") {
            grantByNames(["Taumaturgia"], "Raza: Tiefling (Fuego Infernal)", "Raza", "Truco (CAR)");
            if (totalLevel >= 3) grantByNames(["Manos Ardientes", "Manos ardientes"], "Raza: Tiefling (Fuego Infernal)", "Raza", "1/descanso largo (Niv. 2, CAR)");
            if (totalLevel >= 5) grantByNames(["Oscuridad"], "Raza: Tiefling (Fuego Infernal)", "Raza", "1/descanso largo (CAR)");
          }
        } else if (sn.includes("baalzebul")) {
          grantByNames(["Taumaturgia"], rLbl, "Raza", "Truco (CAR)");
          if (totalLevel >= 3) grantByNames(["Rayo Nauseabundo", "Rayo de enfermedad"], rLbl, "Raza", "1/descanso largo (Niv. 2, CAR)");
          if (totalLevel >= 5) grantByNames(["Corona de la Locura", "Corona de locura"], rLbl, "Raza", "1/descanso largo (CAR)");
        } else if (sn.includes("dispater")) {
          grantByNames(["Taumaturgia"], rLbl, "Raza", "Truco (CAR)");
          if (totalLevel >= 3) grantByNames(["Disfrazarse", "Disfrazar el aspecto"], rLbl, "Raza", "1/descanso largo (CAR)");
          if (totalLevel >= 5) grantByNames(["Detectar Pensamientos", "Detectar pensamientos"], rLbl, "Raza", "1/descanso largo (CAR)");
        } else if (sn.includes("fierna")) {
          grantByNames(["Amistad", "Amigos"], rLbl, "Raza", "Truco (CAR)");
          if (totalLevel >= 3) grantByNames(["Hechizar Persona", "Hechizar persona", "Encantar persona"], rLbl, "Raza", "1/descanso largo (Niv. 2, CAR)");
          if (totalLevel >= 5) grantByNames(["Sugestión", "Sugestion"], rLbl, "Raza", "1/descanso largo (CAR)");
        } else if (sn.includes("glasya")) {
          grantByNames(["Ilusión Menor", "Ilusion menor"], rLbl, "Raza", "Truco (CAR)");
          if (totalLevel >= 3) grantByNames(["Disfrazarse", "Disfrazar el aspecto"], rLbl, "Raza", "1/descanso largo (CAR)");
          if (totalLevel >= 5) grantByNames(["Invisibilidad"], rLbl, "Raza", "1/descanso largo (CAR)");
        } else if (sn.includes("levistus")) {
          grantByNames(["Rayo de Escarcha", "Rayo de escarcha"], rLbl, "Raza", "Truco (CAR)");
          if (totalLevel >= 3) grantByNames(["Armadura de Agathys"], rLbl, "Raza", "1/descanso largo (Niv. 2, CAR)");
          if (totalLevel >= 5) grantByNames(["Oscuridad"], rLbl, "Raza", "1/descanso largo (CAR)");
        } else if (sn.includes("mammon")) {
          grantByNames(["Mano de Mago", "Mano de mago"], rLbl, "Raza", "Truco (CAR)");
          if (totalLevel >= 3) grantByNames(["Disco Flotante de Tenser", "Disco flotante de Tenser"], rLbl, "Raza", "1/descanso largo (CAR)");
          if (totalLevel >= 5) grantByNames(["Cerradura Arcana", "Cerradura arcana"], rLbl, "Raza", "1/descanso largo (CAR)");
        } else if (sn.includes("mephistopheles")) {
          grantByNames(["Mano de Mago", "Mano de mago"], rLbl, "Raza", "Truco (CAR)");
          if (totalLevel >= 3) grantByNames(["Manos Ardientes", "Manos ardientes"], rLbl, "Raza", "1/descanso largo (Niv. 2, CAR)");
          if (totalLevel >= 5) grantByNames(["Filo Flamígero", "Hoja flamigera", "Espada flamigera"], rLbl, "Raza", "1/descanso largo (CAR)");
        } else if (sn.includes("zariel")) {
          grantByNames(["Taumaturgia"], rLbl, "Raza", "Truco (CAR)");
          if (totalLevel >= 3) grantByNames(["Castigo Abrasador", "Golpe abrasador"], rLbl, "Raza", "1/descanso largo (Niv. 2, CAR)");
          if (totalLevel >= 5) grantByNames(["Castigo Marcador", "Golpe marcador"], rLbl, "Raza", "1/descanso largo (CAR)");
        } else { // Asmodeus (default)
          grantByNames(["Taumaturgia"], rLbl, "Raza", "Truco (CAR)");
          if (totalLevel >= 3) grantByNames(["Represión Infernal", "Represion infernal", "Reprimenda infernal"], rLbl, "Raza", "1/descanso largo (Niv. 2, CAR)");
          if (totalLevel >= 5) grantByNames(["Oscuridad"], rLbl, "Raza", "1/descanso largo (CAR)");
        }
      }
      if (id === 18 || id === 63) { // Yuan-ti
        grantByNames(["Rociada Venenosa", "Espray de veneno", "Rocio venenoso"], rLbl, "Raza", "Truco");
        grantByNames(["Amistad con los Animales", "Amistad animal", "Encantar animal"], rLbl, "Raza", "A voluntad (solo serpientes)");
        if (totalLevel >= 3) grantByNames(["Sugestión", "Sugestion"], rLbl, "Raza", "1/descanso largo");
      }
      if (id === 20 || id === 35) { // Aasimar
        grantByNames(["Luz"], rLbl, "Raza", "Truco (CAR)");
      }
      if (id === 23 || id === 43) { // Firbolg
        grantByNames(["Detectar Magia", "Detectar magia"], rLbl, "Raza", "1/descanso");
        grantByNames(["Disfrazarse", "Disfrazar el aspecto"], rLbl, "Raza", "1/descanso");
      }
      if (id === 24) { // Genasi (Legado)
        if (sn.includes("aire")) grantByNames(["Levitar"], rLbl, "Raza", "1/descanso largo (CON)");
        else if (sn.includes("tierra")) grantByNames(["Pasar sin dejar rastro", "Pasar sin rastro"], rLbl, "Raza", "1/descanso largo (CON)");
        else if (sn.includes("fuego")) {
          grantByNames(["Crear Llama", "Producir llama"], rLbl, "Raza", "Truco (CON)");
          if (totalLevel >= 3) grantByNames(["Manos Ardientes", "Manos ardientes"], rLbl, "Raza", "1/descanso largo (CON)");
        } else if (sn.includes("agua")) {
          grantByNames(["Transformar Agua", "Moldear agua", "Dar forma al agua"], rLbl, "Raza", "Truco (CON)");
          if (totalLevel >= 3) grantByNames(["Crear o Destruir Agua", "Crear o destruir agua"], rLbl, "Raza", "1/descanso largo (Niv. 2, CON)");
        }
      }
      if (id === 44) { // Genasi (MPMM)
        if (sn.includes("agua")) {
          grantByNames(["Salpicadura Ácida", "Salpicadura acida", "Salpicadura de acido"], rLbl, "Raza", "Truco");
          if (totalLevel >= 3) grantByNames(["Crear o Destruir Agua", "Crear o destruir agua"], rLbl, "Raza", "1/descanso largo");
          if (totalLevel >= 5) grantByNames(["Caminar Sobre las Aguas", "Caminar sobre el agua"], rLbl, "Raza", "1/descanso largo");
        } else if (sn.includes("aire")) {
          grantByNames(["Agarre Electrizante", "Toque electrico", "Agarre electrico"], rLbl, "Raza", "Truco");
          if (totalLevel >= 3) grantByNames(["Caída de Pluma", "Caida de pluma", "Caida suave"], rLbl, "Raza", "1/descanso largo");
          if (totalLevel >= 5) grantByNames(["Levitar"], rLbl, "Raza", "1/descanso largo");
        } else if (sn.includes("tierra")) {
          grantByNames(["Guardia de Cuchillas", "Protección contra armas", "Proteccion contra cuchillas"], rLbl, "Raza", "Truco (acción adic. Comp./DL)");
          if (totalLevel >= 5) grantByNames(["Pasar sin dejar rastro", "Pasar sin rastro"], rLbl, "Raza", "1/descanso largo");
        } else {
          grantByNames(["Crear Llama", "Producir llama"], rLbl, "Raza", "Truco");
          if (totalLevel >= 3) grantByNames(["Manos Ardientes", "Manos ardientes"], rLbl, "Raza", "1/descanso largo");
          if (totalLevel >= 5) grantByNames(["Filo Flamígero", "Hoja flamigera", "Espada flamigera"], rLbl, "Raza", "1/descanso largo");
        }
      }
      if ((id === 25 && sn.includes("githyanki")) || id === 45) {
        grantByNames(["Mano de Mago", "Mano de mago"], rLbl, "Raza", "Truco (invisible)");
        if (totalLevel >= 3) grantByNames(["Salto"], rLbl, "Raza", "1/descanso largo");
        if (totalLevel >= 5) grantByNames(["Paso Brumoso", "Paso brumoso"], rLbl, "Raza", "1/descanso largo");
      }
      if ((id === 25 && sn.includes("githzerai")) || id === 46) {
        grantByNames(["Mano de Mago", "Mano de mago"], rLbl, "Raza", "Truco (invisible)");
        if (totalLevel >= 3) grantByNames(["Escudo"], rLbl, "Raza", "1/descanso largo");
        if (totalLevel >= 5) grantByNames(["Detectar Pensamientos", "Detectar pensamientos"], rLbl, "Raza", "1/descanso largo");
      }
      if (id === 27 || id === 50) { // Hada / Fairy
        grantByNames(["Arte Druídico", "Arte druidico", "Druidismo"], rLbl, "Raza", "Truco");
        if (totalLevel >= 3) grantByNames(["Fuego Feérico", "Fuego feerico", "Fuego de hadas"], rLbl, "Raza", "1/descanso largo");
        if (totalLevel >= 5) grantByNames(["Agrandar/Reducir", "Agrandar / Reducir", "Agrandar o reducir"], rLbl, "Raza", "1/descanso largo");
      }
      if (id === 32 || id === 62) { // Tritón
        grantByNames(["Nube de Oscurecimiento", "Nube de niebla", "Niebla oscurecedora"], rLbl, "Raza", "1/descanso largo");
        if (totalLevel >= 3) grantByNames(["Ráfaga de Viento", "Rafaga de viento"], rLbl, "Raza", "1/descanso largo");
        if (totalLevel >= 5) grantByNames(["Muro de Agua", "Muro de agua", "Caminar Sobre las Aguas"], rLbl, "Raza", "1/descanso largo");
      }
      if (id === 34 && totalLevel >= 3) { // Aarakocra MPMM
        grantByNames(["Ráfaga de Viento", "Rafaga de viento"], rLbl, "Raza", "1/descanso largo");
      }
      if (id === 47) { // Gnomo de las Profundidades MPMM
        if (totalLevel >= 3) grantByNames(["Disfrazarse", "Disfrazar el aspecto"], rLbl, "Raza", "1/descanso largo");
        if (totalLevel >= 5) grantByNames(["Indetectable", "Indetectabilidad"], rLbl, "Raza", "1/descanso largo");
      }
      if (id === 72) { // Sangre Maldita / Hexblood
        grantByNames(["Disfrazarse", "Disfrazar el aspecto"], rLbl, "Raza", "1/descanso largo");
        grantByNames(["Maleficio", "Maldición", "Hex"], rLbl, "Raza", "1/descanso largo");
      }
    }

    // 3. Dotes con conjuros fijos
    (chosenFeats || []).forEach(cf => {
      const fn = norm(cf.feat.nombre);
      const fLbl = `Dote: ${fixName(cf.feat.nombre)}`;
      if (fn.includes("tocado por lo desconocido") || fn.includes("tocado por las hadas") || fn.includes("teletransportacion feerica")) {
        grantByNames(["Paso Brumoso", "Paso brumoso"], fLbl, "Dote", fn.includes("teletransportacion") ? "1/descanso corto o largo" : "1/descanso largo");
      }
      if (fn.includes("tocado por las sombras")) {
        grantByNames(["Invisibilidad"], fLbl, "Dote", "1/descanso largo");
      }
      if (fn.includes("telequinetico")) {
        grantByNames(["Mano de Mago", "Mano de mago"], fLbl, "Dote", "Truco (invisible)");
      }
      if (fn.includes("telepat")) {
        grantByNames(["Detectar Pensamientos", "Detectar pensamientos"], fLbl, "Dote", "1/descanso largo");
      }
      if (fn.includes("magia alta de drow")) {
        grantByNames(["Detectar Magia", "Detectar magia"], fLbl, "Dote", "A voluntad");
        grantByNames(["Levitar"], fLbl, "Dote", "1/descanso largo");
        grantByNames(["Disipar Magia", "Disipar magia"], fLbl, "Dote", "1/descanso largo");
      }
      if (fn.includes("magia de elfo del bosque")) {
        grantByNames(["Zancada Prodigiosa", "Paso largo", "Zancada larga"], fLbl, "Dote", "1/descanso largo");
        grantByNames(["Pasar sin dejar rastro", "Pasar sin rastro"], fLbl, "Dote", "1/descanso largo");
      }
      if (fn.includes("bendicion del dragon metalico")) {
        grantByNames(["Curar Heridas", "Curar heridas"], fLbl, "Dote", "1/descanso largo");
      }
      if (fn.includes("svirfneblin")) {
        grantByNames(["Indetectable", "Indetectabilidad"], fLbl, "Dote", "A voluntad (personal)");
        grantByNames(["Ceguera/Sordera", "Ceguera / Sordera", "Ceguera o sordera"], fLbl, "Dote", "1/descanso largo");
        grantByNames(["Contorno Borroso", "Desdibujar", "Imagen borrosa"], fLbl, "Dote", "1/descanso largo");
        grantByNames(["Disfrazarse", "Disfrazar el aspecto"], fLbl, "Dote", "1/descanso largo");
      }
    });

    // 4. Invocaciones Sobrenaturales que otorgan conjuros específicos
    const INV_SPELLS = [
      ["armadura_sombras", ["Armadura de Mago", "Armadura de mago"], "Armadura de las Sombras", "A voluntad (personal)"],
      ["vista_sobrenatural", ["Detectar Magia", "Detectar magia"], "Vista Sobrenatural", "A voluntad"],
      ["mascara_rostros", ["Disfrazarse", "Disfrazar el aspecto"], "Máscara de los Muchos Rostros", "A voluntad"],
      ["vigor_infernal", ["Falsa Vida", "Vida falsa"], "Vigor Infernal", "A voluntad (Niv. 1)"],
      ["visiones_brumosas", ["Imagen Silenciosa", "Imagen silenciosa"], "Visiones Brumosas", "A voluntad"],
      ["habla_bestias", ["Hablar con los Animales", "Hablar con animales"], "Habla de las Bestias", "A voluntad"],
      ["escribe_lejana", ["Recado", "Enviar mensaje", "Mensaje lejano"], "Escriba Lejano", "A voluntad (libro)"],
      ["paso_sombrio", ["Lanzar Maldición", "Imponer maldicion", "Otorgar maldicion"], "Signo de Mal Presagio", "1/descanso largo (espacio)"],
      ["mortaja_sombras", ["Polimorfar", "Polimorfia"], "Escultor de Carne", "1/descanso largo (espacio)"],
      ["paso_ascendente", ["Levitar"], "Paso Ascendente", "A voluntad (personal)"],
      ["susurros_tumba", ["Hablar con los Muertos", "Hablar con los muertos"], "Susurros de la Tumba", "A voluntad"],
      ["cadenas_carceri", ["Inmovilizar Monstruo", "Inmovilizar monstruo"], "Cadenas de Carceri", "A voluntad (cel./inf./elem.)"],
      ["velo_sombras", ["Invisibilidad"], "Velo de Sombras", "A voluntad (personal)"]
    ];
    if (activeInvocations && activeInvocations.size) {
      INV_SPELLS.forEach(([invId, names, invName, note]) => {
        if (activeInvocations.has(invId)) {
          grantByNames(names, `Invocación: ${invName}`, "Invocación", note);
        }
      });
    }

    const hiddenSet = new Set((char.hiddenAutoSpells || []).map(Number));
    const all = [...byId.values()].sort((a, b) => a.sp.nivel - b.sp.nivel || fixName(a.sp.nombre).localeCompare(fixName(b.sp.nombre)));
    const active = all.filter(x => !hiddenSet.has(x.sp.id));
    const hidden = all.filter(x => hiddenSet.has(x.sp.id));
    return { all, active, hidden };
  }

  // =========================================================================
  // MOTOR DE REGLAS COMPLETO
  // =========================================================================
  function computeCharacter() {
    const race = getRace();
    const subrace = getSubrace(race);
    const bg = getBackground();

    // 1. Clases y Nivel Total
    const classEntries = char.clases.map((entry, idx) => {
      const cl = getClassById(entry.classId);
      const sub = (cl && entry.nivel >= cl.nivel_subclase) ? getSubclass(cl, entry.subclaseId) : null;
      return { idx, entry, cl, sub, nivel: Number(entry.nivel) || 1 };
    }).filter(x => x.cl);

    const totalLevel = classEntries.reduce((acc, x) => acc + x.nivel, 0) || 1;
    const profBonus = 2 + Math.floor((totalLevel - 1) / 4);
    const firstClass = classEntries[0];

    // 2. Validación de Arreglo Estándar [15, 14, 13, 12, 10, 8]
    const stdValidation = (function() {
      const vals = STATS.map(s => Number(char.baseStats[s.key]));
      const counts = {};
      vals.forEach(v => { counts[v] = (counts[v] || 0) + 1; });
      const missing = STANDARD_ARRAY.filter(n => !counts[n]);
      const duplicates = Object.keys(counts).map(Number).filter(n => STANDARD_ARRAY.includes(n) && counts[n] > 1);
      const invalid = vals.filter(v => !STANDARD_ARRAY.includes(v));
      const ok = missing.length === 0 && duplicates.length === 0 && invalid.length === 0;
      return { ok, counts, missing, duplicates, invalid };
    })();

    // 3. Bonos Raciales de Característica
    const racialBonuses = { FUE: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 };
    let needsFlex = false;
    let flexSpec = null;
    const replaceBaseRaceIds = [4, 6, 8];
    const isTieflingSalvaje = race && race.id === 10 && subrace && subrace.nombre.includes("Salvaje");

    if (char.usarTashaFlex) {
      needsFlex = true;
      flexSpec = "+2/+1 o +1/+1/+1";
    } else if (race) {
      const baseB = race.bonos_caracteristicas || {};
      const subB = (subrace && subrace.bonos) ? subrace.bonos : {};
      const useOnlySub = subrace && (replaceBaseRaceIds.includes(race.id) || isTieflingSalvaje);
      const sources = useOnlySub ? [subB] : [baseB, subB];
      sources.forEach(src => {
        Object.keys(src).forEach(k => {
          if (k === "flexible") { needsFlex = true; flexSpec = src[k]; }
          else if (racialBonuses[k] !== undefined) racialBonuses[k] += src[k];
        });
      });
    }

    if (needsFlex) {
      const picks = char.flexPicks || ["FUE", "CON", "DES"];
      const p0 = picks[0] || "FUE", p1 = picks[1] || "CON", p2 = picks[2] || "DES";
      if (flexSpec === "+2") racialBonuses[p0] += 2;
      else if (flexSpec === "+1") racialBonuses[p0] += 1;
      else if (flexSpec === "+1/+1") { racialBonuses[p0] += 1; if (p1 !== p0) racialBonuses[p1] += 1; }
      else if (flexSpec === "+2/+1") { racialBonuses[p0] += 2; if (p1 !== p0) racialBonuses[p1] += 1; }
      else {
        if (char.flexMode === "1-1-1") [...new Set([p0, p1, p2])].forEach(st => { racialBonuses[st] += 1; });
        else { racialBonuses[p0] += 2; if (p1 !== p0) racialBonuses[p1] += 1; }
      }
    }

    // 4. Ranuras de ASI y Dotes
    const asiSlots = [];
    const hasRacialFeat = (race && race.id === 1) || (race && race.id === 4 && subrace && subrace.nombre === "Humano Variante");
    if (hasRacialFeat) {
      asiSlots.push({ label: "Dote Inicial Racial (" + (subrace ? subrace.nombre : race.nombre) + ")", featOnly: true });
    }
    const novState = getNoviceState(classEntries);
    classEntries.forEach(ce => {
      const combined = [];
      (ce.cl.niveles_asi || []).forEach(lvl => {
        if (ce.nivel >= lvl) combined.push({ lvl, label: `${ce.cl.nombre} Nivel ${lvl}`, featOnly: false, asiOnly: false });
      });
      (ce.cl.niveles_bono_atributo_fijo || []).forEach(lvl => {
        if (ce.nivel >= lvl) combined.push({ lvl, label: `${ce.cl.nombre} Nivel ${lvl} — Bonificación de Atributo (solo +2)`, featOnly: false, asiOnly: true });
      });
      combined.sort((a, b) => a.lvl - b.lvl).forEach(s => asiSlots.push(s));
    });
    for (let i = 0; i < (Number(char.extraFeatCount) || 0); i++) {
      asiSlots.push({ label: `Dote Adicional (DM #${i + 1})`, featOnly: true });
    }
    while (char.asiChoices.length < asiSlots.length) {
      const idx = char.asiChoices.length;
      char.asiChoices.push({
        tipo: asiSlots[idx].featOnly ? "dote" : "asi",
        asiMode: "2", stat1: "FUE", stat2: "CON", doteId: null, doteStat: null
      });
    }

    const asiBonuses = { FUE: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 };
    const chosenFeats = [];
    asiSlots.forEach((slot, i) => {
      const ch = char.asiChoices[i];
      if (!ch) return;
      if (slot.featOnly) ch.tipo = "dote";
      if (slot.asiOnly) ch.tipo = "asi";
      if (ch.tipo === "asi") {
        if (ch.asiMode === "2") asiBonuses[ch.stat1] += 2;
        else { asiBonuses[ch.stat1] += 1; asiBonuses[ch.stat2] += 1; }
      } else if (ch.tipo === "dote" && ch.doteId) {
        const ft = getFeatById(ch.doteId);
        if (ft) {
          chosenFeats.push({ feat: ft, slotLabel: slot.label, statPicked: ch.doteStat });
          if (ft.bono_caracteristica && ft.bono_caracteristica.opciones && ft.bono_caracteristica.opciones.length) {
            const target = (ch.doteStat && ft.bono_caracteristica.opciones.includes(ch.doteStat))
              ? ch.doteStat : ft.bono_caracteristica.opciones[0];
            ch.doteStat = target;
            asiBonuses[target] += ft.bono_caracteristica.cantidad || 1;
          }
        }
      }
    });
    const featNames = new Set(chosenFeats.map(x => x.feat.nombre));
    const featNamesNorm = chosenFeats.map(x => norm(x.feat.nombre));
    function hasFeat(...matchers) {
      return featNamesNorm.some(fn => matchers.some(m => (m instanceof RegExp ? m.test(fn) : fn === m)));
    }
    const hasFightingInitiate = hasFeat(/iniciado en (?:la |el )?(?:lucha|combate|pelea)/);
    const hasEldritchAdept = hasFeat(/adepto (?:de lo )?(?:sobrenatural|eldritch)/);
    const hasMedArmorMaster = hasFeat(/(?:experto|maestro) (?:en|de) armaduras? medias?/);

    const isBarb20 = classEntries.some(ce => ce.cl.nombre === "Bárbaro" && ce.nivel >= 20);
    if (isBarb20) { asiBonuses.FUE += 4; asiBonuses.CON += 4; }
    const isLuchador20 = classEntries.some(ce => ce.cl.nombre === "El Luchador" && ce.nivel >= 20);
    if (isLuchador20) { asiBonuses.CON += 2; }

    // 5. Totales y Modificadores
    const totals = {}, mods = {}, totalBonuses = {};
    STATS.forEach(s => {
      const base = Number(char.baseStats[s.key]) || 10;
      const b = racialBonuses[s.key] + asiBonuses[s.key];
      const cap = (isBarb20 && (s.key === "FUE" || s.key === "CON")) ? 24
        : (isLuchador20 && ["FUE", "DES", "CON", "CAR"].includes(s.key)) ? 22 : 20;
      totalBonuses[s.key] = b;
      totals[s.key] = Math.min(cap, base + b);
      mods[s.key] = mod(totals[s.key]);
    });

    // 6. Reglas raciales + Validación de Multiclase
    const rRules = getRacialRules(race, subrace, totalLevel);
    const mcWarnings = [];
    if (classEntries.length > 1) {
      classEntries.forEach(ce => {
        (MC_REQS[ce.cl.nombre] || []).forEach(req => {
          if (req.any) {
            if (!req.any.some(st => totals[st] >= req.min)) mcWarnings.push(`${ce.cl.nombre} requiere ${req.any.join(" o ")} ${req.min}+`);
          } else if (totals[req.stat] < req.min) {
            mcWarnings.push(`${ce.cl.nombre} requiere ${req.stat} ${req.min}+ (tienes ${totals[req.stat]})`);
          }
        });
      });
    }

    // 6b. ESTILOS DE COMBATE Y OPCIONES DE CLASE (METAMAGIA, MANIOBRAS, INVOCACIONES, INFUSIONES)
    let fightingStyleLimit = 0;
    const fightingStyleAllowed = new Set();
    function allowStylesFor(clName) {
      FIGHTING_STYLES.forEach(fs => { if (fs.classes.includes(clName)) fightingStyleAllowed.add(fs.id); });
    }
    classEntries.forEach(ce => {
      const cn = ce.cl.nombre, lv = ce.nivel, sn = ce.sub ? ce.sub.nombre : "";
      if (cn === "Guerrero") { fightingStyleLimit += (sn === "Campeón" && lv >= 10) ? 2 : 1; allowStylesFor("Guerrero"); }
      if (cn === "Paladín" && lv >= 2) { fightingStyleLimit += 1; allowStylesFor("Paladín"); }
      if (cn === "Explorador" && lv >= 2) { fightingStyleLimit += 1; allowStylesFor("Explorador"); }
      if (cn === "Bardo" && sn === "Colegio de Espadas" && lv >= 3) { fightingStyleLimit += 1; fightingStyleAllowed.add("duelo"); fightingStyleAllowed.add("dos_armas"); }
      if (cn === "Samurái (Homebrew)") { fightingStyleLimit += 1; allowStylesFor("Samurái (Homebrew)"); }
      if (cn === "Defensor") { fightingStyleLimit += 1; allowStylesFor("Defensor"); }
      if (cn === "Hoja Espiritual" && lv >= 2) { fightingStyleLimit += 1; allowStylesFor("Hoja Espiritual"); }
      if (cn === "Vexilario" && lv >= 2) { fightingStyleLimit += 1; allowStylesFor("Vexilario"); }
    });
    if (novState && novState.isSuper && novState.catBD.includes("B:Estilo de Combate (Fighting Style)")) {
      fightingStyleLimit += 1; allowStylesFor("Guerrero");
    }
    if (hasFightingInitiate) {
      fightingStyleLimit += 1; FIGHTING_STYLES.forEach(fs => fightingStyleAllowed.add(fs.id));
    }
    char.fightingStyles = [...new Set((char.fightingStyles || []).filter(id => fightingStyleAllowed.has(id)))].slice(0, fightingStyleLimit);
    const activeStyles = new Set(char.fightingStyles);

    // Metamagia (Hechicero + dote Adepto Metamágico)
    const sorcEntry = classEntries.find(ce => ce.cl.nombre === "Hechicero");
    const sorcLvl = sorcEntry ? sorcEntry.nivel : 0;
    let metamagicLimit = sorcLvl >= 17 ? 4 : sorcLvl >= 10 ? 3 : sorcLvl >= 3 ? 2 : 0;
    if (hasFeat("adepto metamagico")) metamagicLimit += 2;
    if (novState && novState.isSuper && novState.catBD.includes("D:Metamagia (Metamagic)")) metamagicLimit += 2;
    char.metamagic = [...new Set((char.metamagic || []).filter(id => METAMAGIC_OPTIONS.some(m => m.id === id)))].slice(0, metamagicLimit);

    // Maniobras (Maestro de Batalla + Adepto Marcial + Técnica Superior)
    const bmEntry = classEntries.find(ce => ce.cl.nombre === "Guerrero" && ce.sub && ce.sub.nombre === "Maestro de Batalla");
    const bmLvl = bmEntry ? bmEntry.nivel : 0;
    let maneuverLimit = bmLvl >= 15 ? 9 : bmLvl >= 10 ? 7 : bmLvl >= 7 ? 5 : bmLvl >= 3 ? 3 : 0;
    if (hasFeat("adepto marcial")) maneuverLimit += 2;
    if (activeStyles.has("tecnica_superior")) maneuverLimit += 1;
    char.maneuvers = [...new Set((char.maneuvers || []).filter(id => MANEUVER_OPTIONS.some(m => m.id === id)))].slice(0, maneuverLimit);

    // Invocaciones Sobrenaturales (Brujo + Adepto Sobrenatural + Super Novice)
    const warEntry = classEntries.find(ce => ce.cl.nombre === "Brujo");
    const warLvl = warEntry ? warEntry.nivel : 0;
    const hasPactBoon = warLvl >= 3 || !!(novState && novState.isSuper && novState.catBD.includes("D:Beneficio del Pacto (Pact Boon)"));
    if (!hasPactBoon) char.pactBoon = "";
    let invocationLimit = warLvl >= 18 ? 8 : warLvl >= 15 ? 7 : warLvl >= 12 ? 6 : warLvl >= 9 ? 5 : warLvl >= 7 ? 4 : warLvl >= 5 ? 3 : warLvl >= 2 ? 2 : 0;
    if (hasEldritchAdept) invocationLimit += 1;
    if (novState && novState.isSuper && novState.catBD.includes("D:Invocaciones Sobrenaturales (Eldritch Invocations)")) invocationLimit += 2;
    const invEffLvl = warLvl > 0 ? warLvl : (novState && novState.isSuper ? profBonus : (hasEldritchAdept ? 2 : 0));
    function isInvocationAllowed(inv) {
      if (inv.lvl > invEffLvl) return false;
      if (inv.pact && char.pactBoon !== inv.pact) return false;
      return true;
    }
    char.invocations = [...new Set((char.invocations || []).filter(id => {
      const inv = INVOCATION_OPTIONS.find(x => x.id === id);
      return inv && isInvocationAllowed(inv);
    }))].slice(0, invocationLimit);
    const activeInvocations = new Set(char.invocations);

    // Infusiones (Artificiero)
    const artEntry = classEntries.find(ce => ce.cl.nombre === "Artificiero");
    const artLvl = artEntry ? artEntry.nivel : 0;
    const infusionLimit = artLvl >= 18 ? 12 : artLvl >= 14 ? 10 : artLvl >= 10 ? 8 : artLvl >= 6 ? 6 : artLvl >= 2 ? 4 : 0;
    const infusionActiveCap = artLvl >= 18 ? 6 : artLvl >= 14 ? 5 : artLvl >= 10 ? 4 : artLvl >= 6 ? 3 : artLvl >= 2 ? 2 : 0;
    char.infusions = [...new Set((char.infusions || []).filter(id => {
      const inf = INFUSION_OPTIONS.find(x => x.id === id);
      return inf && inf.lvl <= artLvl;
    }))].slice(0, infusionLimit);

    const classOpts = {
      fightingStyleLimit, fightingStyleAllowed, activeStyles,
      metamagicLimit, maneuverLimit,
      hasPactBoon, invocationLimit, invEffLvl, isInvocationAllowed,
      infusionLimit, infusionActiveCap, artLvl
    };

    // 7. HABILIDADES: Fijas + Pools Seleccionables (Raza + Trasfondo + Clase + Multiclase + Subclase + Dotes)
    const fixedSkillSources = {}; // skillName -> [sourceLabel]
    function addFixedSkill(sk, src) {
      if (!ALL_SKILL_NAMES.includes(sk)) return;
      if (!fixedSkillSources[sk]) fixedSkillSources[sk] = [];
      if (!fixedSkillSources[sk].includes(src)) fixedSkillSources[sk].push(src);
    }

    const skillPools = [];
    // a) Raza
    rRules.fixedSkills.forEach(sk => addFixedSkill(sk, "Raza"));
    rRules.skillPools.forEach(p => skillPools.push(p));

    // b) Trasfondo
    if (bg) {
      (bg.habilidades_fijas || []).forEach(sk => addFixedSkill(sk, "Trasfondo"));
      if (bg.habilidades_elegibles) {
        skillPools.push({
          source: "Trasfondo",
          label: `Trasfondo (${bg.nombre})`,
          count: bg.habilidades_elegibles.cantidad,
          options: bg.habilidades_elegibles.opciones
        });
      }
    }

    // c) Clase inicial
    if (firstClass && firstClass.cl.habilidades_eleccion) {
      const he = firstClass.cl.habilidades_eleccion;
      skillPools.push({
        source: "Clase",
        label: `Clase (${firstClass.cl.nombre})`,
        count: he.cantidad,
        options: he.opciones.includes("Cualquiera") ? ALL_SKILL_NAMES : he.opciones
      });
    }

    // d) Multiclases (Bardo +1 cualquiera, Explorador +1 de su lista, Pícaro +1 de su lista)
    classEntries.slice(1).forEach(ce => {
      if (ce.cl.nombre === "Bardo") {
        skillPools.push({ source: "Multiclase", label: "Multiclase Bardo", count: 1, options: ALL_SKILL_NAMES });
      } else if (ce.cl.nombre === "Explorador" || ce.cl.nombre === "Pícaro") {
        const opts = ce.cl.habilidades_eleccion.opciones;
        skillPools.push({ source: "Multiclase", label: `Multiclase ${ce.cl.nombre}`, count: 1, options: opts });
      }
    });

    // e) Subclases que otorgan habilidades
    const fixedExpertiseSet = new Set();
    const expertisePools = []; // { source, label, count, options (or null = any proficient) }

    classEntries.forEach(ce => {
      const cn = ce.cl.nombre;
      const lvl = ce.nivel;
      const sn = ce.sub ? ce.sub.nombre : "";

      // Pericia por clase base
      if (cn === "Pícaro") {
        const cnt = lvl >= 6 ? 4 : 2;
        expertisePools.push({ source: "Clase", label: `Pícaro (N1${lvl>=6?" y N6":""})`, count: cnt, options: [...ALL_SKILL_NAMES, TOOL_THIEF] });
      }
      if (cn === "Bardo" && lvl >= 3) {
        const cnt = lvl >= 10 ? 4 : 2;
        expertisePools.push({ source: "Clase", label: `Bardo (N3${lvl>=10?" y N10":""})`, count: cnt, options: ALL_SKILL_NAMES });
      }
      if (cn === "Explorador" && char.usarAstutoTasha) {
        expertisePools.push({ source: "Clase", label: "Explorador (Astuto — Tasha)", count: 1, options: ALL_SKILL_NAMES });
      }

      // Habilidades / Pericias de subclase
      if (cn === "Bardo" && sn === "Colegio del Conocimiento" && lvl >= 3) {
        skillPools.push({ source: "Subclase", label: "Colegio del Conocimiento", count: 3, options: ALL_SKILL_NAMES });
      }
      if (cn === "Clérigo" && sn === "Dominio del Conocimiento") {
        const opts = ["Conocimiento Arcano", "Historia", "Naturaleza", "Religión"];
        skillPools.push({ source: "Subclase", label: "Dominio del Conocimiento", count: 2, options: opts });
        expertisePools.push({ source: "Subclase", label: "Dominio del Conocimiento", count: 2, options: opts });
      }
      if (cn === "Clérigo" && sn === "Dominio de la Naturaleza") {
        skillPools.push({ source: "Subclase", label: "Dominio de la Naturaleza", count: 1, options: ["Trato con Animales", "Naturaleza", "Supervivencia"] });
      }
      if (cn === "Clérigo" && sn === "Dominio del Saber Arcano") addFixedSkill("Conocimiento Arcano", "Subclase");
      if (cn === "Clérigo" && sn === "Dominio de la Paz") {
        skillPools.push({ source: "Subclase", label: "Dominio de la Paz", count: 1, options: ["Perspicacia", "Interpretación", "Persuasión"] });
      }
      if (cn === "Explorador" && sn === "Errante Feérico" && lvl >= 3) {
        skillPools.push({ source: "Subclase", label: "Errante Feérico", count: 1, options: ["Engaño", "Interpretación", "Persuasión"] });
      }
      if (cn === "Guerrero" && sn === "Jinete" && lvl >= 3) {
        skillPools.push({ source: "Subclase", label: "Jinete", count: 1, options: ["Trato con Animales", "Historia", "Perspicacia", "Interpretación", "Persuasión"] });
      }
      if (cn === "Guerrero" && sn === "Samurái" && lvl >= 3) {
        skillPools.push({ source: "Subclase", label: "Samurái", count: 1, options: ["Historia", "Perspicacia", "Interpretación", "Persuasión"] });
      }
      if (cn === "Guerrero" && sn === "Caballero del Dragon Purpura" && lvl >= 3) {
        addFixedSkill("Persuasión", "Subclase");
      }
      if (cn === "Monje" && sn === "Camino de la Misericordia" && lvl >= 3) {
        addFixedSkill("Perspicacia", "Subclase");
        addFixedSkill("Medicina", "Subclase");
      }
      if (cn === "Pícaro" && sn === "Rastreador" && lvl >= 3) {
        addFixedSkill("Naturaleza", "Subclase");
        addFixedSkill("Supervivencia", "Subclase");
        fixedExpertiseSet.add("Naturaleza");
        fixedExpertiseSet.add("Supervivencia");
      }
      // Homebrew subclasses
      if (cn === "Samurái (Homebrew)" && sn === "Shinobi" && lvl >= 3) {
        addFixedSkill("Sigilo", "Subclase");
        fixedExpertiseSet.add("Sigilo");
      }
      if (cn === "El Luchador" && sn === "Estilo Técnico" && lvl >= 3) {
        expertisePools.push({ source: "Subclase", label: "Estilo Técnico", count: 1, options: ["Atletismo", "Acrobacias"] });
      }
      if (cn === "El Luchador" && sn === "Estilo Exótico (Comedia y Espectáculo)" && lvl >= 3) {
        skillPools.push({ source: "Subclase", label: "Estilo Exótico", count: 1, options: ["Interpretación", "Engaño"] });
        expertisePools.push({ source: "Subclase", label: "Estilo Exótico (si ya eras competente)", count: 1, options: ["Interpretación", "Engaño"] });
      }
      if (cn === "Hoja Espiritual" && sn === "Vínculo de los Katars (Colmillos de Sombra)" && lvl >= 7) {
        const hadSigilo = !!fixedSkillSources["Sigilo"] || (char.pickedSkills || []).includes("Sigilo");
        addFixedSkill("Sigilo", "Subclase");
        if (hadSigilo) fixedExpertiseSet.add("Sigilo");
      }
      // RO subclasses
      if (cn === "Bardo" && sn === "Colegio del Arlequín" && lvl >= 3) {
        skillPools.push({ source: "Subclase", label: "Colegio del Arlequín", count: 1, options: ["Acrobacias", "Engaño"] });
      }
      if (cn === "Mago" && sn === "Escuela del Profesor" && lvl >= 2) {
        const hadArcano = !!fixedSkillSources["Conocimiento Arcano"] || (char.pickedSkills || []).includes("Conocimiento Arcano");
        addFixedSkill("Conocimiento Arcano", "Subclase");
        if (hadArcano) fixedExpertiseSet.add("Conocimiento Arcano");
      }
      if (cn === "Pícaro" && sn === "Acechador" && lvl >= 3) {
        addFixedSkill("Juego de Manos", "Subclase");
      }
    });

    // e2) Super Novice: habilidades y pericias desde Catálogos A y B
    if (novState && novState.isSuper) {
      let ofIdx = 0;
      novState.catA.forEach(pkg => {
        if (pkg === "Oficios y Habilidades") {
          const mode = novState.oficiosMode[ofIdx++] || "2hab";
          const skCnt = mode === "2hab" ? 2 : mode === "1hab1herr" ? 1 : 0;
          if (skCnt > 0) skillPools.push({ source: "Super Novice", label: `Oficios y Habilidades #${ofIdx}`, count: skCnt, options: ALL_SKILL_NAMES });
        } else if (pkg === "Códigos Secretos") {
          skillPools.push({ source: "Super Novice", label: "Códigos Secretos (INT/SAB)", count: 1, options: SN_INT_SAB_SKILLS });
        }
      });
      if (novState.catBD.includes("B:Pericia (Expertise)")) {
        expertisePools.push({ source: "Super Novice", label: "Cat. B — Pericia", count: 2, options: [...ALL_SKILL_NAMES, TOOL_THIEF] });
      }
      if (novState.catBD.includes("B:Explorador Natural (Natural / Deft Explorer)") && novState.explorerVariant === "tasha") {
        expertisePools.push({ source: "Super Novice", label: "Cat. B — Astuto (Tasha)", count: 1, options: ALL_SKILL_NAMES });
      }
    }

    // f) Dotes e Invocaciones que otorgan habilidades / pericia
    if (activeInvocations.has("influencia_seductora")) {
      addFixedSkill("Engaño", "Invocación");
      addFixedSkill("Persuasión", "Invocación");
    }
    if (hasFeat("habilidoso")) skillPools.push({ source: "Dote", label: "Habilidoso", count: 3, options: ALL_SKILL_NAMES });
    if (hasFeat("experto en varias habilidades", "experto en habilidades")) {
      skillPools.push({ source: "Dote", label: "Experto en Habilidades", count: 1, options: ALL_SKILL_NAMES });
      expertisePools.push({ source: "Dote", label: "Experto en Habilidades", count: 1, options: ALL_SKILL_NAMES });
    }
    if (hasFeat("prodigio")) {
      skillPools.push({ source: "Dote", label: "Prodigio", count: 1, options: ALL_SKILL_NAMES });
      expertisePools.push({ source: "Dote", label: "Prodigio", count: 1, options: ALL_SKILL_NAMES });
    }

    // Regla oficial: si una habilidad fija se repite (ej. Raza + Trasfondo), otorga 1 habilidad libre compensatoria
    let duplicateFixedCount = 0;
    Object.values(fixedSkillSources).forEach(srcs => {
      if (srcs.length > 1) duplicateFixedCount += (srcs.length - 1);
    });
    if (duplicateFixedCount > 0) {
      skillPools.push({ source: "Compensación", label: "Habilidad repetida (libre)", count: duplicateFixedCount, options: ALL_SKILL_NAMES });
    }

    // Depurar char.pickedSkills para garantizar que solo contenga elecciones válidas dentro de los pools actuales
    const validPickedSkills = [];
    (char.pickedSkills || []).forEach(sk => {
      if (fixedSkillSources[sk]) return; // ya es fija
      if (validPickedSkills.includes(sk)) return;
      if (canAssignSkillsToPools([...validPickedSkills, sk], skillPools)) {
        validPickedSkills.push(sk);
      }
    });
    char.pickedSkills = validPickedSkills;

    const totalSkillPickLimit = skillPools.reduce((a, p) => a + p.count, 0);
    const totalSkillPicked = validPickedSkills.length;
    const skillLimitReached = totalSkillPicked >= totalSkillPickLimit;

    // Determinar para cada habilidad qué pools la permiten (para iluminar + mostrar etiquetas) y si puede marcarse ahora
    const proficientSkills = new Set([...Object.keys(fixedSkillSources), ...validPickedSkills]);

    const snHasTools = !!(novState && novState.isSuper && novState.catA.some((p, idx) => p === "Oficios y Habilidades" && (novState.oficiosMode[novState.catA.slice(0, idx).filter(x => x === "Oficios y Habilidades").length] || "2hab") !== "2hab"));
    const hasThievesTools = classEntries.some(ce => ["Pícaro", "Artificiero"].includes(ce.cl.nombre) || (ce.cl.nombre === "Samurái (Homebrew)" && ce.sub && ce.sub.nombre === "Shinobi" && ce.nivel >= 3)) || snHasTools || norm(char.competenciasExtra || "").includes("ladron");
    // Depurar char.pickedExpertise
    const validPickedExp = [];
    (char.pickedExpertise || []).forEach(sk => {
      if (fixedExpertiseSet.has(sk)) return;
      if (!proficientSkills.has(sk) && !(sk === TOOL_THIEF && hasThievesTools)) return;
      if (validPickedExp.includes(sk)) return;
      if (canAssignSkillsToPools([...validPickedExp, sk], expertisePools)) {
        validPickedExp.push(sk);
      }
    });
    char.pickedExpertise = validPickedExp;

    const totalExpLimit = expertisePools.reduce((a, p) => a + p.count, 0);
    const totalExpPicked = validPickedExp.length;
    const expLimitReached = totalExpPicked >= totalExpLimit;
    const toolAvail = hasThievesTools && expertisePools.some(p => p.options.includes(TOOL_THIEF)), toolPicked = validPickedExp.includes(TOOL_THIEF);
    const toolExp = { available: toolAvail, picked: toolPicked, canSelectNow: toolAvail && !toolPicked && !expLimitReached && canAssignSkillsToPools([...validPickedExp, TOOL_THIEF], expertisePools),
      bonus: mods.DES + profBonus * (toolPicked ? 2 : 1), artificer: classEntries.some(ce => ce.cl.nombre === "Artificiero" && ce.nivel >= 6) };

    const isJackOfAllTrades = classEntries.some(ce => ce.cl.nombre === "Bardo" && ce.nivel >= 2) || !!(novState && novState.isSuper && novState.catBD.includes("B:Aprendiz de Todo (Jack of All Trades)"));
    const skillMap = {};
    SKILLS.forEach(sk => {
      const fixedSrcs = fixedSkillSources[sk.name] || [];
      const isFixed = fixedSrcs.length > 0;
      const isPicked = validPickedSkills.includes(sk.name);
      const prof = isFixed || isPicked;
      const matchingPools = skillPools.filter(p => p.options.includes(sk.name));
      const allowedByPools = matchingPools.length > 0;
      const canSelectNow = !prof && !skillLimitReached && canAssignSkillsToPools([...validPickedSkills, sk.name], skillPools);

      const expFixed = fixedExpertiseSet.has(sk.name);
      const expPicked = validPickedExp.includes(sk.name);
      const exp = expFixed || expPicked;
      const canSelectExpNow = prof && !exp && !expLimitReached && canAssignSkillsToPools([...validPickedExp, sk.name], expertisePools);

      let bonus = mods[sk.stat];
      if (exp) bonus += profBonus * 2;
      else if (prof) bonus += profBonus;
      else if (isJackOfAllTrades) bonus += Math.floor(profBonus / 2);

      skillMap[sk.name] = {
        stat: sk.stat, isFixed, fixedSrcs, isPicked, prof,
        matchingSources: [...new Set(matchingPools.map(p => p.source))],
        allowedByPools, canSelectNow,
        expFixed, expPicked, exp, canSelectExpNow,
        joat: !prof && isJackOfAllTrades,
        val: bonus
      };
    });
    const passivePerception = 10 + skillMap["Percepción"].val + (featNames.has("Observador") ? 5 : 0);
    const passiveInvestigation = 10 + skillMap["Investigación"].val + (featNames.has("Observador") ? 5 : 0);

    // 8. PERMISOS DE EQUIPO (Armaduras, Armas, Kits, Herramientas, Focos)
    const perms = {
      armors: new Set(rRules.armors), // Ligera, Media, Pesada, Escudo
      weaponsSimple: false,
      weaponsMartial: false,
      weaponsSpecific: new Set(rRules.weapons),
      kits: new Set(),
      tools: {
        artesano: rRules.tools.artesano,
        artesanoSpecific: new Set(rRules.tools.artesanoSpecific),
        instrumento: rRules.tools.instrumento,
        juego: rRules.tools.juego,
        ladron: rRules.tools.ladron,
        navegacion: rRules.tools.navegacion,
        disfraz: rRules.tools.disfraz,
        envenenador: rRules.tools.envenenador,
        falsificacion: rRules.tools.falsificacion,
        herboristeria: rRules.tools.herboristeria
      },
      focusArcane: false,
      focusDruid: false,
      focusHoly: false,
      spellbook: false,
      barbUnarmored: classEntries.some(ce => ce.cl.nombre === "Bárbaro"),
      monkUnarmored: classEntries.some(ce => ce.cl.nombre === "Monje"),
      draconicUnarmored: classEntries.some(ce => ce.cl.nombre === "Hechicero" && ce.sub && ce.sub.nombre === "Sangre Dracónica"),
      luchadorUnarmored: classEntries.some(ce => ce.cl.nombre === "El Luchador"),
      asuraUnarmored: classEntries.some(ce => ce.cl.nombre === "Monje" && ce.sub && ce.sub.nombre === "Camino del Asura" && ce.nivel >= 3),
      libroProfesor: classEntries.some(ce => ce.cl.nombre === "Mago" && ce.sub && ce.sub.nombre === "Escuela del Profesor" && ce.nivel >= 2),
      naturalArmor: rRules.naturalArmor || featNames.has("Piel de Dragón"),
      druidNoMetal: classEntries.some(ce => ce.cl.nombre === "Druida"),
      defensorOnlyShield: classEntries.length === 1 && firstClass && firstClass.cl.nombre === "Defensor"
    };
    if (rRules.weapons.has("marciales")) perms.weaponsMartial = true;

    // Clase inicial: competencias completas
    if (firstClass) {
      const cn = firstClass.cl.nombre;
      const aStr = norm(firstClass.cl.competencias.armaduras);
      if (aStr.includes("todas") || aStr.includes("ligera")) perms.armors.add("Ligera");
      if (aStr.includes("todas") || aStr.includes("media")) perms.armors.add("Media");
      if (aStr.includes("todas") || aStr.includes("pesada")) perms.armors.add("Pesada");
      if (aStr.includes("escudo") && !aStr.includes("sin escudo")) perms.armors.add("Escudo");

      const wStr = norm(firstClass.cl.competencias.armas);
      if (wStr.includes("simples")) perms.weaponsSimple = true;
      if (wStr.includes("marciales")) perms.weaponsMartial = true;
      ((DATA.equipo && DATA.equipo.armas) || []).forEach(w => {
        const wn = norm(w.nombre);
        if (wStr.includes(wn) || (wn === "bastón" && wStr.includes("bastones")) || (wn === "ballesta ligera" && wStr.includes("ballestas ligeras")) || (wn === "espada corta" && wStr.includes("espadas cortas")) || (wn === "hoz" && wStr.includes("hoces")) || (wn === "garrote" && wStr.includes("clavas"))) {
          perms.weaponsSpecific.add(wn);
        }
      });

      if (cn === "Artificiero") { perms.tools.ladron = true; perms.tools.artesano = true; perms.tools.artesanoSpecific.add("herramientas de hojalatero"); }
      if (cn === "Bardo") perms.tools.instrumento = true;
      if (cn === "Druida") perms.tools.herboristeria = true;
      if (cn === "Monje") { perms.tools.artesano = true; perms.tools.instrumento = true; }
      if (cn === "Pícaro") perms.tools.ladron = true;
      if (cn === "Samurái (Homebrew)") { perms.tools.artesanoSpecific.add("materiales de caligrafía"); perms.tools.artesanoSpecific.add("herramientas de herrero"); }
      if (cn === "Defensor") { perms.tools.artesanoSpecific.add("herramientas de herrero"); perms.tools.artesanoSpecific.add("herramientas de carpintero"); }
      if (cn === "El Luchador") { perms.tools.disfraz = true; perms.tools.instrumento = true; }
      if (cn === "Vexilario") perms.tools.instrumento = true;
      if (cn === "Novice") { perms.tools.artesano = true; perms.tools.disfraz = true; perms.tools.herboristeria = true; perms.tools.falsificacion = true; perms.tools.envenenador = true; }
    }

    // Todas las clases (multiclase + subclases + kits + focos)
    classEntries.forEach((ce, idx) => {
      const cn = ce.cl.nombre;
      const sn = ce.sub ? ce.sub.nombre : "";
      const lvl = ce.nivel;

      (CLASS_ALLOWED_KITS[cn] || []).forEach(kid => perms.kits.add(kid));

      // Focos de conjuros
      if (["Artificiero", "Bardo", "Brujo", "Hechicero", "Mago"].includes(cn) || (cn === "Guerrero" && sn === "Caballero Arcano") || (cn === "Pícaro" && sn === "Bribón Arcano")) {
        perms.focusArcane = true;
      }
      if (cn === "Druida" || (cn === "Explorador" && lvl >= 2)) perms.focusDruid = true;
      if (cn === "Clérigo" || (cn === "Paladín" && lvl >= 2)) perms.focusHoly = true;
      if (cn === "Mago") perms.spellbook = true;

      // Multiclase competencias
      if (idx > 0) {
        if (["Artificiero", "Bardo", "Brujo", "Clérigo", "Druida", "Explorador", "Guerrero", "Paladín", "Pícaro"].includes(cn)) perms.armors.add("Ligera");
        if (["Artificiero", "Clérigo", "Druida", "Explorador", "Guerrero", "Paladín"].includes(cn)) perms.armors.add("Media");
        if (["Artificiero", "Bárbaro", "Clérigo", "Druida", "Explorador", "Guerrero", "Paladín"].includes(cn)) perms.armors.add("Escudo");
        if (["Bárbaro", "Brujo", "Explorador", "Guerrero", "Monje", "Paladín"].includes(cn)) perms.weaponsSimple = true;
        if (["Bárbaro", "Explorador", "Guerrero", "Paladín"].includes(cn)) perms.weaponsMartial = true;
        if (cn === "Monje") perms.weaponsSpecific.add("espada corta");
        if (cn === "Artificiero") { perms.tools.ladron = true; perms.tools.artesanoSpecific.add("herramientas de hojalatero"); }
        if (cn === "Bardo") perms.tools.instrumento = true;
        if (cn === "Pícaro") perms.tools.ladron = true;
      }

      // Subclases que añaden competencias de equipo
      if (cn === "Artificiero" && sn === "Alquimista") perms.tools.artesanoSpecific.add("materiales alquímicos");
      if (cn === "Artificiero" && sn === "Blindado") { perms.armors.add("Pesada"); perms.tools.artesanoSpecific.add("herramientas de herrero"); }
      if (cn === "Artificiero" && sn === "Artillero") perms.tools.artesanoSpecific.add("herramientas de carpintero");
      if (cn === "Artificiero" && sn === "Herrero de Batalla") { perms.weaponsMartial = true; perms.tools.artesanoSpecific.add("herramientas de herrero"); }
      if (cn === "Bardo" && sn === "Colegio del Valor") { perms.armors.add("Media"); perms.armors.add("Escudo"); perms.weaponsMartial = true; }
      if (cn === "Bardo" && sn === "Colegio de Espadas") { perms.armors.add("Media"); perms.weaponsSpecific.add("cimitarra"); }
      if (cn === "Brujo" && sn === "El Hexblade") { perms.armors.add("Media"); perms.armors.add("Escudo"); perms.weaponsMartial = true; }
      if (cn === "Clérigo" && ["Dominio de la Guerra", "Dominio de la Tempestad", "Dominio del Crepúsculo"].includes(sn)) { perms.armors.add("Pesada"); perms.weaponsMartial = true; }
      if (cn === "Clérigo" && ["Dominio de la Vida", "Dominio de la Naturaleza", "Dominio del Orden"].includes(sn)) perms.armors.add("Pesada");
      if (cn === "Clérigo" && sn === "Dominio de la Forja") { perms.armors.add("Pesada"); perms.tools.artesanoSpecific.add("herramientas de herrero"); }
      if (cn === "Clérigo" && sn === "Dominio de la Muerte") perms.weaponsMartial = true;
      if (cn === "Guerrero" && sn === "Maestro de Batalla") perms.tools.artesano = true;
      if (cn === "Guerrero" && sn === "Caballero Rúnico") perms.tools.artesanoSpecific.add("herramientas de herrero");
      if (cn === "Mago" && sn === "Danzante del Filo") { perms.armors.add("Ligera"); perms.weaponsMartial = true; }
      if (cn === "Monje" && sn === "Camino de la Misericordia") perms.tools.herboristeria = true;
      if (cn === "Monje" && sn === "Camino del Kensei") perms.weaponsMartial = true;
      if (cn === "Pícaro" && sn === "Asesino") { perms.tools.disfraz = true; perms.tools.envenenador = true; }
      if (cn === "Pícaro" && sn === "Mente Maestra") { perms.tools.disfraz = true; perms.tools.falsificacion = true; perms.tools.juego = true; }
      // Multiclase Homebrew
      if (idx > 0 && ["Samurái (Homebrew)", "Defensor", "El Luchador", "Hoja Espiritual", "Vexilario"].includes(cn)) {
        perms.armors.add("Ligera");
        if (["Samurái (Homebrew)", "Defensor", "Hoja Espiritual", "Vexilario"].includes(cn)) perms.armors.add("Media");
        if (["Defensor", "Hoja Espiritual", "Vexilario"].includes(cn)) perms.armors.add("Escudo");
        if (["Samurái (Homebrew)", "El Luchador", "Hoja Espiritual", "Vexilario"].includes(cn)) perms.weaponsSimple = true;
        if (["Samurái (Homebrew)", "Hoja Espiritual", "Vexilario"].includes(cn)) perms.weaponsMartial = true;
        if (cn === "Samurái (Homebrew)") { perms.tools.artesanoSpecific.add("materiales de caligrafía"); perms.tools.artesanoSpecific.add("herramientas de herrero"); }
        if (cn === "Vexilario") perms.tools.instrumento = true;
      }
      // Subclases Homebrew
      if (cn === "Samurái (Homebrew)" && sn === "Onmyoji" && lvl >= 3) { perms.focusHoly = true; perms.tools.artesanoSpecific.add("materiales de caligrafía"); }
      if (cn === "Samurái (Homebrew)" && sn === "Shinobi" && lvl >= 3) { perms.tools.ladron = true; ["kusarigama (shinobi)", "shuriken (shinobi)", "bomba de humo (shinobi)", "bomba de pólvora (shinobi)"].forEach(w => perms.weaponsSpecific.add(norm(w))); }
      if (cn === "Vexilario" && sn === "Llamado al Portador del Emblema" && lvl >= 3) perms.armors.add("Pesada");
      // Subclases RO
      if (cn === "Artificiero" && sn === "El Creador (Alquimista)" && lvl >= 3) { perms.tools.artesanoSpecific.add("materiales alquímicos"); perms.tools.herboristeria = true; }
      if (cn === "Bárbaro" && sn === "Senda de la Forja Incandescente" && lvl >= 3) perms.tools.artesanoSpecific.add("herramientas de herrero");
      if (cn === "Bardo" && sn === "Colegio de la Danza" && lvl >= 3) perms.weaponsSpecific.add("latigo");
      if (cn === "Bardo" && sn === "Colegio del Arlequín" && lvl >= 3) { perms.tools.disfraz = true; perms.weaponsSpecific.add(norm("Instrumento-Arma (Colegio del Arlequín)")); }
      if (cn === "Guerrero" && sn === "Pistolero" && lvl >= 3) { perms.tools.artesanoSpecific.add("herramientas de hojalatero"); perms.tools.artesanoSpecific.add("herramientas de herrero"); perms.weaponsSpecific.add(norm("Pistola de Duelo (Pistolero)")); }
      if (cn === "Mago" && sn === "Escuela del Profesor" && lvl >= 2) perms.weaponsSpecific.add(norm("Libro de Conjuros — Libro Avanzado (Profesor)"));
      if (cn === "Pícaro" && sn === "Acechador" && lvl >= 3) perms.weaponsSpecific.add("arco largo");
      if (cn === "Pícaro" && sn === "Cruz de Guillotina" && lvl >= 3) perms.tools.envenenador = true;
    });

    // Permisos adicionales de Super Novice
    if (novState && novState.isSuper) {
      if (novState.catA.includes("Armaduras Medias")) perms.armors.add("Media");
      if (novState.catA.includes("Armaduras Pesadas")) perms.armors.add("Pesada");
      if (novState.catA.includes("Escudos")) perms.armors.add("Escudo");
      if (novState.catA.includes("Armas Marciales")) perms.weaponsMartial = true;
      let ofIdx = 0;
      novState.catA.forEach(pkg => {
        if (pkg === "Oficios y Habilidades") {
          const mode = novState.oficiosMode[ofIdx++] || "2hab";
          if (mode !== "2hab") {
            perms.tools.artesano = true; perms.tools.ladron = true; perms.tools.instrumento = true;
            perms.tools.juego = true; perms.tools.disfraz = true; perms.tools.herboristeria = true;
            perms.tools.falsificacion = true; perms.tools.envenenador = true; perms.tools.navegacion = true;
          }
        }
      });
      if (novState.catBD.includes("B:Defensa sin Armadura (Unarmored Defense)")) {
        if (novState.unarmoredVariant === "monk") perms.monkUnarmored = true;
        else perms.barbUnarmored = true;
      }
      if (novState.spellClasses.some(c => ["Bardo", "Hechicero", "Mago"].includes(c)) || novState.hasPactMagic) perms.focusArcane = true;
      if (novState.spellClasses.some(c => ["Druida", "Explorador"].includes(c))) perms.focusDruid = true;
      if (novState.spellClasses.some(c => ["Clérigo", "Paladín"].includes(c))) perms.focusHoly = true;
      if (novState.spellClasses.includes("Mago")) perms.spellbook = true;
    }

    // Herramientas por Trasfondo
    if (bg && bg.herramientas) {
      const bh = norm(bg.herramientas);
      if (bh.includes("artesano")) perms.tools.artesano = true;
      if (bh.includes("instrumento")) perms.tools.instrumento = true;
      if (bh.includes("juego")) perms.tools.juego = true;
      if (bh.includes("ladron")) perms.tools.ladron = true;
      if (bh.includes("navegacion")) perms.tools.navegacion = true;
      if (bh.includes("disfraz")) perms.tools.disfraz = true;
      if (bh.includes("envenenador")) perms.tools.envenenador = true;
      if (bh.includes("falsificacion")) perms.tools.falsificacion = true;
      if (bh.includes("herboristeria")) perms.tools.herboristeria = true;
    }

    // Dotes que otorgan competencias de equipo
    if (featNames.has("Ligeramente Acorazado")) perms.armors.add("Ligera");
    if (featNames.has("Moderadamente Acorazado")) { perms.armors.add("Media"); perms.armors.add("Escudo"); }
    if (featNames.has("Fuertemente Acorazado")) perms.armors.add("Pesada");
    if (featNames.has("Experto en Armas")) perms.weaponsMartial = true;
    if (featNames.has("Chef")) perms.tools.artesanoSpecific.add("utensilios de cocina");
    if (featNames.has("Envenenador")) perms.tools.envenenador = true;
    if (featNames.has("Artificiero Iniciado")) perms.tools.artesano = true;
    if (featNames.has("Habilidoso") || featNames.has("Prodigio")) { perms.tools.artesano = true; perms.tools.instrumento = true; perms.tools.juego = true; }
    if (featNames.has("Ritualista")) perms.spellbook = true;



    // 9. LANZAMIENTO DE CONJUROS Y ACCESO A MAGIA
    const casters = [];
    let standardCasterCount = 0;
    let warlockLevel = 0;

    let subclassInnateMagic = "";

    classEntries.forEach(ce => {
      const cn = ce.cl.nombre, lvl = ce.nivel, subName = ce.sub ? ce.sub.nombre : "";
      let role = null, ability = ce.cl.caracteristica_conjuros, maxSpellLvl = 0, spellListKeys = [], cantrips = 0, knownOrPrep = "";
      const extraSpellIds = [];
      const freeSpellIds = [];

      // Conjuros otorgados por subclases oficiales (siempre preparados / conocidos sin ocupar límite)
      if (subName && OFFICIAL_SUBCLASS_SPELLS[subName]) {
        OFFICIAL_SUBCLASS_SPELLS[subName].forEach(([reqLvl, sid]) => {
          if (lvl >= reqLvl) {
            extraSpellIds.push(sid);
            freeSpellIds.push(sid);
          }
        });
      }
      // Conjuros otorgados por subclases RO
      if (ce.sub && ce.sub.conjuros_subclase && Array.isArray(ce.sub.conjuros_subclase.lista)) {
        const tipoRegla = ce.sub.conjuros_subclase.tipo_regla || "";
        const isFreeRule = tipoRegla === "siempre_preparados_sin_ocupar_limite" || tipoRegla === "truco_adicional_gratuito";
        ce.sub.conjuros_subclase.lista.forEach(row => {
          if (lvl >= row.nivel_clase && Array.isArray(row.hechizos)) {
            row.hechizos.forEach(h => {
              extraSpellIds.push(h.hechizo_id);
              if (isFreeRule) freeSpellIds.push(h.hechizo_id);
            });
          }
        });
      }

      if (["Bardo", "Clérigo", "Druida", "Hechicero", "Mago"].includes(cn)) {
        role = "full";
        maxSpellLvl = Math.min(9, Math.ceil(lvl / 2));
        spellListKeys = [cn];
        if (cn === "Mago" && subName === "Magia Cronúrgica") spellListKeys.push("Mago (Cronurgia)");
        if (cn === "Mago" && subName === "Magia Gravitúrgica") spellListKeys.push("Mago (Graviturgia)");
        cantrips = CANTRIPS_BY_CLASS[cn][lvl - 1];
        if (cn === "Bardo" && subName === "Colegio del Arlequín" && lvl >= 3) cantrips += 1;
        knownOrPrep = (cn === "Bardo" || cn === "Hechicero")
          ? `Conocidos: ${KNOWN_SPELLS_BY_CLASS[cn][lvl - 1]}`
          : `Preparados: ${Math.max(1, mods[ability] + lvl)}`;
      } else if (cn === "Artificiero") {
        role = "half_up";
        maxSpellLvl = Math.min(5, Math.floor((lvl - 1) / 4) + 1);
        spellListKeys = ["Artificiero"];
        cantrips = CANTRIPS_BY_CLASS["Artificiero"][lvl - 1];
        knownOrPrep = `Preparados: ${Math.max(1, mods.INT + Math.floor(lvl / 2))}`;
      } else if ((cn === "Paladín" || cn === "Explorador") && lvl >= 2) {
        role = "half_down";
        maxSpellLvl = Math.min(5, Math.floor((lvl - 1) / 4) + 1);
        spellListKeys = [cn];
        if (cn === "Explorador" && subName === "Ninja" && lvl >= 3) cantrips += 2;
        if (cn === "Explorador" && activeStyles.has("guerrero_druidico")) { cantrips += 2; spellListKeys.push("Druida"); }
        if (cn === "Paladín" && activeStyles.has("guerrero_bendito")) { cantrips += 2; spellListKeys.push("Clérigo"); }
        knownOrPrep = cn === "Paladín"
          ? `Preparados: ${Math.max(1, mods.CAR + Math.floor(lvl / 2))}`
          : `Conocidos: ${KNOWN_SPELLS_BY_CLASS["Explorador"][lvl - 1]}`;
      } else if (cn === "Hoja Espiritual" && lvl >= 2) {
        role = "half_down"; ability = "SAB";
        maxSpellLvl = Math.min(5, Math.floor((lvl - 1) / 4) + 1);
        spellListKeys = ["Hoja Espiritual"];
        cantrips = 0;
        knownOrPrep = `Preparados: ${Math.max(1, mods.SAB + Math.floor(lvl / 2))}`;
        if (ce.sub && Array.isArray(ce.sub.conjuros_vinculo)) {
          ce.sub.conjuros_vinculo.filter(v => lvl >= v.nivel_clase).forEach(v => {
            extraSpellIds.push(v.hechizo_id);
            freeSpellIds.push(v.hechizo_id);
          });
        }
      } else if (cn === "Samurái (Homebrew)" && subName === "Onmyoji" && lvl >= 3) {
        role = "third"; ability = "SAB";
        maxSpellLvl = lvl >= 19 ? 4 : lvl >= 13 ? 3 : lvl >= 7 ? 2 : 1;
        spellListKeys = ["Clérigo"];
        cantrips = CANTRIPS_BY_CLASS["Onmyoji"][lvl - 1];
        knownOrPrep = `Conocidos: ${KNOWN_SPELLS_BY_CLASS["Onmyoji"][lvl - 1]}`;
      } else if (cn === "Guerrero" && subName === "Caballero Arcano" && lvl >= 3) {
        role = "third"; ability = "INT";
        maxSpellLvl = lvl >= 19 ? 4 : lvl >= 13 ? 3 : lvl >= 7 ? 2 : 1;
        spellListKeys = ["Mago"];
        cantrips = CANTRIPS_BY_CLASS["Caballero Arcano"][lvl - 1];
        knownOrPrep = `Conocidos: ${KNOWN_SPELLS_BY_CLASS["Caballero Arcano"][lvl - 1]}`;
      } else if (cn === "Pícaro" && subName === "Bribón Arcano" && lvl >= 3) {
        role = "third"; ability = "INT";
        maxSpellLvl = lvl >= 19 ? 4 : lvl >= 13 ? 3 : lvl >= 7 ? 2 : 1;
        spellListKeys = ["Mago"];
        cantrips = CANTRIPS_BY_CLASS["Bribón Arcano"][lvl - 1];
        knownOrPrep = `Conocidos: ${KNOWN_SPELLS_BY_CLASS["Bribón Arcano"][lvl - 1]}`;
      } else if (cn === "Brujo") {
        role = "pact"; warlockLevel = lvl;
        maxSpellLvl = lvl >= 17 ? 9 : lvl >= 15 ? 8 : lvl >= 13 ? 7 : lvl >= 11 ? 6 : Math.min(5, Math.ceil(lvl / 2));
        spellListKeys = ["Brujo"];
        cantrips = CANTRIPS_BY_CLASS["Brujo"][lvl - 1];
        knownOrPrep = `Conocidos: ${KNOWN_SPELLS_BY_CLASS["Brujo"][lvl - 1]}`;
      } else if (cn === "Guerrero" && subName === "Caballero Soberano" && lvl >= 10) {
        subclassInnateMagic = "Caballero Soberano (Encontrar Corcel)";
      }

      if (role) {
        if (role !== "pact") standardCasterCount++;
        const abMod = mods[ability] || 0;
        casters.push({ clase: cn, subclase: subName, nivel: lvl, role, ability, dc: 8 + profBonus + abMod, atk: profBonus + abMod, maxSpellLvl, spellListKeys, extraSpellIds, freeSpellIds, cantrips, knownOrPrep });
      }
    });

    let snUnifiedSlots = null;
    let snPactMagic = null;
    if (novState && novState.isSuper) {
      const abMod = mods.INT || 0;
      if (novState.spellClasses.length > 0) {
        const slotRow = ((novState.snSub && novState.snSub.tabla_espacios_conjuro) || []).find(r => r.nivel === novState.lvl);
        const bucket = slotRow ? (novState.enfoque === "magia" ? slotRow.senda_magia : slotRow.senda_acero) : { nv_1: 2, nv_2: 0, nv_3: 0, nv_4: 0, nv_5: 0 };
        snUnifiedSlots = [bucket.nv_1 || 0, bucket.nv_2 || 0, bucket.nv_3 || 0, bucket.nv_4 || 0, bucket.nv_5 || 0, 0, 0, 0, 0];
        const maxSpellLvl = snUnifiedSlots[1] > 0 ? 2 : 1;
        let cantrips = 0;
        novState.spellClasses.forEach((cln, idx) => {
          if (SN_CANTRIP_CLASSES.has(cln)) cantrips += (idx === 0 ? 2 : 1);
        });
        const prepLimit = Math.max(2, abMod + profBonus) + Math.max(0, novState.spellClasses.length - 1) * 2;
        casters.push({
          clase: `Super Novice (${novState.spellClasses.join(" / ")})`,
          subclase: novState.enfoque === "magia" ? "Senda de la Magia — solo Nv. 1–2" : "Senda del Acero — solo Nv. 1–2",
          nivel: novState.lvl,
          role: "super_novice",
          ability: "INT",
          dc: 8 + profBonus + abMod,
          atk: profBonus + abMod,
          maxSpellLvl,
          spellListKeys: novState.spellClasses,
          extraSpellIds: [],
          freeSpellIds: [],
          cantrips,
          knownOrPrep: `Preparados: ${prepLimit}`
        });
      }
      if (novState.hasPactMagic) {
        const pactLvl = profBonus >= 3 ? 2 : 1;
        snPactMagic = { slots: 2, slotLevel: pactLvl, arcanum: [] };
        casters.push({
          clase: "Super Novice (Magia del Pacto)",
          subclase: "Brujo Cat. D — INT",
          nivel: novState.lvl,
          role: "pact",
          ability: "INT",
          dc: 8 + profBonus + abMod,
          atk: profBonus + abMod,
          maxSpellLvl: pactLvl,
          spellListKeys: ["Brujo"],
          extraSpellIds: [],
          freeSpellIds: [],
          cantrips: 2,
          knownOrPrep: `Conocidos: ${Math.min(7, 1 + profBonus)}`
        });
      }
    }

    const dragonAncestryObj = (race && race.id === 6) ? getDragonAncestryObj(subrace && subrace.nombre, char.dragonAncestry) : null;
    if (dragonAncestryObj) char.dragonAncestry = dragonAncestryObj.id;

    const autoSpells = computeAutoSpells({ race, subrace, classEntries, casters, chosenFeats, activeInvocations, totalLevel });
    const hasMagicFeat = chosenFeats.some(x => MAGIC_FEATS.has(x.feat.nombre));
    const hasExtraSpells = (char.extraSpells || []).length > 0 || (char.customSpells || []).length > 0 || !!char.allowExtraSpells;
    const hasMagicAccess = casters.length > 0 || rRules.innateMagic || hasMagicFeat || !!subclassInnateMagic || autoSpells.all.length > 0 || hasExtraSpells;
    const magicAccessReason = casters.length > 0
      ? casters.map(c => c.clase).join(" / ")
      : subclassInnateMagic ? subclassInnateMagic
      : rRules.innateMagic ? rRules.innateMagicLabel
      : autoSpells.all.length > 0 ? autoSpells.all[0].sources[0]
      : hasMagicFeat ? "Dote mágico" : hasExtraSpells ? "Conjuros adicionales / campaña" : "Sin magia";

    // Armadura de Mago disponible si tiene Hechicero/Mago/Brujo/Caballero Arcano/Bribón Arcano o dote mágico
    perms.mageArmor = casters.some(c => ["Mago", "Hechicero", "Brujo", "Guerrero", "Pícaro"].includes(c.clase) || (c.spellListKeys || []).some(k => ["Mago", "Hechicero", "Brujo"].includes(k))) || hasMagicFeat || activeInvocations.has("armadura_sombras");

    let effectiveCasterLvl = 0;
    if (standardCasterCount === 1) {
      const sc = casters.find(c => c.role !== "pact");
      if (sc.role === "full") effectiveCasterLvl = sc.nivel;
      else if (sc.role === "half_up" || sc.role === "half_down") effectiveCasterLvl = Math.ceil(sc.nivel / 2);
      else if (sc.role === "third") effectiveCasterLvl = Math.ceil(sc.nivel / 3);
    } else if (standardCasterCount > 1) {
      casters.forEach(c => {
        if (c.role === "full") effectiveCasterLvl += c.nivel;
        else if (c.role === "half_up") effectiveCasterLvl += Math.ceil(c.nivel / 2);
        else if (c.role === "half_down") effectiveCasterLvl += Math.floor(c.nivel / 2);
        else if (c.role === "third") effectiveCasterLvl += Math.floor(c.nivel / 3);
      });
    }
    effectiveCasterLvl = Math.min(20, effectiveCasterLvl);
    const mcTable = (DATA.multiclase && DATA.multiclase.espacios_conjuro) || [];
    const spellSlots = snUnifiedSlots
      ? snUnifiedSlots
      : (effectiveCasterLvl > 0 && mcTable[effectiveCasterLvl - 1] ? mcTable[effectiveCasterLvl - 1].slice(1) : [0,0,0,0,0,0,0,0,0]);

    const pactMagic = snPactMagic ? snPactMagic : (warlockLevel > 0 ? {
      slots: warlockLevel === 1 ? 1 : warlockLevel <= 10 ? 2 : warlockLevel <= 16 ? 3 : 4,
      slotLevel: Math.min(5, Math.ceil(warlockLevel / 2)),
      arcanum: [11, 13, 15, 17].filter(req => warlockLevel >= req).map((req, idx) => 6 + idx)
    } : null);

    // Validar que el armorMode y useShield actuales sean legales con las competencias del personaje
    function isArmorModeAllowed(mode) {
      if (mode === "none") return true;
      if (mode === "barb") return perms.barbUnarmored;
      if (mode === "monk") return perms.monkUnarmored;
      if (mode === "draconic") return perms.draconicUnarmored;
      if (mode === "luchador") return perms.luchadorUnarmored;
      if (mode === "asura") return perms.asuraUnarmored;
      if (mode === "libroProfesor") return perms.libroProfesor;
      if (mode === "mage") return perms.mageArmor;
      if (mode === "natural") return perms.naturalArmor;
      if (mode.startsWith("eq:")) {
        const aid = Number(mode.split(":")[1]);
        const arm = ((DATA.equipo && DATA.equipo.armaduras) || []).find(a => a.id === aid);
        if (!arm) return false;
        return perms.armors.has(arm.categoria);
      }
      return false;
    }
    if (!isArmorModeAllowed(char.armorMode)) char.armorMode = "none";
    if (char.useShield && !perms.armors.has("Escudo")) char.useShield = false;

    function isWeaponAllowed(w) {
      const cat = norm(w.categoria);
      const wn = norm(w.nombre);
      if (cat.includes("simple") && perms.weaponsSimple) return true;
      if (cat.includes("marcial") && perms.weaponsMartial) return true;
      if (perms.weaponsSpecific.has(wn)) return true;
      return false;
    }
    function isToolAllowed(t) {
      const cat = norm(t.categoria);
      const tn = norm(t.nombre);
      if (cat.includes("artesano")) return perms.tools.artesano || perms.tools.artesanoSpecific.has(tn);
      if (cat.includes("instrumento")) return perms.tools.instrumento;
      if (cat.includes("juego")) return perms.tools.juego;
      if (tn.includes("ladrón") || tn.includes("ladron")) return perms.tools.ladron;
      if (tn.includes("navegación") || tn.includes("navegacion")) return perms.tools.navegacion;
      if (tn.includes("disfraz")) return perms.tools.disfraz;
      if (tn.includes("envenenador")) return perms.tools.envenenador;
      if (tn.includes("falsificación") || tn.includes("falsificacion")) return perms.tools.falsificacion;
      if (tn.includes("herboristería") || tn.includes("herboristeria")) return perms.tools.herboristeria;
      return false;
    }
    function isAdvObjectAllowed(it) {
      const sub = norm(it.subcategoria);
      const nm = norm(it.nombre);
      if (sub.includes("foco arcano")) return perms.focusArcane;
      if (sub.includes("foco druídico") || sub.includes("foco druidico")) return perms.focusDruid;
      if (sub.includes("símbolo sagrado") || sub.includes("simbolo sagrado")) return perms.focusHoly;
      if (nm.includes("libro de conjuros")) return perms.spellbook;
      return true;
    }

    // 10. PG y Dados de Golpe
    const hitDiceMap = {};
    let maxHp = 0;
    const isHillDwarf = race && race.id === 2 && subrace && subrace.nombre === "Enano de la Colina";
    const hasToughFeat = hasFeat("vigoroso");
    const isDraconicSorc = classEntries.find(ce => ce.cl.nombre === "Hechicero" && ce.sub && ce.sub.nombre === "Sangre Dracónica");

    if (char.hpMethod === "manual") {
      maxHp = (Number(char.hpManualBase) || 1) + (mods.CON * totalLevel);
      classEntries.forEach(ce => { hitDiceMap[ce.cl.dado_golpe] = (hitDiceMap[ce.cl.dado_golpe] || 0) + ce.nivel; });
    } else {
      classEntries.forEach((ce, idx) => {
        const hd = parseInt((ce.cl.dado_golpe || "1d8").replace("1d", ""), 10) || 8;
        hitDiceMap[ce.cl.dado_golpe] = (hitDiceMap[ce.cl.dado_golpe] || 0) + ce.nivel;
        const perLvl = char.hpMethod === "max" ? hd : (Math.floor(hd / 2) + 1);
        if (idx === 0) maxHp += hd + mods.CON + (ce.nivel - 1) * (perLvl + mods.CON);
        else maxHp += ce.nivel * (perLvl + mods.CON);
      });
    }
    if (isHillDwarf) maxHp += totalLevel;
    if (hasToughFeat) maxHp += totalLevel * 2;
    const cruzadoEntry = classEntries.find(ce => ce.cl.nombre === "Paladín" && ce.sub && ce.sub.nombre === "Juramento del Cruzado" && ce.nivel >= 3);
    if (isDraconicSorc) maxHp += isDraconicSorc.nivel;
    if (cruzadoEntry) maxHp += cruzadoEntry.nivel * (cruzadoEntry.nivel >= 11 ? 2 : 1);
    maxHp = classEntries.length ? Math.max(1, maxHp + (Number(char.hpBonusExtra) || 0)) : Math.max(0, Number(char.hpBonusExtra) || 0);
    const hitDiceStr = Object.entries(hitDiceMap).map(([d, cnt]) => `${cnt}${d.replace("1", "")}`).join(" + ") || "—";

    // 11. Salvaciones
    const saveProfs = new Set();
    if (firstClass) {
      (firstClass.cl.tiradas_salvacion || []).forEach(sv => {
        const match = STATS.find(s => norm(s.name) === norm(sv));
        if (match) saveProfs.add(match.key);
      });
    }
    if (classEntries.some(ce => ce.cl.nombre === "Monje" && ce.nivel >= 14)) STATS.forEach(s => saveProfs.add(s.key));
    if (classEntries.some(ce => ce.cl.nombre === "Pícaro" && ce.nivel >= 15)) saveProfs.add("SAB");
    if (classEntries.some(ce => ce.cl.nombre === "Samurái (Homebrew)" && ce.nivel >= 11)) saveProfs.add("SAB");
    if (classEntries.some(ce => ce.cl.nombre === "Defensor" && ce.sub && ce.sub.nombre === "Égida del Guardián Inquebrantable" && ce.nivel >= 6)) saveProfs.add("SAB");
    chosenFeats.forEach(cf => { if (cf.feat.nombre === "Resistente" && cf.statPicked) saveProfs.add(cf.statPicked); });
    const saves = {};
    STATS.forEach(s => {
      saves[s.key] = { prof: saveProfs.has(s.key), val: mods[s.key] + (saveProfs.has(s.key) ? profBonus : 0) };
    });

    // 12. Velocidad, CA e Iniciativa
    let baseSpeed = (subrace && subrace.velocidad_caminar) ? subrace.velocidad_caminar : ((race && race.velocidad_caminar) || 30);
    const barbEntry = classEntries.find(ce => ce.cl.nombre === "Bárbaro");
    if (barbEntry && barbEntry.nivel >= 5) baseSpeed += 10;
    const monkEntry = classEntries.find(ce => ce.cl.nombre === "Monje");
    if (monkEntry && monkEntry.nivel >= 2) {
      baseSpeed += monkEntry.nivel >= 18 ? 30 : monkEntry.nivel >= 14 ? 25 : monkEntry.nivel >= 10 ? 20 : monkEntry.nivel >= 6 ? 15 : 10;
    }
    const hfEntry = classEntries.find(ce => ce.cl.nombre === "El Luchador" && ce.sub && ce.sub.nombre === "Estilo High Flyer");
    if (hfEntry && hfEntry.nivel >= 6) baseSpeed += (hfEntry.nivel >= 14 ? 15 : 10);
    if (classEntries.some(ce => ce.cl.nombre === "El Luchador" && ce.sub && ce.sub.nombre === "Estilo Striker (Strong Style)" && ce.nivel >= 6)) baseSpeed += 10;
    if (classEntries.some(ce => ce.cl.nombre === "Defensor" && ce.sub && ce.sub.nombre === "Égida de la Vanguardia Agresiva" && ce.nivel >= 10)) baseSpeed += 10;
    if (classEntries.some(ce => ce.cl.nombre === "Hoja Espiritual" && ce.sub && ce.sub.nombre === "Vínculo del Abanico de Acero (El Maestro del Vendaval)" && ce.nivel >= 7)) baseSpeed += 10;
    const sniperEntry = classEntries.find(ce => ce.cl.nombre === "Explorador" && ce.sub && ce.sub.nombre === "Francotirador" && ce.nivel >= 7);
    if (sniperEntry) baseSpeed += (sniperEntry.nivel >= 15 ? 15 : 10);
    if (novState && novState.isSuper && novState.catBD.includes("B:Movimiento sin Armadura (Unarmored Movement)") && !char.armorMode.startsWith("eq:") && !char.useShield) baseSpeed += (profBonus >= 6 ? 15 : 10);
    if (race && race.id === 8 && subrace && subrace.nombre === "Semielfo Variante (Herencia Élfica)" && char.halfElfHeritage === "pies") baseSpeed += 5;
    if (hasFeat("agil", "movil")) baseSpeed += 10;

    let ac = 10 + mods.DES, acFormula = `10 + DES (${fmtMod(mods.DES)})`;
    let armorStealthDisadv = false, armorStrWarn = "";
    const am = char.armorMode || "none";
    if (am === "barb") { ac = 10 + mods.DES + mods.CON; acFormula = `10 + DES + CON`; }
    else if (am === "monk") { ac = 10 + mods.DES + mods.SAB; acFormula = `10 + DES + SAB`; }
    else if (am === "draconic") { ac = 13 + mods.DES; acFormula = `13 + DES (Resistencia Dracónica)`; }
    else if (am === "luchador") { ac = 10 + mods.CON + mods.CAR; acFormula = `10 + CON + CAR (Presencia Escénica)`; }
    else if (am === "asura") { ac = 10 + mods.FUE + mods.SAB; acFormula = `10 + FUE + SAB (Cuerpo de Acero)`; }
    else if (am === "libroProfesor") { ac = 13 + mods.DES; acFormula = `13 + DES (Libro Avanzado)`; }
    else if (am === "mage") { ac = 13 + mods.DES; acFormula = `13 + DES (Arm. de Mago)`; }
    else if (am === "natural") {
      if (race && race.nombre.includes("Tortuga")) { ac = 17; acFormula = "17 (Caparazón)"; }
      else if (race && race.nombre.includes("Loxodon")) { ac = 12 + mods.CON; acFormula = `12 + CON (Natural)`; }
      else { ac = 13 + mods.DES; acFormula = `13 + DES (Natural)`; }
    } else if (am.startsWith("eq:")) {
      const arm = ((DATA.equipo && DATA.equipo.armaduras) || []).find(a => a.id === Number(am.split(":")[1]));
      if (arm) {
        const baseCa = parseInt(arm.ca, 10) || 10;
        if (arm.categoria === "Ligera") { ac = baseCa + mods.DES; acFormula = `${baseCa} (${arm.nombre}) + DES`; }
        else if (arm.categoria === "Media") {
          const medCap = hasMedArmorMaster ? 3 : 2;
          ac = baseCa + Math.min(medCap, mods.DES);
          acFormula = `${baseCa} (${arm.nombre}) + DES (máx ${medCap})`;
        }
        else { ac = baseCa; acFormula = `${baseCa} (${arm.nombre})`; }
        if (arm.sigilo && norm(arm.sigilo).includes("desventaja") && !(arm.categoria === "Media" && hasMedArmorMaster)) {
          armorStealthDisadv = true;
        }
        const reqStr = parseInt((arm.fuerza || "").replace(/\D+/g, ""), 10) || 0;
        const isDwarf = race && race.id === 2;
        if (reqStr > 0 && totals.FUE < reqStr && !isDwarf) {
          baseSpeed = Math.max(5, baseSpeed - 10);
          armorStrWarn = `${arm.nombre} requiere FUE ${reqStr} (tienes ${totals.FUE}): -10 pies de velocidad`;
        }
      }
    }
    const speed = baseSpeed + (Number(char.speedBonus) || 0);
    if (am.startsWith("eq:") && activeStyles.has("defensa")) { ac += 1; acFormula += " + 1 (Defensa)"; }
    const wearingHeavy = am.startsWith("eq:") && (((DATA.equipo && DATA.equipo.armaduras) || []).find(a => a.id === Number(am.split(":")[1])) || {}).categoria === "Pesada";
    if (race && race.id === 69 && totalLevel >= 5 && char.simic5 === "caparazon" && !wearingHeavy) { ac += 1; acFormula += " + 1 (Caparazón Simic)"; }
    if (char.useShield) { ac += 2; acFormula += " + 2 (Escudo)"; }
    if (Number(char.acBonus)) { ac += Number(char.acBonus); acFormula += ` ${fmtMod(Number(char.acBonus))}`; }

    // 12b. Capacidad de carga y peso equipado (lb)
    function parseWeightLb(txt) {
      if (!txt) return 0;
      const m = String(txt).replace(",", ".").match(/(\d+(?:\.\d+)?)\s*lb/i);
      return m ? parseFloat(m[1]) : 0;
    }
    const powerfulBuildIds = new Set([11, 12, 17, 26, 36, 37, 43, 49, 57, 66, 67, 68]);
    const isPowerfulBuild = race && powerfulBuildIds.has(race.id);
    const carryMax = totals.FUE * 15 * (isPowerfulBuild ? 2 : 1);
    let carryUsed = 0;
    if (am.startsWith("eq:")) {
      const armObj = ((DATA.equipo && DATA.equipo.armaduras) || []).find(a => a.id === Number(am.split(":")[1]));
      if (armObj) carryUsed += parseWeightLb(armObj.peso);
    }
    if (char.useShield) carryUsed += 6;
    const eqWeapons = (DATA.equipo && DATA.equipo.armas) || [];
    (char.weapons || []).forEach(w => {
      const cm = eqWeapons.find(x => norm(x.nombre) === norm(w.name));
      if (cm) carryUsed += parseWeightLb(cm.peso);
    });
    const eqPool = [...((DATA.equipo && DATA.equipo.objetos_aventurero) || []), ...((DATA.equipo && DATA.equipo.herramientas) || [])];
    (char.inventory || []).forEach(line => {
      const nl = norm(line);
      const found = eqPool.find(x => nl.startsWith(norm(x.nombre)));
      if (found) carryUsed += parseWeightLb(found.peso);
    });
    carryUsed = Math.round(carryUsed * 10) / 10;

    let init = mods.DES + (Number(char.initBonus) || 0);
    if (isJackOfAllTrades) init += Math.floor(profBonus / 2);
    if (featNames.has("Alerta")) init += 5;
    if (race && (race.nombre.includes("Harengon") || race.nombre.includes("Conéjido"))) init += profBonus;
    if (classEntries.some(ce => ce.cl.nombre === "Pícaro" && ce.sub && ce.sub.nombre === "Espadachín" && ce.nivel >= 3)) init += mods.CAR;
    if (classEntries.some(ce => ce.cl.nombre === "Explorador" && ce.sub && ce.sub.nombre === "Acechador de la Penumbra" && ce.nivel >= 3)) init += mods.SAB;
    if (classEntries.some(ce => ce.cl.nombre === "Mago" && ce.sub && (ce.sub.nombre === "Magia de Guerra" || ce.sub.nombre === "Magia Cronúrgica") && ce.nivel >= 2)) init += mods.INT;
    if (classEntries.some(ce => ce.cl.nombre === "Samurái (Homebrew)")) init += profBonus;

    // Competencias resumen para hoja
    const armorsList = [...perms.armors];
    const weaponsList = [];
    if (perms.weaponsSimple) weaponsList.push("Armas simples");
    if (perms.weaponsMartial) weaponsList.push("Armas marciales");
    if (perms.weaponsSpecific.size) weaponsList.push([...perms.weaponsSpecific].filter(w => w !== "marciales").join(", "));

    const toolsSummary = [];
    if (perms.tools.artesano) toolsSummary.push("Herramientas de artesano");
    else if (perms.tools.artesanoSpecific.size) toolsSummary.push([...perms.tools.artesanoSpecific].join(", "));
    if (perms.tools.instrumento) toolsSummary.push("Instrumentos musicales");
    if (perms.tools.juego) toolsSummary.push("Sets de juego");
    if (perms.tools.ladron) toolsSummary.push("Herramientas de ladrón");
    if (perms.tools.navegacion) toolsSummary.push("Herramientas de navegación");
    if (perms.tools.disfraz) toolsSummary.push("Kit de disfraz");
    if (perms.tools.envenenador) toolsSummary.push("Kit de envenenador");
    if (perms.tools.falsificacion) toolsSummary.push("Kit de falsificación");
    if (perms.tools.herboristeria) toolsSummary.push("Kit de herboristería");

    let pointBuyUsed = 0;
    STATS.forEach(s => { const v = Number(char.baseStats[s.key]) || 8; pointBuyUsed += (POINT_BUY_COST[v] || 0); });

    return {
      race, subrace, bg, classEntries, firstClass, totalLevel, profBonus,
      stdValidation, pointBuyUsed,
      racialBonuses, asiBonuses, totalBonuses, totals, mods,
      needsFlex, flexSpec, asiSlots, chosenFeats, mcWarnings,
      rRules, skillPools, totalSkillPickLimit, totalSkillPicked, skillLimitReached,
      expertisePools, totalExpLimit, totalExpPicked, expLimitReached, toolExp,
      skillMap, passivePerception, passiveInvestigation, classOpts, carryUsed, carryMax, isPowerfulBuild,
      perms, isArmorModeAllowed, isWeaponAllowed, isToolAllowed, isAdvObjectAllowed,
      armorsList, weaponsList, toolsSummary,
      maxHp, hitDiceStr, saves, speed, ac, acFormula, init,
      casters, effectiveCasterLvl, spellSlots, pactMagic,
      hasMagicAccess, hasExtraSpells, magicAccessReason, autoSpells, novState, armorStealthDisadv, armorStrWarn, dragonAncestryObj
    };
  }

  // =========================================================================
  // CABECERA
  // =========================================================================
  function updateHeader(comp) {
    document.getElementById("hdrLv").textContent = comp.totalLevel;
    const nameEl = document.getElementById("hdrName");
    if (document.activeElement !== nameEl) nameEl.value = char.nombre;

    const jobStr = comp.classEntries.map(ce => `${ce.cl.nombre} ${ce.nivel}${ce.sub ? " (" + fixName(ce.sub.nombre) + ")" : ""}`).join(" / ") || "Sin clase";
    const raceStr = comp.race ? fixName(comp.race.nombre) + (comp.subrace ? " — " + fixName(comp.subrace.nombre) : "") + (comp.dragonAncestryObj ? " (" + comp.dragonAncestryObj.id + ")" : "") : "Sin raza";
    document.getElementById("hdrSub").textContent = `${jobStr} • ${raceStr}`;

    document.getElementById("hdrKpis").innerHTML = `
      <div class="kpi-chip"><span class="k-lbl">PG Máx</span><span class="k-val">${comp.maxHp}</span></div>
      <div class="kpi-chip"><span class="k-lbl">CA</span><span class="k-val">${comp.ac}</span></div>
      <div class="kpi-chip"><span class="k-lbl">Inic.</span><span class="k-val">${fmtMod(comp.init)}</span></div>
      <div class="kpi-chip"><span class="k-lbl">Vel.</span><span class="k-val">${comp.speed} p</span></div>
      <div class="kpi-chip"><span class="k-lbl">Comp.</span><span class="k-val">+${comp.profBonus}</span></div>
      <div class="kpi-chip" title="Percepción Pasiva / Investigación Pasiva"><span class="k-lbl">Per / Inv</span><span class="k-val">${comp.passivePerception} / ${comp.passiveInvestigation}</span></div>
    `;

    // Barra de gestión de múltiples personajes inyectada automáticamente en la cabecera
    let rbar = document.getElementById("rosterBar");
    if (!rbar) {
      const hdr = document.querySelector(".app-header");
      const nav = document.getElementById("mainNav");
      if (hdr && nav) {
        rbar = document.createElement("div");
        rbar.id = "rosterBar";
        rbar.className = "roster-bar";
        hdr.insertBefore(rbar, nav);
      }
    }
    if (rbar) {
      const rSig = APP_VERSION + "|" + DATA_WARNINGS.length + "|" + roster.activeId + "|" + roster.list.map(item => {
        const d = item.data || {};
        const lv = (d.clases || []).reduce((a, c) => a + (Number(c.nivel) || 1), 0) || 1;
        const c0 = d.clases && d.clases[0] ? getClassById(d.clases[0].classId) : null;
        return `${item.id}:${d.nombre || ""}:${c0 ? c0.nombre : ""}:${lv}`;
      }).join(",");
      if (rbar.dataset.sig !== rSig) {
        rbar.dataset.sig = rSig;
        rbar.innerHTML = `
          <strong>Mis Personajes (${roster.list.length}):</strong>
          <select id="rosterSelect" onchange="switchChar(this.value)" title="Cambiar entre personajes guardados en este navegador">
            ${roster.list.map(item => {
              const d = item.data || {};
              const lv = (d.clases || []).reduce((a, c) => a + (Number(c.nivel) || 1), 0) || 1;
              const c0 = d.clases && d.clases[0] ? getClassById(d.clases[0].classId) : null;
              return `<option value="${esc(item.id)}" ${item.id === roster.activeId ? "selected" : ""}>${esc(d.nombre || "Sin nombre")} — ${esc(c0 ? c0.nombre : "Sin clase")} Nv.${lv}</option>`;
            }).join("")}
          </select>
          <button class="btn btn-sm" onclick="newCharSlot()">+ Nuevo</button>
          <button class="btn btn-sm" onclick="dupCharSlot()">Duplicar</button>
          ${roster.list.length > 1 ? `<button class="btn btn-sm btn-danger" onclick="delCharSlot()">Eliminar</button>` : ""}
          <span class="roster-meta">
            ${DATA_WARNINGS.length ? `<button type="button" class="warn-pill" onclick="openDataWarningsModal()" title="Ver avisos de integridad de datos">&#9888; ${DATA_WARNINGS.length} aviso(s) de datos</button>` : ""}
            <span class="ver-pill" title="Versión activa del motor unificado nucleo.js">${esc(MODE_LABEL)} &bull; ${esc(APP_VERSION)}</span>
          </span>
        `;
      }
    }

    document.getElementById("pillClases").textContent = comp.classEntries.length > 1 ? `${comp.classEntries.length} MC` : "1";
    document.getElementById("pillSkills").textContent = `${comp.totalSkillPicked}/${comp.totalSkillPickLimit}`;
    document.getElementById("pillAsi").textContent = comp.asiSlots.length;

    const gTab = document.getElementById("tabBtnGrimorio");
    const gPill = document.getElementById("pillSpells");
    if (comp.hasMagicAccess) {
      gTab.classList.remove("tab-muted");
      const uniqSp = new Set([
        ...(char.spells || []).map(x => x.id),
        ...(comp.autoSpells ? comp.autoSpells.active.map(x => x.sp.id) : []),
        ...(char.extraSpells || []).map(x => x.id),
        ...(char.customSpells || []).map(x => "c" + x.cid)
      ]);
      gPill.textContent = uniqSp.size;
    } else {
      gTab.classList.add("tab-muted");
      gPill.textContent = "Sin magia";
    }
  }

  // =========================================================================
  // PESTAÑA 1: ATRIBUTOS Y RAZA
  // =========================================================================
  function renderAtributosTab(comp) {
    const races = DATA.razas || [];
    const cats = [...new Set(races.map(r => r.categoria))];
    const rq = norm(UI.raceSearch).trim();
    const matchedRaces = races.filter(r => {
      if (UI.raceCatFilter && r.categoria !== UI.raceCatFilter) return false;
      if (!rq) return true;
      const hay = norm(r.nombre + " " + fixName(r.nombre) + " " + r.categoria + " " + (r.subrazas || []).map(s => s.nombre + " " + fixName(s.nombre)).join(" "));
      return hay.includes(rq);
    });
    const raceCurrentOut = !!(comp.race && !matchedRaces.some(r => r.id === comp.race.id));

    // Resultados clicables inmediatos cuando el usuario escribe en el buscador de razas
    const raceSearchHits = [];
    if (rq) {
      matchedRaces.forEach(rz => {
        const rzNameMatch = norm(rz.nombre + " " + fixName(rz.nombre) + " " + rz.categoria).includes(rq);
        const subHits = (rz.subrazas || []).map((s, idx) => ({ s, idx })).filter(({ s }) => norm(s.nombre + " " + fixName(s.nombre)).includes(rq));
        if (rzNameMatch) {
          raceSearchHits.push({ raceId: rz.id, subIdx: 0, title: fixName(rz.nombre), subLabel: (rz.subrazas && rz.subrazas.length) ? `${rz.subrazas.length} subrazas` : "", cat: rz.categoria, isCurrent: rz.id === char.razaId });
        }
        subHits.forEach(({ s, idx }) => {
          raceSearchHits.push({ raceId: rz.id, subIdx: idx, title: `${fixName(rz.nombre)} — ${fixName(s.nombre)}`, subLabel: s.aumento_caracteristicas || "", cat: rz.categoria, isCurrent: rz.id === char.razaId && Number(char.subrazaIdx) === idx });
        });
      });
    }

    const r = comp.race, sr = comp.subrace;
    const isPb = char.statMethod === "pointbuy";
    const isStd = char.statMethod === "standard";
    const pbLeft = 27 - comp.pointBuyUsed;
    const sv = comp.stdValidation;

    let stdBanner = "";
    if (isStd) {
      const chips = STANDARD_ARRAY.map(n => {
        const c = sv.counts[n] || 0;
        const cls = c === 1 ? "ok" : c > 1 ? "dup" : "miss";
        const lbl = c > 1 ? `${n} (×${c})` : String(n);
        return `<span class="std-chip ${cls}">${lbl}</span>`;
      }).join("");
      if (sv.ok) {
        stdBanner = `
          <div class="callout callout-ok" style="margin-top:0;margin-bottom:10px;">
            <strong>&#10004; Arreglo Estándar válido:</strong> los 6 números base (15, 14, 13, 12, 10, 8) están asignados correctamente sin repetirse.
            <div class="std-chips">${chips}</div>
          </div>`;
      } else {
        const msgs = [];
        if (sv.missing.length) msgs.push(`Faltan por asignar: <strong>${sv.missing.join(", ")}</strong>`);
        if (sv.duplicates.length) msgs.push(`Repetidos: <strong>${sv.duplicates.join(", ")}</strong>`);
        if (sv.invalid.length) msgs.push(`Fuera del arreglo estándar: <strong>${sv.invalid.join(", ")}</strong>`);
        stdBanner = `
          <div class="callout callout-err" style="margin-top:0;margin-bottom:10px;">
            <strong>&#9888; Arreglo Estándar incompleto o repetido:</strong> ${msgs.join(" &bull; ")}.
            <div class="std-chips">${chips}</div>
          </div>`;
      }
    }

    return `
      <div class="grid-2">
        <!-- PUNTUACIONES DE CARACTERÍSTICA -->
        <div class="panel">
          <div class="panel-head">
            <h2>Puntuaciones de Característica</h2>
            <span class="tag tag-accent">${isStd ? (sv.ok ? "Estándar OK" : "Revisar Estándar") : isPb ? `Puntos restantes: ${pbLeft}/27` : char.statMethod === "roll" ? "Tirada 4d6k3" : "Manual"}</span>
          </div>
          <div class="panel-body">
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:10px;">
              <label style="font-weight:700;font-size:12px;">Método:</label>
              <select onchange="setStatMethod(this.value)">
                <option value="standard" ${isStd?"selected":""}>Arreglo Estándar (15, 14, 13, 12, 10, 8)</option>
                <option value="pointbuy" ${isPb?"selected":""}>Compra de Puntos (27 pts)</option>
                <option value="roll" ${char.statMethod==="roll"?"selected":""}>Tirada de Dados (4d6 descarta menor)</option>
                <option value="manual" ${char.statMethod==="manual"?"selected":""}>Manual / Libre</option>
              </select>
              ${isStd ? `<button class="btn btn-sm" onclick="applyStandardArray()">Restablecer orden</button>` : ""}
              ${isPb ? `<button class="btn btn-sm" onclick="resetPointBuy()">Reiniciar a 8</button>` : ""}
              ${char.statMethod === "roll" ? `<button class="btn btn-primary btn-sm" onclick="roll4d6Stats()">Tirar 4d6 (×6)</button>` : ""}
            </div>

            ${stdBanner}

            ${isPb && pbLeft < 0 ? `<div class="callout callout-err" style="margin-top:0;margin-bottom:10px;">Has gastado ${comp.pointBuyUsed} puntos (el límite de Compra de Puntos es 27).</div>` : ""}

            ${char.statMethod === "roll" && char.rolledPool.length ? `
              <div class="callout" style="margin-top:0;margin-bottom:10px;">
                <strong>Tiradas obtenidas:</strong>
                ${char.rolledPool.map(rObj => `<span class="tag tag-accent">${rObj.total} <small>(${rObj.dice.join(",")})</small></span>`).join("")}
                <button class="btn btn-sm" style="margin-left:6px;" onclick="autoAssignRolled()">Auto-asignar</button>
              </div>
            ` : ""}

            <table class="stat-table">
              <thead>
                <tr>
                  <th>Carac.</th>
                  <th>Base</th>
                  ${!isStd ? `<th>Ajuste</th>` : ""}
                  <th>Bonos</th>
                  <th>Total</th>
                  <th>Mod.</th>
                  <th>Salv.</th>
                </tr>
              </thead>
              <tbody>
                ${STATS.map(s => {
                  const base = Number(char.baseStats[s.key]) || 8;
                  const b = comp.totalBonuses[s.key];
                  const tot = comp.totals[s.key];
                  const m = comp.mods[s.key];
                  const svRow = comp.saves[s.key];
                  const nextCost = isPb && base < 15 ? (POINT_BUY_COST[base + 1] - POINT_BUY_COST[base]) : 0;
                  const canPlus = isPb ? (base < 15 && pbLeft >= nextCost) : (base < 20);
                  const canMinus = base > (isPb ? 8 : 3);
                  const isDupStd = isStd && ((sv.counts[base] || 0) > 1 || !STANDARD_ARRAY.includes(base));
                  return `
                    <tr>
                      <td class="stat-code" title="${s.name}">${s.key}</td>
                      <td>
                        ${isStd ? `
                          <select onchange="setBaseStat('${s.key}', this.value)" style="font-weight:700;${isDupStd ? 'border-color:var(--err);background:var(--err-soft);color:var(--err);' : ''}">
                            ${!STANDARD_ARRAY.includes(base) ? `<option value="${base}" selected>${base} (inválido)</option>` : ""}
                            ${STANDARD_ARRAY.map(n => `<option value="${n}" ${base===n?"selected":""}>${n}</option>`).join("")}
                          </select>
                        ` : isPb ? `<strong>${base}</strong>`
                          : `<input type="number" min="3" max="20" value="${base}" style="width:56px;text-align:center;font-weight:700;" onchange="setBaseStat('${s.key}', this.value)">`
                        }
                      </td>
                      ${!isStd ? `
                        <td>
                          <div style="display:inline-flex;gap:4px;">
                            <button class="step-btn" onclick="stepStat('${s.key}', -1)" ${canMinus ? "" : "disabled"}>&minus;</button>
                            <button class="step-btn" onclick="stepStat('${s.key}', 1)" ${canPlus ? "" : "disabled"} title="${isPb && nextCost ? 'Coste: '+nextCost+' pt(s)' : 'Subir'}">+</button>
                          </div>
                        </td>
                      ` : ""}
                      <td style="font-weight:700;color:var(--gold);">${b ? fmtMod(b) : "0"}</td>
                      <td style="font-weight:800;font-size:14.5px;">${tot}</td>
                      <td><span class="stat-mod-pill">${fmtMod(m)}</span></td>
                      <td style="font-weight:${svRow.prof?'800':'500'};color:${svRow.prof?'var(--accent)':'inherit'};">
                        ${svRow.prof ? "&#9679; " : "&#9675; "}${fmtMod(svRow.val)}
                      </td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>

            <div class="derived-grid">
              <div class="derived-box"><div class="lbl">Puntos de Golpe</div><div class="val">${comp.maxHp} PG</div><div class="sub">Dados: ${comp.hitDiceStr}</div></div>
              <div class="derived-box"><div class="lbl">Clase Armadura</div><div class="val">${comp.ac}</div><div class="sub">${esc(comp.acFormula)}</div></div>
              <div class="derived-box"><div class="lbl">Iniciativa</div><div class="val">${fmtMod(comp.init)}</div><div class="sub">DES + bonos</div></div>
              <div class="derived-box"><div class="lbl">Velocidad</div><div class="val">${comp.speed} pies</div><div class="sub">${(comp.speed * 0.3).toFixed(1)} m / turno</div></div>
            </div>

            <div class="callout" style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
              <strong>Cálculo de PG:</strong>
              <select onchange="setHpMethod(this.value)">
                <option value="average" ${char.hpMethod==="average"?"selected":""}>Oficial (Máx. N1 + Promedio)</option>
                <option value="max" ${char.hpMethod==="max"?"selected":""}>Máximo en todos los niveles</option>
                <option value="manual" ${char.hpMethod==="manual"?"selected":""}>Manual / Tirados (sin CON)</option>
              </select>
              ${char.hpMethod === "manual" ? `<label>Base tirada: <input type="number" style="width:64px;" value="${char.hpManualBase}" onchange="charSet('hpManualBase', Number(this.value))"></label>` : ""}
              <label>Bono extra PG: <input type="number" style="width:58px;" value="${char.hpBonusExtra}" onchange="charSet('hpBonusExtra', Number(this.value))"></label>
            </div>
          </div>
        </div>

        <!-- RAZA Y SUBRAZA -->
        <div class="panel">
          <div class="panel-head">
            <h2>Raza, Subraza y Linaje</h2>
            <button class="btn btn-sm" onclick="openRaceDetail()" ${r ? "" : "disabled"}>Leer ficha completa</button>
          </div>
          <div class="panel-body">
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;align-items:center;">
              <input type="text" id="raceSearch" style="flex:1;min-width:150px;" placeholder="Buscar raza o subraza (Enter para elegir)..." value="${esc(UI.raceSearch)}">
              ${rq ? `<button class="btn btn-sm" onclick="clearRaceSearch()" title="Limpiar búsqueda">&#10005;</button>` : ""}
              <select onchange="UI_set('raceCatFilter', this.value)">
                <option value="">Todas las categorías (${races.length})</option>
                ${cats.map(c => `<option value="${esc(c)}" ${UI.raceCatFilter===c?"selected":""}>${esc(c)}</option>`).join("")}
              </select>
            </div>

            ${rq ? `
              <div class="race-results-box" data-scroll-key="race-results">
                ${raceSearchHits.length === 0
                  ? `<div style="padding:10px 12px;font-size:12px;color:var(--ink-muted);">Sin razas ni subrazas que coincidan con <strong>"${esc(UI.raceSearch)}"</strong>.</div>`
                  : raceSearchHits.slice(0, 40).map((hit, idx) => `
                    <button type="button" class="race-result-item ${hit.isCurrent ? "active" : ""}" data-race-hit="${idx}" data-race-id="${hit.raceId}" data-sub-idx="${hit.subIdx}" onclick="pickRaceResult(${hit.raceId}, ${hit.subIdx})">
                      <span><strong>${esc(hit.title)}</strong>${hit.subLabel ? ` <small style="color:var(--ink-muted);">(${esc(hit.subLabel)})</small>` : ""}</span>
                      <span class="tag" style="font-size:10px;flex-shrink:0;">${esc(hit.cat)}</span>
                    </button>`).join("")}
              </div>` : ""}

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;">
              <div>
                <label style="display:block;font-size:11.5px;font-weight:700;margin-bottom:3px;">Raza${(rq || UI.raceCatFilter) ? ` (${matchedRaces.length} de ${races.length})` : ""}:</label>
                <select style="width:100%;" onchange="selectRace(this.value)">
                  <option value="" ${!char.razaId?"selected":""}>-- Seleccionar Raza --</option>
                  ${matchedRaces.map(rz => `<option value="${rz.id}" ${rz.id===Number(char.razaId)?"selected":""}>${esc(fixName(rz.nombre))} [${esc(rz.categoria)}]</option>`).join("")}
                  ${raceCurrentOut ? `<optgroup label="Selección actual (fuera del filtro)"><option value="${comp.race.id}" selected>${esc(fixName(comp.race.nombre))} [${esc(comp.race.categoria)}]</option></optgroup>` : ""}
                </select>
              </div>
              <div>
                <label style="display:block;font-size:11.5px;font-weight:700;margin-bottom:3px;">Subraza / Variante:</label>
                ${r && r.subrazas && r.subrazas.length
                  ? `<select style="width:100%;" onchange="charSet('subrazaIdx', Number(this.value))">
                      ${r.subrazas.map((s, i) => `<option value="${i}" ${i===Number(char.subrazaIdx)?"selected":""}>${esc(fixName(s.nombre))} (${esc(s.aumento_caracteristicas)})</option>`).join("")}
                     </select>`
                  : `<input type="text" value="Sin subrazas" disabled style="width:100%;opacity:.65;">`
                }
              </div>
            </div>

            <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin-bottom:8px;">
              <label style="display:inline-flex;align-items:center;gap:5px;font-size:12.5px;cursor:pointer;">
                <input type="checkbox" ${char.usarTashaFlex?"checked":""} onchange="charSet('usarTashaFlex', this.checked)">
                <strong>Regla flexible de Tasha (+2/+1 o +1/+1/+1)</strong>
              </label>
              ${r && r.tamano === "Pequeño o Mediano" ? `
                <label style="font-size:12.5px;">Tamaño:
                  <select onchange="charSet('tamanoElegido', this.value)">
                    <option value="Mediano" ${char.tamanoElegido==="Mediano"?"selected":""}>Mediano</option>
                    <option value="Pequeño" ${char.tamanoElegido==="Pequeño"?"selected":""}>Pequeño</option>
                  </select>
                </label>
              ` : ""}
            </div>


            ${r && r.id === 6 ? (function() {
              const grp = getDragonGroup(sr && sr.nombre);
              const list = DRAGON_ANCESTRIES[grp] || DRAGON_ANCESTRIES.phb;
              const da = comp.dragonAncestryObj || list[0];
              const isFiz = grp !== "phb";
              const breathDc = 8 + comp.mods.CON + comp.profBonus;
              const die = isFiz
                ? (comp.totalLevel >= 17 ? "4d10" : comp.totalLevel >= 11 ? "3d10" : comp.totalLevel >= 5 ? "2d10" : "1d10")
                : (comp.totalLevel >= 16 ? "5d6" : comp.totalLevel >= 11 ? "4d6" : comp.totalLevel >= 6 ? "3d6" : "2d6");
              const isWild = sr && (norm(sr.nombre).includes("sangre") || norm(sr.nombre).includes("ravenite"));
              return `
                <div class="callout callout-accent" style="margin-bottom:10px;">
                  <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:space-between;">
                    <label style="font-weight:700;font-size:12px;">Ascendencia Dracónida (${grp === "cromatico" ? "Cromática" : grp === "gematico" ? "Gemática" : grp === "metalico" ? "Metálica" : "Clásica"}):</label>
                    <select onchange="charSet('dragonAncestry', this.value)" style="min-width:210px;font-weight:700;">
                      ${list.map(x => `<option value="${esc(x.id)}" ${da.id===x.id?"selected":""}>Dragón ${esc(x.id)} — ${esc(x.dmg)} (${esc(x.area)}, TS ${x.save})</option>`).join("")}
                    </select>
                  </div>
                  <div style="margin-top:6px;font-size:11.5px;display:flex;gap:6px;flex-wrap:wrap;">
                    <span class="tag tag-accent">Aliento: ${die} ${esc(da.dmg)}</span>
                    <span class="tag">${esc(da.area)} &bull; TS ${da.save} CD ${breathDc}</span>
                    <span class="tag tag-gold">${isFiz ? comp.profBonus + " usos / descanso largo" : "1 uso / descanso corto o largo"}</span>
                    ${!isWild ? `<span class="tag tag-ok">Resistencia: ${esc(da.dmg)}</span>` : `<span class="tag">Sin resistencia (reemplazada por rasgo Wildemount)</span>`}
                  </div>
                </div>`;
            })() : ""}


            ${r && r.id === 1 ? `
              <div class="callout callout-accent" style="margin-bottom:10px;display:flex;gap:12px;flex-wrap:wrap;align-items:center;">
                <strong style="font-size:12px;">Rasgo Variable (Linaje Customizado):</strong>
                <label style="font-size:12px;cursor:pointer;"><input type="radio" name="clTrait" ${char.customLineageTrait!=="skill"?"checked":""} onchange="charSet('customLineageTrait','darkvision')"> Visión en la oscuridad (60 pies)</label>
                <label style="font-size:12px;cursor:pointer;"><input type="radio" name="clTrait" ${char.customLineageTrait==="skill"?"checked":""} onchange="charSet('customLineageTrait','skill')"> Competencia en 1 habilidad (+1 cupo)</label>
              </div>
            ` : ""}

            ${r && r.id === 8 && sr && sr.nombre === "Semielfo Variante (Herencia Élfica)" ? `
              <div class="callout callout-accent" style="margin-bottom:10px;">
                <label style="font-weight:700;font-size:12px;display:block;margin-bottom:4px;">Herencia Élfica (reemplaza Versatilidad en Habilidades):</label>
                <select style="width:100%;" onchange="charSet('halfElfHeritage', this.value)">
                  ${HALFELF_HERITAGES.map(h => `<option value="${h.id}" ${char.halfElfHeritage===h.id?"selected":""}>${esc(h.name)}</option>`).join("")}
                </select>
              </div>
            ` : ""}

            ${r && r.id === 10 && sr && sr.nombre.includes("Salvaje") ? `
              <div class="callout callout-accent" style="margin-bottom:10px;">
                <label style="font-weight:700;font-size:12px;display:block;margin-bottom:4px;">Variante de Tiefling (mutuamente excluyentes):</label>
                <select style="width:100%;" onchange="charSet('tieflingVariant', this.value)">
                  ${TIEFLING_VARIANTS.map(v => `<option value="${v.id}" ${char.tieflingVariant===v.id?"selected":""}>${esc(v.name)}</option>`).join("")}
                </select>
              </div>
            ` : ""}

            ${(r && r.id === 41) || (r && r.id === 3 && sr && sr.nombre.includes("Eladrín")) ? `
              <div class="callout callout-accent" style="margin-bottom:10px;display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:space-between;">
                <label style="font-weight:700;font-size:12px;">Estación del Eladrín (cambiable tras descanso largo):</label>
                <select onchange="charSet('eladrinSeason', this.value)" style="min-width:170px;font-weight:700;">
                  ${ELADRIN_SEASONS.map(s => `<option value="${s.id}" ${char.eladrinSeason===s.id?"selected":""}>Estación: ${s.id}</option>`).join("")}
                </select>
              </div>
            ` : ""}

            ${r && r.id === 38 ? `
              <div class="callout callout-accent" style="margin-bottom:10px;display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:space-between;">
                <label style="font-weight:700;font-size:12px;">Tipo de Transformación (Cambiaformas / Shifter):</label>
                <select onchange="charSet('shifterForm', this.value)" style="min-width:190px;font-weight:700;">
                  ${SHIFTER_FORMS.map(s => `<option value="${s.id}" ${char.shifterForm===s.id?"selected":""}>${s.id}</option>`).join("")}
                </select>
              </div>
            ` : ""}

            ${r && r.id === 69 ? `
              <div class="callout callout-accent" style="margin-bottom:10px;">
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                  <div>
                    <label style="font-weight:700;font-size:11.5px;display:block;margin-bottom:3px;">Mejora Animal (Nivel 1):</label>
                    <select style="width:100%;" onchange="charSet('simic1', this.value)">
                      ${SIMIC_LVL1.map(x => `<option value="${x.id}" ${char.simic1===x.id?"selected":""}>${esc(x.name)}</option>`).join("")}
                    </select>
                  </div>
                  <div>
                    <label style="font-weight:700;font-size:11.5px;display:block;margin-bottom:3px;">Mejora Animal (Nivel 5+):</label>
                    <select style="width:100%;" onchange="charSet('simic5', this.value)" ${comp.totalLevel < 5 ? "disabled" : ""}>
                      ${SIMIC_LVL5.map(x => `<option value="${x.id}" ${char.simic5===x.id?"selected":""}>${esc(x.name)}${comp.totalLevel < 5 ? " (desbloquea Nv. 5)" : ""}</option>`).join("")}
                    </select>
                  </div>
                </div>
              </div>
            ` : ""}

            ${comp.needsFlex ? `
              <div class="callout callout-accent" style="margin-bottom:10px;">
                <div style="font-weight:700;margin-bottom:6px;">Bonos raciales flexibles (${esc(comp.flexSpec)}):</div>
                ${comp.flexSpec === "+2/+1 o +1/+1/+1" ? `
                  <div style="margin-bottom:6px;">
                    <label style="margin-right:12px;"><input type="radio" name="flexMode" value="2-1" ${char.flexMode!=="1-1-1"?"checked":""} onchange="charSet('flexMode','2-1')"> +2 y +1</label>
                    <label><input type="radio" name="flexMode" value="1-1-1" ${char.flexMode==="1-1-1"?"checked":""} onchange="charSet('flexMode','1-1-1')"> +1, +1 y +1</label>
                  </div>
                ` : ""}
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  ${renderFlexPickSelect(0, (comp.flexSpec==="+2" || comp.flexSpec==="+2/+1" || (comp.flexSpec==="+2/+1 o +1/+1/+1" && char.flexMode!=="1-1-1")) ? "+2" : "+1")}
                  ${(comp.flexSpec !== "+2" && comp.flexSpec !== "+1") ? renderFlexPickSelect(1, "+1") : ""}
                  ${(comp.flexSpec === "+2/+1 o +1/+1/+1" && char.flexMode === "1-1-1") ? renderFlexPickSelect(2, "+1") : ""}
                </div>
              </div>
            ` : ""}

            ${r ? `
              <div class="callout">
                <div style="margin-bottom:6px;">
                  <span class="tag tag-accent">${esc(r.categoria)}</span>
                  <span class="tag">${esc(r.tipo)}</span>
                  <span class="tag">Tamaño: ${esc(r.tamano === "Pequeño o Mediano" ? char.tamanoElegido : r.tamano)}</span>
                  <span class="tag">${esc(r.velocidad)}</span>
                  ${comp.rRules.fixedSkills.length ? `<span class="tag tag-ok">Habilidad racial: ${esc(comp.rRules.fixedSkills.join(", "))}</span>` : ""}
                  ${comp.rRules.skillPools.length ? `<span class="tag tag-gold">+${comp.rRules.skillPools.reduce((a,p)=>a+p.count,0)} habilidad(es) a elegir</span>` : ""}
                  ${comp.rRules.innateMagic ? `<span class="tag tag-accent">${esc(comp.rRules.innateMagicLabel)}</span>` : ""}
                </div>
                <div data-scroll-key="race-desc" style="font-size:12px;color:var(--ink-muted);max-height:220px;overflow-y:auto;">
                  ${(function() {
                    const trs = raceTraits(r, sr && sr.nombre, comp);
                    return trs.length
                      ? trs.map(t => `<p style="margin:0 0 6px;"><strong>${esc(t.name)}:</strong> ${boldMech(esc(t.desc))}</p>`).join("")
                      : formatSnippet(r.descripcion, 950);
                  })()}
                </div>
              </div>
            ` : `<div class="callout" style="color:var(--ink-muted);">Selecciona una <strong>Raza</strong> arriba (o escríbela en el buscador) para aplicar sus bonos de característica, velocidad, idiomas y rasgos.</div>`}
          </div>
        </div>
      </div>
    `;
  }

  function renderFlexPickSelect(idx, label) {
    const cur = (char.flexPicks && char.flexPicks[idx]) || STATS[idx].key;
    return `<label style="font-weight:700;">${label}: <select onchange="setFlexPick(${idx}, this.value)">${STATS.map(s => `<option value="${s.key}" ${cur===s.key?"selected":""}>${s.key} (${s.name})</option>`).join("")}</select></label>`;
  }

  // =========================================================================
  // PESTAÑA 2: CLASES Y MULTICLASE
  // =========================================================================
  // =========================================================================
  // BLOQUEOS: multiclase, mejoras de característica, dotes y hechizos
  // =========================================================================
  function mcReqText(cn) { return (MC_REQS[cn] || []).map(r => r.any ? r.any.join(" o ") + " " + r.min : r.stat + " " + r.min).join(" y "); }
  function mcReqOk(cn, totals) { return (MC_REQS[cn] || []).every(r => r.any ? r.any.some(s => totals[s] >= r.min) : totals[r.stat] >= r.min); }
  function classLockReason(idx, classId, comp) {
    const cl = getClassById(classId); if (!cl) return "";
    if (cl.permite_multiclase === false && (idx > 0 || char.clases.length > 1)) return "el Novice no puede multiclasear";
    if (char.clases.some((x, j) => j !== idx && Number(x.classId) === Number(classId))) return "ya la tienes";
    if (idx > 0 && Number(char.clases[idx].classId) !== Number(classId) && !mcReqOk(cl.nombre, comp.totals)) return "requiere " + mcReqText(cl.nombre);
    return "";
  }
  function firstEligibleClass(comp) {
    if (comp.classEntries.some(ce => ce.cl.permite_multiclase === false)) return null;
    const used = new Set(char.clases.map(c => Number(c.classId)));
    return (DATA.clases || []).find(c => c.permite_multiclase !== false && !used.has(c.id) && mcReqOk(c.nombre, comp.totals)) || null;
  }
  function asiStatOptions(ch, field, comp) {
    const other = field === "stat1" ? ch.stat2 : ch.stat1, two = ch.asiMode === "1-1", need = two ? 1 : 2;
    return STATS.map(s => {
      const cur = ch[field] === s.key, full = !cur && comp.totals[s.key] > 20 - need, dup = two && other === s.key, dis = full || dup;
      return `<option value="${s.key}" ${cur ? "selected" : ""} ${dis ? "disabled" : ""}>${dis ? "🔒 " : ""}${s.key} (${s.name})${full ? " — llegaría a más de 20" : dup ? " — ya elegida" : ""}</option>`;
    }).join("");
  }
  function raceReqCheck(t, comp, original) {
    const TOK = ["draconido", "elfo", "enano", "gnomo", "mediano", "semielfo", "semiorco", "tiefling", "humano"];
    const mentioned = TOK.filter(k => new RegExp("\\b" + k + "\\b").test(t)), wantsSmall = /raza pequena/.test(t);
    if (!mentioned.length && !wantsSmall) return { ok: true };
    const rn = norm((comp.race && comp.race.nombre) || ""), sn = norm((comp.subrace && comp.subrace.nombre) || ""), ts = norm((comp.race && comp.race.tamano) || "");
    const isSmall = /^pequeno/.test(ts) && !/ o /.test(ts) || (/ o /.test(ts) && /peque/.test(norm(char.tamanoElegido || "")));
    let ok = mentioned.some(k => rn === k || rn.startsWith(k + " "));
    const sub = t.match(/elfo \((alto|bosque|drow)\)/);
    if (ok && sub) ok = (sub[1] === "alto" && /alto/.test(sn)) || (sub[1] === "bosque" && /bosque/.test(sn)) || (sub[1] === "drow" && /drow|oscuro/.test(sn));
    if (!ok && wantsSmall && isSmall) ok = true;
    return ok ? { ok: true } : { ok: false, why: "requiere: " + String(original || "").replace(/\.$/, "") };
  }
  function featReq(d, comp) {
    const t = norm(d.requisito || ""); if (!t) return { ok: true };
    const SK = { fuerza: "FUE", destreza: "DES", constitucion: "CON", inteligencia: "INT", sabiduria: "SAB", carisma: "CAR" };
    const statNames = [...t.matchAll(/fuerza|destreza|constitucion|inteligencia|sabiduria|carisma/g)].map(m => m[0]), statNum = (t.match(/(\d+)/) || [])[1];
    if (statNames.length && statNum) {
      const oks = statNames.map(nm => comp.totals[SK[nm]] >= Number(statNum)), or = / o /.test(t.replace(/o superior/g, ""));
      if (!(or ? oks.some(x => x) : oks.every(x => x))) return { ok: false, why: "característica insuficiente" };
    }
    const rr = raceReqCheck(t, comp, d.requisito); if (!rr.ok) return rr;
    if (/arma marcial/.test(t)) {
      const wl = norm((comp.weaponsList || []).join(" ; ")), martial = ((DATA.equipo && DATA.equipo.armas) || []).filter(w => /marcial/i.test(w.categoria || ""));
      if (!(/marcial/.test(wl) || martial.some(w => wl.includes(norm(w.nombre))))) return { ok: false, why: "sin competencia con un arma marcial" };
    }
    const am = t.match(/armadura (ligera|media|pesada)/);
    if (am && ![...comp.perms.armors].some(a => norm(a).includes(am[1]))) return { ok: false, why: "sin competencia con armadura " + am[1] };
    if (!am && /(lanzar|conjuro|hechizo|magia de pacto)/.test(t) && !comp.hasMagicAccess) return { ok: false, why: "requiere poder lanzar conjuros" };
    return { ok: true };
  }
  function featOptions(ch, i, comp) {
    return (DATA.dotes || []).map(d => {
      const cur = Number(ch.doteId) === d.id;
      const dup = !cur && char.asiChoices.some((x, j) => j !== i && x.tipo === "dote" && Number(x.doteId) === d.id);
      const rq = cur ? { ok: true } : featReq(d, comp), dis = dup || !rq.ok;
      return `<option value="${d.id}" ${cur ? "selected" : ""} ${dis ? "disabled" : ""}>${dis ? "🔒 " : ""}${esc(fixName(d.nombre))} [${esc(d.tipo)}]${dup ? " — ya elegida" : !rq.ok ? " — " + rq.why : d.requisito ? " — Req: " + esc(d.requisito) : ""}</option>`;
    }).join("");
  }
  // --- Hechizos: cupos por lanzador (Lista 1: Clase con libro de Mago / preparados / conocidos) ---
  function casterCaps(comp) {
    return comp.casters.map(c => {
      const m = String(c.knownOrPrep || "").match(/(\d+)\s*$/);
      const isWizard = c.clase === "Mago";
      const bookCap = isWizard ? (6 + Math.max(0, c.nivel - 1) * 2) : 0;
      return { c, isWizard, bookCap, prep: /^Preparados/.test(c.knownOrPrep || ""), cap: m ? Number(m[1]) : 0, cant: Number(c.cantrips) || 0, uC: 0, uS: 0, uP: 0 };
    });
  }
  function capSupports(cp, sp) {
    if (sp.custom) return sp.nivel <= cp.c.maxSpellLvl;
    if (sp.subclase_exclusiva) return !!(cp.c.extraSpellIds && cp.c.extraSpellIds.includes(sp.id));
    if (cp.c.extraSpellIds && cp.c.extraSpellIds.includes(sp.id)) return true;
    return sp.nivel <= cp.c.maxSpellLvl && (sp.clases || []).some(k => cp.c.spellListKeys.includes(k));
  }
  function spellAssign(comp, list) {
    const caps = casterCaps(comp), over = [], free = [];
    const order = [...list].sort((a, b) => caps.filter(c => capSupports(c, a.sp)).length - caps.filter(c => capSupports(c, b.sp)).length);
    order.forEach(it => {
      const cands = caps.filter(c => capSupports(c, it.sp));
      if (!cands.length || (it.sp.custom && it.sp.cuenta === false)) { it.owner = null; free.push(it); return; }
      if (it.sp.custom) { const f = cands[0]; if (it.sp.nivel === 0) f.uC++; else { f.uS++; if (f.prep && it.prepared) f.uP++; } it.owner = f; return; }
      const freeOwner = cands.find(c => c.c.freeSpellIds && c.c.freeSpellIds.includes(it.sp.id));
      if (freeOwner) { it.owner = freeOwner; return; }
      const arc = it.sp.nivel >= 6 ? cands.find(c => c.c.clase === "Brujo") : null;
      if (arc) { it.owner = arc; return; } // Arcano Místico: no cuenta contra los conjuros conocidos
      const fits = cands.find(c => {
        if (it.sp.nivel === 0) return c.uC < c.cant;
        if (c.isWizard) return c.uS < c.bookCap;
        if (c.prep) return true;
        return c.uS < c.cap;
      });
      if (!fits) { it.owner = null; over.push(it); return; }
      if (it.sp.nivel === 0) fits.uC++; else { fits.uS++; if (fits.prep && it.prepared) fits.uP++; }
      it.owner = fits;
    });
    return { caps, over, free };
  }
  function currentSpellList() {
    const base = (char.spells || []).map(e => ({ sp: (DATA.hechizos || []).find(x => x.id === e.id), prepared: !!e.prepared, id: e.id })).filter(x => x.sp);
    const cu = (char.customSpells || []).map(c => { const sp = customToSpell(c); return { sp, prepared: !!c.prepared, id: sp.id }; });
    return base.concat(cu);
  }
  function spellLock(sp, comp) {
    if (!comp.casters.length) return { ok: true };
    const caps = casterCaps(comp);
    if (!caps.some(c => capSupports(c, sp))) {
      const lvlBad = caps.some(c => (sp.clases || []).some(k => c.c.spellListKeys.includes(k)) && sp.nivel > c.c.maxSpellLvl);
      return { ok: false, why: lvlBad ? "Nivel de hechizo aún no disponible por nivel de clase (usa «Hechizos Adicionales» si viene de un objeto/pergamino)" : "No está en la lista de tus clases (usa «Hechizos Adicionales» abajo si viene de raza, dote, pergamino u objeto)" };
    }
    const r = spellAssign(comp, [...currentSpellList(), { sp, prepared: true, id: sp.id }]);
    if (r.over.length) {
      const wizOnly = caps.some(c => c.isWizard && capSupports(c, sp));
      if (sp.nivel === 0) return { ok: false, why: "Cupo de trucos de clase lleno (usa «Hechizos Adicionales» si obtienes trucos extra)" };
      if (wizOnly) return { ok: false, why: "Libro base de Mago lleno por nivel (si copiaste un pergamino, agrégalo en «Hechizos Adicionales» abajo)" };
      return { ok: false, why: "Cupo de hechizos conocidos lleno (usa «Hechizos Adicionales» abajo para conjuros extra de campaña)" };
    }
    return { ok: true };
  }
  function spellCountersHTML(comp) {
    if (!comp.casters.length) return "";
    const a = spellAssign(comp, currentSpellList());
    const alerts = [];
    const pills = a.caps.map(c => {
      const cantFull = c.cant > 0 && c.uC >= c.cant;
      const prepFull = c.prep && c.uP >= c.cap;
      const knownFull = !c.prep && c.uS >= c.cap;
      const bookFull = c.isWizard && c.uS >= c.bookCap;
      if (cantFull) alerts.push(`<strong>${esc(c.c.clase)}:</strong> límite de <strong>trucos (${c.uC}/${c.cant})</strong> alcanzado.`);
      if (bookFull) alerts.push(`<strong>${esc(c.c.clase)}:</strong> límite del <strong>libro base por nivel (${c.uS}/${c.bookCap})</strong> alcanzado — agrega pergaminos copiados en <em>Hechizos Adicionales</em> abajo.`);
      if (prepFull) alerts.push(`<strong>${esc(c.c.clase)}:</strong> límite de <strong>conjuros preparados hoy (${c.uP}/${c.cap})</strong> alcanzado — desmarca uno para preparar otro, o usa <em>Hechizos Adicionales</em> si un objeto/bendición lo otorga gratis.`);
      if (knownFull) alerts.push(`<strong>${esc(c.c.clase)}:</strong> límite de <strong>conjuros conocidos (${c.uS}/${c.cap})</strong> alcanzado — usa <em>Hechizos Adicionales</em> abajo para conjuros extra.`);
      return `
        <div class="callout" style="margin:0;padding:6px 10px;font-size:12px;">
          <strong>${esc(c.c.clase)}</strong>:
          ${c.cant > 0 ? `Trucos <strong style="color:${c.uC > c.cant ? "var(--err)" : cantFull ? "var(--ok)" : "inherit"};">${c.uC}/${c.cant}</strong> &bull; ` : ""}
          ${c.isWizard
            ? `Libro base <strong style="color:${c.uS > c.bookCap ? "var(--err)" : bookFull ? "var(--ok)" : "inherit"};">${c.uS}/${c.bookCap}</strong> &bull; Preparados hoy <strong style="color:${c.uP > c.cap ? "var(--err)" : prepFull ? "var(--ok)" : "inherit"};">${c.uP}/${c.cap}</strong>`
            : c.prep
              ? `En lista ${c.uS} &bull; Preparados hoy <strong style="color:${c.uP > c.cap ? "var(--err)" : prepFull ? "var(--ok)" : "inherit"};">${c.uP}/${c.cap}</strong>`
              : `Conocidos <strong style="color:${c.uS > c.cap ? "var(--err)" : knownFull ? "var(--ok)" : "inherit"};">${c.uS}/${c.cap}</strong>`}
        </div>`;
    }).join("");
    const anyOver = a.caps.some(c => (c.cant > 0 && c.uC > c.cant) || (c.isWizard && c.uS > c.bookCap) || (c.prep && c.uP > c.cap) || (!c.prep && c.uS > c.cap));
    return `
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">${pills}</div>
      ${alerts.length ? `<div class="spell-limit-banner ${anyOver ? "over" : "full"}">${alerts.join("<br>")}</div>` : ""}`;
  }
  function preparedLocked(id, comp) {
    const list = currentSpellList(), r = spellAssign(comp, list), it = list.find(x => x.id === id);
    if (!it || !it.owner || !it.owner.prep || it.prepared) return false;
    return it.owner.uP >= it.owner.cap;
  }


  function renderSuperNovicePanel(comp) {
    const ns = comp.novState;
    if (!ns) return "";
    if (!ns.isSuper) {
      return `
        <div class="callout callout-warn" style="margin-top:10px;">
          <strong>Novice (Nivel ${ns.lvl}):</strong> El Novice no puede multiclasear. Al llegar al <strong>nivel 3</strong> y seleccionar la vocación <strong>Super Novice</strong> se desbloquean el <em>Catálogo A (Competencias)</em> y los <em>Catálogos B–D (Aprendizajes de Primer Job)</em>.
        </div>`;
    }
    const { catA, catBD, maxCatA, maxCatBD, cats, enfoque, checkBDReq } = ns;
    const fullA = catA.length >= maxCatA;
    const fullBD = catBD.length >= maxCatBD;
    const oficiosCount = catA.filter(x => x === "Oficios y Habilidades").length;

    const catAHtml = (cats.catalogo_a_competencias || []).map(item => {
      const nm = item.paquete;
      const isOficios = nm === "Oficios y Habilidades";
      const count = catA.filter(x => x === nm).length;
      const hasMed = catA.includes("Armaduras Medias");
      const reqFail = nm === "Armaduras Pesadas" && !hasMed;
      const canAdd = !reqFail && !fullA && (isOficios ? count < 2 : count < 1);
      return `
        <div class="skill-row ${count > 0 ? 'sk-prof' : canAdd ? 'sk-eligible' : 'sk-locked'}">
          <div style="min-width:0;">
            <strong style="font-size:12px;">${esc(nm)}</strong>${isOficios ? ` <span class="tag tag-gold">${count}/2</span>` : ""}
            <div style="font-size:11px;color:var(--ink-muted);">${esc(item.competencias)}${reqFail ? ' — <strong style="color:var(--err);">Requiere Armaduras Medias</strong>' : ''}</div>
          </div>
          <div style="display:flex;gap:4px;flex-shrink:0;">
            ${isOficios ? `
              <button class="step-btn" onclick="stepNoviceCatA('${esc(nm)}', -1)" ${count <= 0 ? "disabled" : ""}>&minus;</button>
              <button class="step-btn" onclick="stepNoviceCatA('${esc(nm)}', 1)" ${canAdd ? "" : "disabled"}>+</button>
            ` : `
              <input type="checkbox" ${count > 0 ? "checked" : ""} ${(!count && !canAdd) ? "disabled" : ""} onchange="toggleNoviceCatA('${esc(nm)}')">
            `}
          </div>
        </div>`;
    }).join("");

    const oficiosPickers = oficiosCount > 0 ? `
      <div class="callout" style="margin-top:8px;display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
        <strong>Reparto de Oficios y Habilidades:</strong>
        ${Array.from({ length: oficiosCount }, (_, idx) => `
          <label style="font-size:12px;">Paquete #${idx + 1}:
            <select onchange="setNoviceOficiosMode(${idx}, this.value)">
              <option value="2hab" ${ns.oficiosMode[idx]==="2hab"?"selected":""}>2 Habilidades</option>
              <option value="1hab1herr" ${ns.oficiosMode[idx]==="1hab1herr"?"selected":""}>1 Habilidad + 1 Herramienta</option>
              <option value="2herr" ${ns.oficiosMode[idx]==="2herr"?"selected":""}>2 Herramientas / Kits</option>
            </select>
          </label>
        `).join("")}
      </div>` : "";

    function renderBDCatalog(prefix, list, title) {
      return `
        <div style="margin-top:10px;">
          <h4 style="margin:0 0 6px;color:var(--accent);font-size:13px;">${esc(title)}</h4>
          <div class="skills-grid">
            ${list.map(item => {
              if (prefix === "D" && item.rasgo.startsWith("Lanzamiento de Conjuros")) {
                return SN_CAST_CLASSES.map(cln => {
                  const key = "D:Lanzamiento:" + cln;
                  const on = catBD.includes(key);
                  const canAdd = !on && !fullBD;
                  return `
                    <div class="skill-row ${on ? 'sk-prof' : canAdd ? 'sk-eligible' : 'sk-locked'}">
                      <div style="min-width:0;">
                        <strong style="font-size:12px;">Lanzamiento de Conjuros (${cln})</strong>
                        <div style="font-size:10.5px;color:var(--ink-muted);">Desbloquea lista Nv. 1–2 de ${cln} (usa INT${SN_CANTRIP_CLASSES.has(cln) ? "; otorga trucos" : "; sin trucos"}).</div>
                      </div>
                      <input type="checkbox" ${on ? "checked" : ""} ${(!on && !canAdd) ? "disabled" : ""} onchange="toggleNoviceBD('${esc(key)}')">
                    </div>`;
                }).join("");
              }
              const key = prefix + ":" + item.rasgo;
              const on = catBD.includes(key);
              const reqErr = on ? "" : checkBDReq(key, catBD);
              const canAdd = !on && !fullBD && !reqErr;
              return `
                <div class="skill-row ${on ? 'sk-prof' : canAdd ? 'sk-eligible' : 'sk-locked'}">
                  <div style="min-width:0;">
                    <strong style="font-size:12px;">${esc(item.rasgo)}</strong> <span class="tag" style="font-size:9.5px;">${esc(item.origen)}</span>
                    <div style="font-size:10.5px;color:var(--ink-muted);">${esc(item.funcionamiento)}${reqErr ? ` — <strong style="color:var(--err);">🔒 ${esc(reqErr)}</strong>` : ""}</div>
                    ${on && item.rasgo.startsWith("Defensa sin Armadura") ? `
                      <div style="margin-top:4px;font-size:11px;">
                        <label style="margin-right:8px;"><input type="radio" name="sn_unarm" ${ns.unarmoredVariant!=="monk"?"checked":""} onchange="setNoviceField('unarmoredVariant','barb')"> Bárbaro (10+DES+CON)</label>
                        <label><input type="radio" name="sn_unarm" ${ns.unarmoredVariant==="monk"?"checked":""} onchange="setNoviceField('unarmoredVariant','monk')"> Monje (10+DES+SAB)</label>
                      </div>` : ""}
                    ${on && item.rasgo.startsWith("Explorador Natural") ? `
                      <div style="margin-top:4px;font-size:11px;">
                        <label style="margin-right:8px;"><input type="radio" name="sn_expl" ${ns.explorerVariant==="tasha"?"checked":""} onchange="setNoviceField('explorerVariant','tasha')"> Astuto Tasha (+1 Pericia)</label>
                        <label><input type="radio" name="sn_expl" ${ns.explorerVariant==="phb"?"checked":""} onchange="setNoviceField('explorerVariant','phb')"> Terreno Predilecto PHB</label>
                      </div>` : ""}
                  </div>
                  <input type="checkbox" ${on ? "checked" : ""} ${(!on && !canAdd) ? "disabled" : ""} onchange="toggleNoviceBD('${esc(key)}')">
                </div>`;
            }).join("")}
          </div>
        </div>`;
    }

    return `
      <div class="panel" style="margin-top:14px;">
        <div class="panel-head">
          <h2>Vocación Super Novice — Catálogos de Aprendizaje (Nivel Efectivo = Comp. +${comp.profBonus})</h2>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <span class="tag ${fullA ? 'tag-ok' : 'tag-gold'}">Catálogo A: ${catA.length} / ${maxCatA}</span>
            <span class="tag ${fullBD ? 'tag-ok' : 'tag-gold'}">Catálogos B–D: ${catBD.length} / ${maxCatBD}</span>
          </div>
        </div>
        <div class="panel-body">
          ${ns.lvl >= 5 ? `
            <div class="callout callout-accent" style="margin-top:0;margin-bottom:10px;display:flex;gap:14px;flex-wrap:wrap;align-items:center;">
              <strong>Enfoque del Aprendiz (Nivel 5+):</strong>
              <label style="cursor:pointer;"><input type="radio" name="sn_enfoque" ${enfoque==="acero"?"checked":""} onchange="setNoviceField('enfoque','acero')"> <strong>Senda del Acero</strong> (Ataque Adicional; Tercio de Lanzador)</label>
              <label style="cursor:pointer;"><input type="radio" name="sn_enfoque" ${enfoque==="magia"?"checked":""} onchange="setNoviceField('enfoque','magia')"> <strong>Senda de la Magia</strong> (Semilanzador; +INT a daño/curación Nv. 0–2)</label>
            </div>` : `
            <div class="callout" style="margin-top:0;margin-bottom:10px;">El <strong>Enfoque del Aprendiz</strong> (Senda del Acero o Senda de la Magia) se desbloquea al alcanzar el nivel 5.</div>`}

          <h4 style="margin:0 0 6px;color:var(--accent);font-size:13px;">Catálogo A — Competencias (${catA.length} / ${maxCatA})</h4>
          <div class="skills-grid">${catAHtml}</div>
          ${oficiosPickers}

          <hr style="border:none;border-top:1px solid var(--border);margin:14px 0;">
          <div style="font-size:12px;color:var(--ink-muted);margin-bottom:4px;">
            <strong>Aprendiz de Todo (Catálogos B, C y D — ${catBD.length} / ${maxCatBD}):</strong>
            ${fullBD ? `<span style="color:var(--ok);font-weight:700;">&#128274; Límite completado. Desmarca un rasgo si quieres cambiarlo.</span>` : `Te faltan <strong>${maxCatBD - catBD.length}</strong> rasgo(s) por elegir entre pasivos, activos y mágicos.`}
          </div>
          ${renderBDCatalog("B", cats.catalogo_b_pasivos || [], "Catálogo B — Rasgos Pasivos")}
          ${renderBDCatalog("C", cats.catalogo_c_activos || [], "Catálogo C — Rasgos Activos")}
          ${renderBDCatalog("D", cats.catalogo_d_magicos || [], "Catálogo D — Rasgos Mágicos (Aptitud INT fija, solo conjuros Nv. 1–2)")}
        </div>
      </div>`;
  }


  function renderClassOptionsPanel(comp) {
    const co = comp.classOpts;
    if (!co) return "";
    const blocks = [];

    // 1. Estilos de Combate
    if (co.fightingStyleLimit > 0) {
      const picked = char.fightingStyles || [];
      const full = picked.length >= co.fightingStyleLimit;
      const list = FIGHTING_STYLES.filter(fs => co.fightingStyleAllowed.has(fs.id));
      blocks.push(`
        <div class="panel">
          <div class="panel-head">
            <h2>Estilos de Combate</h2>
            <span class="tag ${full ? 'tag-ok' : 'tag-gold'}">Elegidos: ${picked.length} / ${co.fightingStyleLimit}</span>
          </div>
          <div class="panel-body">
            <div class="opt-grid">
              ${list.map(fs => {
                const on = picked.includes(fs.id);
                const can = !on && !full;
                return `
                  <div class="skill-row ${on ? 'sk-prof' : can ? 'sk-eligible' : 'sk-locked'}">
                    <div style="min-width:0;">
                      <strong style="font-size:12px;">${esc(fs.name)}</strong>
                      <div style="font-size:10.5px;color:var(--ink-muted);">${esc(fs.desc)}</div>
                    </div>
                    <input type="checkbox" ${on ? "checked" : ""} ${(!on && !can) ? "disabled" : ""} onchange="toggleClassOpt('fightingStyles','${fs.id}')">
                  </div>`;
              }).join("")}
            </div>
          </div>
        </div>`);
    }

    // 2. Metamagia (Hechicero / Adepto Metamágico)
    if (co.metamagicLimit > 0) {
      const picked = char.metamagic || [];
      const full = picked.length >= co.metamagicLimit;
      blocks.push(`
        <div class="panel">
          <div class="panel-head">
            <h2>Opciones de Metamagia</h2>
            <span class="tag ${full ? 'tag-ok' : 'tag-gold'}">Elegidas: ${picked.length} / ${co.metamagicLimit}</span>
          </div>
          <div class="panel-body">
            <div class="opt-grid">
              ${METAMAGIC_OPTIONS.map(mm => {
                const on = picked.includes(mm.id);
                const can = !on && !full;
                return `
                  <div class="skill-row ${on ? 'sk-prof' : can ? 'sk-eligible' : 'sk-locked'}">
                    <div style="min-width:0;">
                      <strong style="font-size:12px;">${esc(mm.name)}</strong> <span class="tag tag-gold">${esc(mm.cost)}</span>
                      <div style="font-size:10.5px;color:var(--ink-muted);">${esc(mm.desc)}</div>
                    </div>
                    <input type="checkbox" ${on ? "checked" : ""} ${(!on && !can) ? "disabled" : ""} onchange="toggleClassOpt('metamagic','${mm.id}')">
                  </div>`;
              }).join("")}
            </div>
          </div>
        </div>`);
    }

    // 3. Maniobras (Maestro de Batalla / Adepto Marcial / Técnica Superior)
    if (co.maneuverLimit > 0) {
      const picked = char.maneuvers || [];
      const full = picked.length >= co.maneuverLimit;
      blocks.push(`
        <div class="panel">
          <div class="panel-head">
            <h2>Maniobras de Combate</h2>
            <span class="tag ${full ? 'tag-ok' : 'tag-gold'}">Elegidas: ${picked.length} / ${co.maneuverLimit}</span>
          </div>
          <div class="panel-body">
            <div class="opt-grid">
              ${MANEUVER_OPTIONS.map(mn => {
                const on = picked.includes(mn.id);
                const can = !on && !full;
                return `
                  <div class="skill-row ${on ? 'sk-prof' : can ? 'sk-eligible' : 'sk-locked'}">
                    <div style="min-width:0;">
                      <strong style="font-size:12px;">${esc(mn.name)}</strong>
                      <div style="font-size:10.5px;color:var(--ink-muted);">${esc(mn.desc)}</div>
                    </div>
                    <input type="checkbox" ${on ? "checked" : ""} ${(!on && !can) ? "disabled" : ""} onchange="toggleClassOpt('maneuvers','${mn.id}')">
                  </div>`;
              }).join("")}
            </div>
          </div>
        </div>`);
    }

    // 4. Don del Pacto + Invocaciones Sobrenaturales (Brujo)
    if (co.hasPactBoon || co.invocationLimit > 0) {
      const picked = char.invocations || [];
      const full = picked.length >= co.invocationLimit;
      blocks.push(`
        <div class="panel">
          <div class="panel-head">
            <h2>Don del Pacto e Invocaciones Sobrenaturales</h2>
            ${co.invocationLimit > 0 ? `<span class="tag ${full ? 'tag-ok' : 'tag-gold'}">Invocaciones: ${picked.length} / ${co.invocationLimit}</span>` : ""}
          </div>
          <div class="panel-body">
            ${co.hasPactBoon ? `
              <div style="margin-bottom:10px;display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                <strong style="font-size:12px;">Don del Pacto (Nv. 3+):</strong>
                <select onchange="charSet('pactBoon', this.value)">
                  ${PACT_BOONS.map(pb => `<option value="${pb.id}" ${char.pactBoon===pb.id?"selected":""}>${esc(pb.name)}</option>`).join("")}
                </select>
              </div>` : ""}
            ${co.invocationLimit > 0 ? `
              <div class="opt-grid">
                ${INVOCATION_OPTIONS.map(inv => {
                  const on = picked.includes(inv.id);
                  const allowed = co.isInvocationAllowed(inv);
                  const can = !on && !full && allowed;
                  const reqs = [];
                  if (inv.lvl > 2) reqs.push("Nv." + inv.lvl);
                  if (inv.pact) reqs.push("Pacto " + inv.pact);
                  return `
                    <div class="skill-row ${on ? 'sk-prof' : can ? 'sk-eligible' : 'sk-locked'}">
                      <div style="min-width:0;">
                        <strong style="font-size:12px;">${!allowed ? "🔒 " : ""}${esc(inv.name)}</strong> ${reqs.length ? `<span class="tag">${esc(reqs.join(", "))}</span>` : ""}
                        <div style="font-size:10.5px;color:var(--ink-muted);">${esc(inv.desc)}</div>
                      </div>
                      <input type="checkbox" ${on ? "checked" : ""} ${(!on && !can) ? "disabled" : ""} onchange="toggleClassOpt('invocations','${inv.id}')">
                    </div>`;
                }).join("")}
              </div>` : ""}
          </div>
        </div>`);
    }

    // 5. Infusiones (Artificiero)
    if (co.infusionLimit > 0) {
      const picked = char.infusions || [];
      const full = picked.length >= co.infusionLimit;
      blocks.push(`
        <div class="panel">
          <div class="panel-head">
            <h2>Infusiones de Artificiero</h2>
            <div style="display:flex;gap:6px;">
              <span class="tag ${full ? 'tag-ok' : 'tag-gold'}">Conocidas: ${picked.length} / ${co.infusionLimit}</span>
              <span class="tag tag-accent">Objetos infundidos activos máx.: ${co.infusionActiveCap}</span>
            </div>
          </div>
          <div class="panel-body">
            <div class="opt-grid">
              ${INFUSION_OPTIONS.map(inf => {
                const on = picked.includes(inf.id);
                const allowed = inf.lvl <= co.artLvl;
                const can = !on && !full && allowed;
                return `
                  <div class="skill-row ${on ? 'sk-prof' : can ? 'sk-eligible' : 'sk-locked'}">
                    <div style="min-width:0;">
                      <strong style="font-size:12px;">${!allowed ? "🔒 " : ""}${esc(inf.name)}</strong> ${inf.lvl > 2 ? `<span class="tag">Nv.${inf.lvl}+</span>` : ""}
                      <div style="font-size:10.5px;color:var(--ink-muted);">${esc(inf.desc)}</div>
                    </div>
                    <input type="checkbox" ${on ? "checked" : ""} ${(!on && !can) ? "disabled" : ""} onchange="toggleClassOpt('infusions','${inf.id}')">
                  </div>`;
              }).join("")}
            </div>
          </div>
        </div>`);
    }

    return blocks.join("");
  }

  function renderClasesTab(comp) {
    const allClasses = DATA.clases || [];
    const eligible = firstEligibleClass(comp);
    const canAddMc = comp.classEntries.length > 0 && comp.totalLevel < 20 && char.clases.length < allClasses.length && !!eligible;

    return `
      <div class="panel">
        <div class="panel-head">
          <h2>Clases y Progresión Multiclase (Nivel Total: ${comp.classEntries.length ? comp.totalLevel : 0} / 20)</h2>
          <button class="btn btn-primary btn-sm" onclick="addMulticlass()" ${canAddMc ? "" : "disabled"} title="${canAddMc ? "" : (!comp.classEntries.length ? "Primero selecciona tu clase inicial" : comp.novState ? "El Novice no puede multiclasear (usa los Catálogos del Super Novice)" : comp.totalLevel >= 20 ? "Ya llegaste al nivel 20" : "Ninguna clase disponible cumple sus requisitos de característica")}">+ Añadir Multiclase</button>
        </div>
        <div class="panel-body">
          ${comp.mcWarnings.length ? `
            <div class="callout callout-warn" style="margin-top:0;margin-bottom:12px;">
              <strong>&#9888; Requisitos de Multiclase pendientes (PHB):</strong>
              <ul style="margin:4px 0 0 18px;padding:0;">${comp.mcWarnings.map(w => `<li>${esc(w)}</li>`).join("")}</ul>
            </div>
          ` : comp.classEntries.length > 1 ? `
            <div class="callout callout-ok" style="margin-top:0;margin-bottom:12px;">
              &#10004; Cumples todos los requisitos de puntuación de característica para esta multiclase.
            </div>
          ` : ""}

          ${comp.classEntries.length === 0 ? `
            <div class="subcard">
              <div class="subcard-head">
                <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                  <span class="tag tag-accent">Clase Inicial</span>
                  <select onchange="changeClass(0, this.value)" style="font-weight:700;min-width:220px;">
                    <option value="" selected>-- Seleccionar Clase --</option>
                    ${allClasses.map(opt => `<option value="${opt.id}">${esc(opt.nombre)} (${opt.dado_golpe})</option>`).join("")}
                  </select>
                </div>
              </div>
              <div style="margin-top:8px;font-size:12px;color:var(--ink-muted);">
                Elige tu clase inicial para desbloquear puntos de golpe, competencias, subclases, equipo inicial y conjuros.
              </div>
            </div>
          ` : ""}

          ${comp.classEntries.map(ce => {
            const c = ce.cl;
            const unlocked = (c.tabla_progresion || []).filter(r => r.nivel <= ce.nivel && r.rasgos && r.rasgos !== "—");
            const mcComp = ce.idx > 0 ? (((DATA.multiclase && DATA.multiclase.competencias) || []).find(x => x.clase === c.nombre) || {}).competencias : null;
            return `
              <div class="subcard">
                <div class="subcard-head">
                  <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                    <span class="tag ${ce.idx===0?'tag-accent':'tag-gold'}">${ce.idx===0 ? "Clase Inicial" : "Multiclase #" + ce.idx}</span>
                    <select onchange="changeClass(${ce.idx}, this.value)" style="font-weight:700;">
                      ${ce.idx === 0 ? `<option value="">-- Sin clase --</option>` : ""}
                      ${allClasses.map(opt => { const why = opt.id === c.id ? "" : classLockReason(ce.idx, opt.id, comp); return `<option value="${opt.id}" ${opt.id===c.id?"selected":""} ${why?"disabled":""}>${why?"🔒 ":""}${esc(opt.nombre)} (${opt.dado_golpe})${why?" — "+esc(why):""}</option>`; }).join("")}
                    </select>
                    <div style="display:inline-flex;align-items:center;gap:5px;">
                      <strong style="font-size:12px;">Nivel:</strong>
                      <button class="step-btn" onclick="stepClassLevel(${ce.idx}, -1)" ${ce.nivel <= 1 ? "disabled" : ""}>&minus;</button>
                      <strong style="min-width:24px;text-align:center;font-size:14px;">${ce.nivel}</strong>
                      <button class="step-btn" onclick="stepClassLevel(${ce.idx}, 1)" ${comp.totalLevel >= 20 ? "disabled" : ""}>+</button>
                    </div>
                    ${ce.nivel >= c.nivel_subclase ? `
                      <select onchange="changeSubclass(${ce.idx}, this.value)" style="min-width:220px;">
                        <option value="">-- Elegir Subclase (Niv. ${c.nivel_subclase}+) --</option>
                        ${(c.subclases || []).map(sb => `<option value="${sb.id}" ${Number(ce.entry.subclaseId)===sb.id?"selected":""}>${esc(fixName(sb.nombre))}</option>`).join("")}
                      </select>
                    ` : `<span style="font-size:12px;color:var(--ink-muted);">Subclase disponible a nivel ${c.nivel_subclase}</span>`}
                  </div>
                  <div style="display:flex;gap:5px;flex-wrap:wrap;">
                    <button class="btn btn-sm" onclick="openClassDetail(${c.id}, 'rasgos')">Rasgos base</button>
                    ${ce.sub ? `<button class="btn btn-sm" onclick="openSubclassDetail(${c.id}, ${ce.sub.id})">${esc(ce.sub.nombre)}</button>` : ""}
                    ${c.extras && c.extras.length ? `<button class="btn btn-sm" onclick="openClassDetail(${c.id}, 'extras')">${esc(c.extras[0].titulo.split(" ")[0])}</button>` : ""}
                    ${ce.idx > 0 ? `<button class="btn btn-sm btn-danger" onclick="removeMulticlass(${ce.idx})">Quitar</button>` : ""}
                  </div>
                </div>

                <div style="margin-top:8px;font-size:12px;color:var(--ink-muted);">
                  ${ce.idx === 0
                    ? `<strong>Competencias iniciales:</strong> Armaduras: ${esc(c.competencias.armaduras)} &bull; Armas: ${esc(c.competencias.armas)} &bull; Salvaciones: ${esc(c.tiradas_salvacion.join(", "))}`
                    : `<strong>Competencias de multiclase:</strong> ${esc(mcComp || "Ninguna")}`
                  }
                </div>

                <div class="callout" style="margin-top:8px;padding:7px 10px;">
                  <div style="font-size:11px;font-weight:700;margin-bottom:4px;">Rasgos activos (Niveles 1–${ce.nivel}):</div>
                  <div>${unlocked.map(u => `<span class="tag"><strong>N${u.nivel}:</strong> ${esc(u.rasgos.split(/,\s*(?![^()]*\))/).map(x => fixName(x.trim(), c.nombre, u.nivel, ce.sub && ce.sub.nombre)).join(", "))}</span>`).join("")}</div>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
      ${renderClassOptionsPanel(comp)}
      ${renderSuperNovicePanel(comp)}
    `;
  }

  // =========================================================================
  // PESTAÑA 3: TRASFONDO, HABILIDADES Y PERICIA (ILUMINACIÓN + BLOQUEO ESTRICTO)
  // =========================================================================
  // =========================================================================
  // IDIOMAS: lista seleccionable con bloqueo según raza, clase, trasfondo y dotes
  // =========================================================================
  const LANG_STD = ["Común", "Enano", "Élfico", "Gigante", "Gnómico", "Goblin", "Mediano", "Orco"];
  const LANG_EXO = ["Abisal", "Celestial", "Dracónico", "Habla Profunda", "Infernal", "Primordial", "Silvano", "Subcomún"];
  const LANG_ALIAS = { dragon: "Dracónico", draconido: "Dracónico", draconico: "Dracónico", comun: "Común", elfico: "Élfico", gnomico: "Gnómico", habla: "Habla Profunda", subcomun: "Subcomún" };
  const LANG_NUM = { dos: 2, tres: 3, cuatro: 4 };
  function canonLang(t) {
    const n = norm(t).trim(), all = LANG_STD.concat(LANG_EXO), f = all.find(x => norm(x) === n);
    if (f) return f; if (LANG_ALIAS[n]) return LANG_ALIAS[n];
    const s = String(t).trim(); return s.charAt(0).toUpperCase() + s.slice(1);
  }
  function parseLangText(text) {
    let t = String(text || "").split(/\.\s|\.$/)[0].replace(/puedes hablar,? leer y escribir\s*(en\s*)?/i, "").replace(/,?\s*pero\s.*$/i, "");
    const cond = /si ya hablas/i.test(String(text || "")), fixed = []; let choices = 0;
    t.split(/,\s*|\s+y\s+|\s+e\s+|\s+o\s+/).forEach(tok => {
      tok = tok.trim(); if (!tok) return; const n = norm(tok);
      if (/(otro|un|uno|una)\s+(idioma|lenguaje)/.test(n) || /(a|de) tu eleccion|que elijas|cualquiera/.test(n) || /^(uno|una|un|otro|dos|tres|cuatro)$/.test(n)) {
        const w = n.match(/\b(dos|tres|cuatro)\b/); if (!cond) choices += w ? LANG_NUM[w[1]] : 1; return;
      }
      fixed.push(canonLang(tok.replace(/^en\s+/i, "")));
    });
    return { fixed, choices, cond };
  }
  function languagesInfo(comp) {
    const fixed = [], slots = [];
    const addFixed = (name, src) => { if (!fixed.some(f => f.name === name)) fixed.push({ name, src }); };
    const race = comp.race;
    if (race) {
      const isFizbanDragon = race.id === 6 && comp.subrace && getDragonGroup(comp.subrace.nombre) !== "phb";
      if (isFizbanDragon) {
        addFixed("Común", "Raza");
        slots.push({ src: "Raza (Fizban)", n: 1 });
      } else {
        const line = typeof race.idiomas === "string" ? race.idiomas : ((String(race.descripcion || "").match(/Idiomas?:\s*([^\n]+)/) || [])[1] || "");
        const pr = parseLangText(line);
        (pr.fixed.length ? pr.fixed : ["Común"]).forEach(n => addFixed(n, "Raza"));
        if (pr.choices) slots.push({ src: "Raza", n: pr.choices });
        raceTraits(race, comp.subrace && comp.subrace.nombre, comp).forEach(t => { if (/idioma/i.test(t.name) && /elecci|elijas/i.test(t.desc)) slots.push({ src: "Subraza", n: 1 }); });
      }
    } else addFixed("Común", "General");
    if (comp.bg && comp.bg.idiomas) {
      const pb = parseLangText(comp.bg.idiomas);
      if (pb.cond) { pb.fixed.forEach(n => { if (fixed.some(f => f.name === n)) slots.push({ src: "Trasfondo", n: 1 }); else addFixed(n, "Trasfondo"); }); }
      else { pb.fixed.forEach(n => addFixed(n, "Trasfondo")); if (pb.choices) slots.push({ src: "Trasfondo", n: pb.choices }); }
    }
    comp.classEntries.forEach(ce => {
      if (ce.cl.nombre === "Druida") addFixed("Druídico", "Druida");
      if (ce.cl.nombre === "Pícaro") addFixed("Jerga de Ladrones", "Pícaro");
    });
    if (comp.novState && comp.novState.isSuper && comp.novState.catA.includes("Códigos Secretos")) {
      addFixed("Druídico", "Super Novice");
      addFixed("Jerga de Ladrones", "Super Novice");
    }
    (comp.chosenFeats || []).forEach(cf => { if (/linguista/.test(norm(cf.feat.nombre))) slots.push({ src: "Dote Lingüista", n: 3 }); });
    const total = slots.reduce((a, s) => a + s.n, 0), fixedNames = fixed.map(f => f.name);
    const picks = []; (char.idiomasElegidos || []).forEach(n => { if (!fixedNames.includes(n) && !picks.includes(n) && picks.length < total) picks.push(n); });
    char.idiomasElegidos = picks;
    return { fixed, slots, total, picks, remaining: total - picks.length };
  }
  function languagesList(comp) {
    const info = languagesInfo(comp), all = info.fixed.map(f => f.name).concat(info.picks);
    if (char.idiomasExtra) String(char.idiomasExtra).split(/,\s*/).forEach(x => { if (x && !all.includes(x)) all.push(x); });
    return all.join(", ");
  }
  window.toggleLanguage = function(name) {
    const info = languagesInfo(computeCharacter()), i = info.picks.indexOf(name);
    if (i >= 0) info.picks.splice(i, 1);
    else { if (info.remaining <= 0) { toast("No te quedan idiomas por elegir"); return; } if (info.fixed.some(f => f.name === name)) return; info.picks.push(name); }
    char.idiomasElegidos = info.picks; saveChar(); render();
  };
  function languagesPanelHTML(comp) {
    const info = languagesInfo(comp), fixedMap = {}; info.fixed.forEach(f => { fixedMap[f.name] = f.src; });
    const chip = (name, kind) => {
      const isFixed = fixedMap[name] !== undefined, picked = info.picks.includes(name), locked = !isFixed && !picked && info.remaining <= 0;
      const dis = isFixed || locked;
      return `<label style="display:inline-flex;align-items:center;gap:4px;margin:2px 8px 2px 0;font-size:12.5px;${locked ? "opacity:.45;" : ""}cursor:${dis ? "not-allowed" : "pointer"};">
        <input type="checkbox" ${isFixed || picked ? "checked" : ""} ${dis ? "disabled" : ""} onchange="toggleLanguage('${esc(name)}')"> ${locked ? "&#128274; " : ""}${esc(name)}${isFixed ? ` <small style="color:var(--ink-muted);">(${esc(fixedMap[name])})</small>` : ""}</label>`;
    };
    const extraFixed = info.fixed.filter(f => !LANG_STD.includes(f.name) && !LANG_EXO.includes(f.name));
    return `
      <label style="display:block;font-size:12px;font-weight:700;margin-bottom:4px;">Idiomas</label>
      <div style="font-size:12px;margin-bottom:6px;">
        Idiomas a elegir: <strong>${info.picks.length} / ${info.total}</strong>
        ${info.slots.length ? `<span style="color:var(--ink-muted);">(${info.slots.map(s => esc(s.src) + " " + s.n).join(" &middot; ")})</span>` : ""}
      </div>
      ${extraFixed.length ? `<div style="margin-bottom:4px;">${extraFixed.map(f => chip(f.name)).join("")}</div>` : ""}
      <div style="font-size:11px;color:var(--ink-muted);">Estándar</div><div style="margin-bottom:4px;">${LANG_STD.map(n => chip(n)).join("")}</div>
      <div style="font-size:11px;color:var(--ink-muted);">Exóticos</div><div style="margin-bottom:6px;">${LANG_EXO.map(n => chip(n)).join("")}</div>`;
  }
  // =========================================================================
  // PERICIA CON HERRAMIENTAS
  // =========================================================================
  window.toggleToolExp = function() {
    const comp = computeCharacter(), te = comp.toolExp; if (!te || !te.available) return;
    const arr = char.pickedExpertise || [], i = arr.indexOf(TOOL_THIEF);
    if (i >= 0) arr.splice(i, 1);
    else { if (!te.canSelectNow) { toast("Límite de Pericia alcanzado"); return; } arr.push(TOOL_THIEF); }
    char.pickedExpertise = arr; saveChar(); render();
  };
  function toolExpHTML(comp) {
    const te = comp.toolExp; if (!te || (!te.available && !te.artificer)) return "";
    const blocked = !te.picked && !te.canSelectNow;
    return `
      <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border);">
        <h3 style="font-size:13px;margin:0 0 6px;">Pericia con Herramientas</h3>
        ${te.available ? `
          <div class="skill-row ${te.picked ? "" : ""}" style="${blocked ? "opacity:.55;" : ""}">
            <div style="display:flex;align-items:center;gap:6px;"><span style="font-size:12px;font-weight:700;">Herramientas de ladrón <small style="color:var(--ink-muted);">(DES)</small></span></div>
            <div style="display:flex;align-items:center;gap:6px;">
              <label class="exp-box" title="${blocked ? "Límite de Pericia alcanzado" : "Aplicar Pericia (doble bono) a las herramientas de ladrón"}" style="cursor:${blocked ? "not-allowed" : "pointer"};">
                <input type="checkbox" ${te.picked ? "checked" : ""} ${blocked ? "disabled" : ""} onchange="toggleToolExp()"> ×2
              </label>
              <strong style="min-width:26px;text-align:right;font-family:Consolas,monospace;font-size:13px;">${fmtMod(te.bonus)}</strong>
            </div>
          </div>
          <div style="font-size:11.5px;color:var(--ink-muted);margin-top:4px;">El Pícaro puede aplicar su Pericia a una competencia con habilidades o a las herramientas de ladrón. Comparte el cupo de Pericia de arriba (${comp.totalExpPicked}/${comp.totalExpLimit}).</div>` : ""}
        ${te.artificer ? `<div class="callout" style="margin-top:6px;">Pericia con herramientas (Artificiero, nivel 6): duplicas tu bonificador de competencia en toda prueba con herramientas en las que seas competente.</div>` : ""}
      </div>`;
  }

  function renderHabilidadesTab(comp) {
    const bgs = DATA.trasfondos || [];
    const bg = comp.bg;
    const hasRanger = comp.classEntries.some(ce => ce.cl.nombre === "Explorador");

    return `
      <div class="grid-2">
        <!-- TRASFONDO -->
        <div class="panel">
          <div class="panel-head">
            <h2>Trasfondo</h2>
            <button class="btn btn-sm" onclick="openBgDetail()" ${bg ? "" : "disabled"}>Leer ficha completa</button>
          </div>
          <div class="panel-body">
            <label style="display:block;font-size:12px;font-weight:700;margin-bottom:4px;">Selecciona tu Trasfondo (25 opciones):</label>
            <select style="width:100%;margin-bottom:10px;" onchange="selectBackground(this.value)">
              <option value="" ${!char.trasfondoId?"selected":""}>-- Seleccionar Trasfondo --</option>
              ${bgs.map(t => `<option value="${t.id}" ${t.id===Number(char.trasfondoId)?"selected":""}>${esc(fixName(t.nombre))} [${esc(t.categoria)}]</option>`).join("")}
            </select>

            ${bg ? `
              <div class="callout" style="margin-top:0;">
                <div><strong>Habilidades:</strong> ${esc(bg.habilidades)}</div>
                ${bg.herramientas ? `<div style="margin-top:4px;"><strong>Herramientas:</strong> ${esc(bg.herramientas)}</div>` : ""}
                ${bg.idiomas ? `<div style="margin-top:4px;"><strong>Idiomas:</strong> ${esc(bg.idiomas)}</div>` : ""}
                ${bg.rasgo ? `<div style="margin-top:4px;"><strong>Rasgo Especial:</strong> <span class="tag tag-gold">${esc(bg.rasgo)}</span></div>` : ""}
                ${bg.equipo ? `<div style="margin-top:6px;"><strong>Equipo:</strong> ${esc(bg.equipo)} <span style="font-size:11px;color:var(--ink-muted);">(se añade desde <em>5. Equipo y Combate</em>)</span></div>` : ""}
              </div>
            ` : ""}

            <div class="callout">
              ${languagesPanelHTML(comp)}
              <label style="display:block;font-size:12px;font-weight:700;margin-bottom:4px;">Otros idiomas (notas):</label>
              <input type="text" style="width:100%;" value="${esc(char.idiomasExtra === "Común" ? "" : char.idiomasExtra)}" oninput="charSetQuiet('idiomasExtra', this.value)" onchange="charSetQuiet('idiomasExtra', this.value)" placeholder="Idiomas concedidos por el DM, dialectos...">
              <label style="display:block;font-size:12px;font-weight:700;margin:10px 0 4px;">Competencias / notas adicionales:</label>
              <textarea rows="3" oninput="charSetQuiet('competenciasExtra', this.value)" onchange="charSetQuiet('competenciasExtra', this.value)" placeholder="Notas de herramientas, vehículos o competencias extra...">${esc(char.competenciasExtra)}</textarea>
            </div>
          </div>
        </div>

        <!-- HABILIDADES Y PERICIA -->
        <div class="panel">
          <div class="panel-head">
            <h2>Competencias en Habilidades y Pericia</h2>
            <span class="tag ${comp.skillLimitReached ? 'tag-ok' : 'tag-gold'}">Habilidades elegidas: ${comp.totalSkillPicked} / ${comp.totalSkillPickLimit}</span>
          </div>
          <div class="panel-body">
            <!-- Desglose de cupos -->
            <div class="pool-summary">
              ${comp.skillPools.map(p => `<span class="pool-pill ${comp.skillLimitReached?'full':'open'}">${esc(p.label)}: +${p.count}</span>`).join("")}
              ${comp.totalExpLimit > 0
                ? `<span class="pool-pill ${comp.expLimitReached?'full':'open'}">Pericia (×2): ${comp.totalExpPicked} / ${comp.totalExpLimit}</span>`
                : `<span class="pool-pill">Pericia: 0 disponibles</span>`
              }
            </div>

            ${hasRanger ? `
              <div style="margin-bottom:8px;">
                <label style="font-size:12px;cursor:pointer;"><input type="checkbox" ${char.usarAstutoTasha?"checked":""} onchange="charSet('usarAstutoTasha', this.checked)"> Activar rasgo opcional de Explorador <strong>Astuto (Tasha)</strong> (+1 Pericia a nivel 1)</label>
              </div>
            ` : ""}

            <!-- Avisos claros de bloqueo -->
            ${comp.skillLimitReached ? `
              <div class="callout callout-ok" style="margin-top:0;margin-bottom:8px;">
                <strong>&#128274; Límite de habilidades completado (${comp.totalSkillPicked}/${comp.totalSkillPickLimit}):</strong> no puedes seleccionar más competencias. Desmarca alguna habilidad elegida si deseas cambiarla por otra disponible.
              </div>
            ` : `
              <div class="callout callout-warn" style="margin-top:0;margin-bottom:8px;">
                Las habilidades <strong>iluminadas en dorado</strong> corresponden a las opciones que puedes escoger por tu raza, clase, multiclase, subclase, trasfondo o dotes. Te faltan <strong>${comp.totalSkillPickLimit - comp.totalSkillPicked}</strong> por elegir.
              </div>
            `}

            ${comp.totalExpLimit > 0 ? (
              comp.expLimitReached ? `
                <div class="callout callout-ok" style="margin-top:0;margin-bottom:10px;">
                  <strong>&#128274; Límite de Pericia completado (${comp.totalExpPicked}/${comp.totalExpLimit}):</strong> no puedes añadir más pericias. Desmarca una para cambiarla.
                </div>
              ` : `
                <div class="callout callout-warn" style="margin-top:0;margin-bottom:10px;">
                  <strong>Pericia disponible:</strong> marca <strong>×2</strong> en <strong>${comp.totalExpLimit - comp.totalExpPicked}</strong> habilidad(es) iluminada(s) en las que ya seas competente.
                </div>
              `
            ) : ""}

            <div class="skills-grid">
              ${SKILLS.map(sk => {
                const st = comp.skillMap[sk.name];
                const rowClass = st.exp ? "sk-exp" : st.prof ? "sk-prof" : st.canSelectNow ? "sk-eligible" : "sk-locked";
                const compDisabled = st.isFixed || (!st.isPicked && !st.canSelectNow);
                const expDisabled = st.expFixed || (!st.expPicked && !st.canSelectExpNow);
                const expCls = st.exp ? "exp-active" : st.canSelectExpNow ? "exp-eligible" : "";
                const srcBadges = st.isFixed
                  ? st.fixedSrcs.map(s => `<span class="tag tag-ok" style="font-size:9.5px;padding:0 4px;">${esc(s)}</span>`).join("")
                  : (st.isPicked || st.canSelectNow)
                    ? st.matchingSources.slice(0, 2).map(s => `<span class="tag tag-gold" style="font-size:9.5px;padding:0 4px;">${esc(s)}</span>`).join("")
                    : "";
                const compTitle = st.isFixed
                  ? `Otorgada automáticamente por: ${st.fixedSrcs.join(", ")}`
                  : st.isPicked ? "Clic para desmarcar y liberar cupo"
                  : st.canSelectNow ? `Disponible por: ${st.matchingSources.join(", ")}`
                  : comp.skillLimitReached ? "Límite de habilidades alcanzado" : "No pertenece a las listas de tu raza, clase o trasfondo";
                const expTitle = st.expFixed
                  ? "Pericia fija por subclase"
                  : st.expPicked ? "Clic para quitar Pericia"
                  : st.canSelectExpNow ? "Disponible para aplicar Pericia (doble bono)"
                  : comp.totalExpLimit === 0 ? "Tu personaje no posee Pericia"
                  : comp.expLimitReached ? "Límite de Pericia alcanzado"
                  : "Primero debes ser competente en esta habilidad (y que aplique a tu rasgo de Pericia)";

                return `
                  <div class="skill-row ${rowClass}">
                    <div style="display:flex;align-items:center;gap:6px;min-width:0;">
                      <input type="checkbox" ${st.prof ? "checked" : ""} ${compDisabled ? "disabled" : ""} onchange="toggleSkill('${esc(sk.name)}')" title="${esc(compTitle)}">
                      <span style="font-size:12px;font-weight:${st.prof||st.canSelectNow?'700':'400'};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${esc(compTitle)}">
                        ${esc(sk.name)} <small style="color:var(--ink-muted);">(${sk.stat})</small> ${srcBadges}
                      </span>
                    </div>
                    <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                      <label class="exp-box ${expCls}" title="${esc(expTitle)}" style="cursor:${expDisabled?'not-allowed':'pointer'};">
                        <input type="checkbox" ${st.exp ? "checked" : ""} ${expDisabled ? "disabled" : ""} onchange="toggleExp('${esc(sk.name)}')"> ×2
                      </label>
                      <strong style="min-width:26px;text-align:right;font-family:Consolas,monospace;font-size:13px;">${fmtMod(st.val)}</strong>
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
            ${toolExpHTML(comp)}
          </div>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // PESTAÑA 4: MEJORAS (ASI) Y DOTES
  // =========================================================================
  function renderDotesTab(comp) {
    const allFeats = DATA.dotes || [];
    return `
      <div class="panel">
        <div class="panel-head">
          <h2>Mejoras de Característica (ASI) y Dotes</h2>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-sm" onclick="stepExtraFeat(1)">+ Dote adicional (DM)</button>
            ${char.extraFeatCount > 0 ? `<button class="btn btn-sm btn-danger" onclick="stepExtraFeat(-1)">&minus; Quitar extra</button>` : ""}
          </div>
        </div>
        <div class="panel-body">
          ${comp.asiSlots.length === 0 ? `
            <div class="callout" style="margin-top:0;">
              Aún no tienes ranuras de Mejora de Característica ni Dotes desbloqueadas (se ganan habitualmente a nivel 4 de clase, o a nivel 1 con <strong>Humano Variante</strong> o <strong>Linaje Customizado</strong>).
            </div>
          ` : comp.asiSlots.map((slot, i) => {
            const ch = char.asiChoices[i];
            const ft = ch.doteId ? getFeatById(ch.doteId) : null;
            return `
              <div class="subcard">
                <div class="subcard-head">
                  <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
                    <span class="tag tag-accent">${esc(slot.label)}</span>
                    ${slot.featOnly ? `<span class="tag tag-gold">Ranura solo de Dote</span>`
                      : slot.asiOnly ? `<span class="tag tag-gold">Solo Mejora de Característica (no admite Dote)</span>`
                      : `
                      <label><input type="radio" name="asi_${i}" value="asi" ${ch.tipo==="asi"?"checked":""} onchange="setAsiField(${i},'tipo','asi')"> Mejora de Característica</label>
                      <label><input type="radio" name="asi_${i}" value="dote" ${ch.tipo==="dote"?"checked":""} onchange="setAsiField(${i},'tipo','dote')"> Dote</label>
                    `}
                  </div>
                  ${ft ? `<button class="btn btn-sm" onclick="openFeatDetail(${ft.id})">Ver texto completo</button>` : ""}
                </div>

                ${ch.tipo === "asi" ? `
                  <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:8px;">
                    <select onchange="setAsiField(${i},'asiMode',this.value)">
                      <option value="2" ${ch.asiMode==="2"?"selected":""}>+2 a una característica</option>
                      <option value="1-1" ${ch.asiMode==="1-1"?"selected":""}>+1 a dos características</option>
                    </select>
                    <select onchange="setAsiField(${i},'stat1',this.value)">
                      ${asiStatOptions(ch, "stat1", comp)}
                    </select>
                    ${ch.asiMode === "1-1" ? `
                      <select onchange="setAsiField(${i},'stat2',this.value)">
                        ${asiStatOptions(ch, "stat2", comp)}
                      </select>
                    ` : ""}
                  </div>
                ` : `
                  <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:8px;">
                    <select style="min-width:270px;" onchange="setAsiField(${i},'doteId',Number(this.value)||null)">
                      <option value="">-- Seleccionar Dote (las bloqueadas no cumplen requisitos) --</option>
                      ${featOptions(ch, i, comp)}
                    </select>
                    ${ft && ft.bono_caracteristica ? `
                      <label style="font-weight:700;color:var(--gold);">+1 Característica:
                        <select onchange="setAsiField(${i},'doteStat',this.value)">
                          ${ft.bono_caracteristica.opciones.map(op => `<option value="${op}" ${ch.doteStat===op?"selected":""}>${op}</option>`).join("")}
                        </select>
                      </label>
                    ` : ""}
                  </div>
                  ${ft ? (function() {
                    const finfo = usesInfo(ft.descripcion, comp, { nivel: comp.totalLevel }, ft.nombre);
                    const usesBadge = finfo.max ? `<span class="uses-badge-inline"><strong>Usos en hoja:</strong> ${Array.from({ length: Math.min(finfo.max, 12) }, () => `<span class="uses-box-mini"></span>`).join("")}${finfo.max > 12 ? ` (${finfo.max})` : ""}${finfo.tag ? ` · &#8635; ${esc(finfo.tag)}` : ""}</span>` : "";
                    return `
                    <div class="callout" style="margin-top:8px;font-size:12px;">
                      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                        ${ft.requisito ? `<span class="tag tag-gold">Requisito: ${esc(ft.requisito)}</span>` : ""}
                        ${usesBadge}
                        ${finfo.badges.map(b => `<span class="tag tag-accent">${b}</span>`).join("")}
                      </div>
                      <div style="margin-top:4px;color:var(--ink-muted);">${formatSnippet(ft.descripcion, 450)}</div>
                    </div>`;
                  })() : ""}
                `}
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  // =========================================================================
  // PESTAÑA 5: EQUIPO, ARMADURAS, ARMAS, KITS Y HERRAMIENTAS (CON BLOQUEO ESTRICTO)
  // =========================================================================
  // =========================================================================
  // ARMAS / OBJETOS MÁGICOS Y HABILIDADES ESPECIALES (custom) — con usos y recarga
  // =========================================================================
  function nextId(arr) { return (arr || []).reduce((m, x) => Math.max(m, x.id || 0), 0) + 1; }
  const RECS = [["", "Sin recarga"], ["corto", "Descanso corto"], ["largo", "Descanso largo"], ["corto-largo", "Descanso corto o largo"], ["alba", "Amanecer"], ["otro", "Otro momento"]];
  const recLabel = v => (RECS.find(r => r[0] === (v || "")) || RECS[0])[1];
  const listOf = kind => kind === "m" ? (char.magicItems = char.magicItems || []) : (char.customAbilities = char.customAbilities || []);
  window.addMagicItem = function() { listOf("m").push({ id: nextId(char.magicItems), nombre: "", bonus: "", sinton: false, desc: "", usosMax: 0, rec: "", gastados: 0 }); saveChar(); render(); };
  window.removeMagicItem = function(id) { char.magicItems = (char.magicItems || []).filter(x => x.id !== id); saveChar(); render(); };
  window.editMagicItem = function(id, f, v) { const it = (char.magicItems || []).find(x => x.id === id); if (it) { it[f] = v; saveChar(); } };
  window.addCustomAbility = function() { listOf("a").push({ id: nextId(char.customAbilities), nombre: "", usosMax: 0, rec: "", gastados: 0, desc: "" }); saveChar(); render(); };
  window.removeCustomAbility = function(id) { char.customAbilities = (char.customAbilities || []).filter(x => x.id !== id); saveChar(); render(); };
  window.editCustomAbility = function(id, f, v) { const it = (char.customAbilities || []).find(x => x.id === id); if (it) { it[f] = v; saveChar(); } };
  window.setUses = function(kind, id, f, v) {
    const it = listOf(kind).find(x => x.id === id); if (!it) return;
    if (f === "usosMax") { it.usosMax = Math.max(0, Math.min(20, parseInt(v) || 0)); it.gastados = Math.min(it.gastados || 0, it.usosMax); } else it[f] = v;
    saveChar(); render();
  };
  window.toggleUse = function(kind, id, i) { const it = listOf(kind).find(x => x.id === id); if (!it) return; it.gastados = i < (it.gastados || 0) ? i : i + 1; saveChar(); render(); };
  window.restUses = function(kind, id) { const it = listOf(kind).find(x => x.id === id); if (it) { it.gastados = 0; saveChar(); render(); } };
  window.restAllCustom = function(type) {
    const allowed = type === "corto" ? new Set(["corto", "corto-largo"]) : new Set(["corto", "largo", "corto-largo", "alba"]);
    let cnt = 0;
    ["m", "a"].forEach(k => listOf(k).forEach(it => {
      if (it.gastados > 0 && allowed.has(it.rec || "")) { it.gastados = 0; cnt++; }
    }));
    saveChar(); render();
    toast(type === "corto" ? `Descanso corto: ${cnt} recurso(s) recuperado(s)` : `Descanso largo: ${cnt} recurso(s) recuperado(s)`);
  };
  function pipsHTML(kind, it) {
    const max = it.usosMax || 0; if (!max) return "";
    const sp = Math.min(it.gastados || 0, max);
    return `<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:4px 0;">
      <span class="uses-pips">${Array.from({ length: max }, (_, i) => `<button type="button" class="pip ${i < sp ? "spent" : ""}" onclick="toggleUse('${kind}',${it.id},${i})" title="Clic para gastar o recuperar un uso"></button>`).join("")}</span>
      <span style="font-size:12px;color:var(--ink-muted);"><strong>${max - sp}/${max}</strong> usos${it.rec ? " · se recuperan con " + recLabel(it.rec).toLowerCase() : ""}</span>
      <button class="btn btn-sm" onclick="restUses('${kind}',${it.id})">&#8635; Recuperar todos</button>
    </div>`;
  }
  function usesControls(kind, it) {
    const fn = kind === "m" ? "editMagicItem" : "editCustomAbility";
    return `<input type="number" min="0" max="20" value="${it.usosMax || 0}" title="Usos máximos (0 = sin límite)" onchange="setUses('${kind}',${it.id},'usosMax',this.value)" style="width:62px;">
      <select title="Cuándo se recuperan" onchange="setUses('${kind}',${it.id},'rec',this.value)">${RECS.map(r => `<option value="${r[0]}" ${(it.rec || "") === r[0] ? "selected" : ""}>${r[1]}</option>`).join("")}</select>`;
  }
  function extraPanelsHTML() {
    const mi = char.magicItems || [], ca = char.customAbilities || [], row = "padding:8px 0;border-bottom:1px solid var(--border);";
    return `
      ${(mi.some(x => x.usosMax > 0) || ca.some(x => x.usosMax > 0)) ? `
        <div class="callout" style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between;">
          <span><strong>Recuperar usos de objetos y habilidades custom:</strong></span>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-sm" onclick="restAllCustom('corto')">&#8635; Descanso Corto</button>
            <button class="btn btn-primary btn-sm" onclick="restAllCustom('largo')">&#8635; Descanso Largo</button>
          </div>
        </div>` : ""}
      <div class="grid-2" style="margin-top:14px;">
        <div class="panel">
          <div class="panel-head"><h2>Armas y Objetos Mágicos</h2><button class="btn btn-primary btn-sm" onclick="addMagicItem()">+ Añadir</button></div>
          <div class="panel-body">
            ${mi.length === 0 ? `<div style="color:var(--ink-muted);text-align:center;padding:10px;">Sin armas ni objetos mágicos. Añade los que obtengas durante la campaña; se imprimen en la Hoja 2.</div>` : mi.map(it => `
              <div style="${row}">
                <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                  <input type="text" value="${esc(it.nombre)}" placeholder="Nombre (Espada +1, Anillo de Protección...)" oninput="editMagicItem(${it.id},'nombre',this.value)" onchange="editMagicItem(${it.id},'nombre',this.value)" style="flex:2;min-width:150px;">
                  <input type="text" value="${esc(it.bonus)}" placeholder="Bono / daño (+1, 1d8+1)" oninput="editMagicItem(${it.id},'bonus',this.value)" onchange="editMagicItem(${it.id},'bonus',this.value)" style="flex:1;min-width:110px;">
                  <label style="font-size:12px;white-space:nowrap;"><input type="checkbox" ${it.sinton ? "checked" : ""} onchange="editMagicItem(${it.id},'sinton',this.checked)"> Sintonizado</label>
                  <button class="btn btn-sm btn-danger" onclick="removeMagicItem(${it.id})">&#10005;</button>
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:4px;"><span style="font-size:12px;">Usos / cargas:</span>${usesControls("m", it)}</div>
                ${pipsHTML("m", it)}
                <textarea rows="2" placeholder="Propiedades, efectos..." oninput="editMagicItem(${it.id},'desc',this.value)" onchange="editMagicItem(${it.id},'desc',this.value)" style="width:100%;">${esc(it.desc)}</textarea>
              </div>`).join("")}
          </div>
        </div>
        <div class="panel">
          <div class="panel-head"><h2>Habilidades Especiales (Custom)</h2><button class="btn btn-primary btn-sm" onclick="addCustomAbility()">+ Añadir</button></div>
          <div class="panel-body">
            ${ca.length === 0 ? `<div style="color:var(--ink-muted);text-align:center;padding:10px;">Sin habilidades especiales. Añade las que ganes durante la campaña (dones, bendiciones, recompensas); se imprimen en la Hoja 2.</div>` : ca.map(it => `
              <div style="${row}">
                <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                  <input type="text" value="${esc(it.nombre)}" placeholder="Nombre de la habilidad" oninput="editCustomAbility(${it.id},'nombre',this.value)" onchange="editCustomAbility(${it.id},'nombre',this.value)" style="flex:2;min-width:150px;">
                  <button class="btn btn-sm btn-danger" onclick="removeCustomAbility(${it.id})">&#10005;</button>
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:4px;"><span style="font-size:12px;">Usos:</span>${usesControls("a", it)}</div>
                ${pipsHTML("a", it)}
                <textarea rows="2" placeholder="Qué hace, cómo se obtuvo..." oninput="editCustomAbility(${it.id},'desc',this.value)" onchange="editCustomAbility(${it.id},'desc',this.value)" style="width:100%;">${esc(it.desc)}</textarea>
              </div>`).join("")}
          </div>
        </div>
      </div>`;
  }

  // =========================================================================
  // RASGOS DE CLASE: parte mecánica (usos, dados, recarga)
  // =========================================================================
  const MECH_TOK = /\d+d\d+|\bd(?:4|6|8|10|12|20)\b|\d|descanso|\busos?\b|veces|acci[oó]n|reacci[oó]n|ventaja|desventaja|da[nñ]o|salvaci[oó]n|\bCD\b|bonificador|competencia|resistencia|velocidad|\bpies\b|puntos|turno|inmune|condici[oó]n/i;
  function mechSnip(body, n) {
    const t = String(body || "").replace(/\s+/g, " ").trim(); if (!t) return "";
    const ss = t.split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÑ¡¿(0-9])/), keep = ss.filter(s => MECH_TOK.test(s));
    const use = keep.length ? keep : ss; let out = "";
    for (const s of use) { if (out && (out + " " + s).length > n) { if (out.length < n * 0.55) out += " " + snip(s, n - out.length - 1); break; } out += (out ? " " : "") + s; }
    return out;
  }
  const BOLD_RE = new RegExp([
    "\\b(?:tiradas? de )?salvaci(?:ó|o)n(?:es)? de (?:Fuerza|Destreza|Constituci(?:ó|o)n|Inteligencia|Sabidur(?:í|i)a|Carisma|FUE|DES|CON|INT|SAB|CAR)\\b",
    "\\b\\d*d\\d+(?:\\s*[+\\-]\\s*\\d+)?\\b",
    "\\bCD\\s*\\d+\\b",
    "\\b\\d+(?:[.,]\\d+)?\\s*(?:pies|pie|metros|metro|km|millas?)\\b",
    "\\b\\d+\\s*(?:minutos?|horas?|rondas?|turnos?|d(?:í|i)as?|segundos?|veces|usos|puntos)\\b",
    "\\b(?:una|dos|tres|cuatro|cinco) veces\\b|\\buna vez\\b",
    "\\bdescansos? (?:corto|largo)s?(?: o (?:largo|corto))?\\b",
    "\\b(?:acci(?:ó|o)n adicional|reacci(?:ó|o)n|acci(?:ó|o)n)\\b",
    "\\b(?:ventaja|desventaja)\\b",
    "(?<![\\w&#;])\\+\\d+\\b"
  ].join("|"), "gi");
  function boldMech(rawEsc) { return String(rawEsc).replace(BOLD_RE, "<strong>$&</strong>"); }
  function restTag(body) {
    const t = norm(body || "").replace(/\s+/g, " ").replace(/descanso prolongado/g, "descanso largo").replace(/corto o prolongado/g, "corto o largo");
    if (!/(recuper|restaur|terminar|termines|terminas|finalizar|finalices|vuelves a|volver a|se renuev|usos?|descanso|amanecer|por dia|al dia|1\/dia|1\/descanso)/.test(t)) return "";
    if (/descanso (corto|largo) o (un )?(descanso )?(corto|largo)|descansos (cortos|largos) o (cortos|largos)/.test(t)) return "descanso corto o largo";
    const c = /descanso corto/.test(t), l = /descanso largo/.test(t);
    if (c && l) return "descanso corto / largo";
    if (c) return "descanso corto";
    if (l) return "descanso largo";
    if (/amanecer|por dia|al dia|1\/dia/.test(t)) return "1/día";
    return "";
  }
  function usesCalc(body, comp, ce) {
    const nt = norm(body || "").replace(/\s+/g, " ");
    const AB = { fuerza: "FUE", destreza: "DES", constitucion: "CON", inteligencia: "INT", sabiduria: "SAB", carisma: "CAR" };
    const modOf = k => (comp.mods && comp.mods[k] !== undefined) ? comp.mods[k] : Math.floor(((comp.totals || {})[k] - 10) / 2);
    let m = nt.match(/(?:veces|usos?|golosinas?|cargas?)[^.]{0,55}(?:igual|equivalente) a tu modificador de (fuerza|destreza|constitucion|inteligencia|sabiduria|carisma)/)
      || nt.match(/(?:igual|equivalente) a tu modificador de (fuerza|destreza|constitucion|inteligencia|sabiduria|carisma)[^.]{0,60}(?:veces|usos?)/);
    if (m) {
      const v = Math.max(/minimo/.test(nt) ? 1 : 0, modOf(AB[m[1]]));
      return v + " uso" + (v === 1 ? "" : "s");
    }
    if (/(?:veces|usos?|golosinas?|cargas?)[^.]{0,55}(?:igual|equivalente) a tu (?:bonificador|bonificacion|bono|modificador) de competencia/.test(nt)
      || /(?:igual|equivalente) a tu (?:bonificador|bonificacion|bono|modificador) de competencia[^.]{0,60}(?:veces|usos?|golosinas?)/.test(nt)) {
      return comp.profBonus + " usos";
    }
    const mLvl = nt.match(/(?:veces|usos?|puntos)[^.]{0,50}(?:igual|equivalente) a tu nivel/);
    if (mLvl) return (ce && ce.nivel ? ce.nivel : comp.totalLevel) + (/puntos/.test(mLvl[0]) ? " puntos" : " usos");
    return "";
  }
  function mechHTML(it, comp, ce, n) {
    if (!it.desc) return "";
    const tag = restTag(it.desc), calc = usesCalc(it.desc, comp, ce);
    return " — " + boldMech(esc(mechSnip(it.desc, n)))
      + (calc ? ` <span style="color:#7d1f1b;font-weight:700;">[con tus valores: ${esc(calc)}]</span>` : "")
      + (tag ? ` <span style="color:#7d1f1b;">&#8635; ${esc(tag)}</span>` : "");
  }

  // =========================================================================
  // USOS (cuadritos), CRECIMIENTO DE DADOS Y NOMBRES CORREGIDOS PARA TODOS LOS RASGOS Y DOTES
  // =========================================================================
  function fixName(n, clase, nivel, subclase) {
    const aj = window.DND_AJUSTES;
    if (!aj) return n;
    if (typeof aj.resolver === "function") return aj.resolver(n, clase, nivel, subclase);
    const m = aj.renombrar || {};
    return m[n] || n;
  }
  const NUMW = { una: 1, uno: 1, un: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6 };
  const SCALE_RE = /(\d*d\d+)[^.]{0,40}?\b(?:al|en el|a|en)\s+(?:el\s+)?nivel\s+(\d+)/gi;
  function diceScale(body, level) {
    const t = String(body || ""), steps = [...t.matchAll(SCALE_RE)].map(m => ({ die: m[1], lvl: +m[2] }));
    if (!steps.length) return null;
    const first = t.search(/(\d*d\d+)[^.]{0,40}?\b(?:al|en el|a|en)\s+(?:el\s+)?nivel\s+\d+/i), before = t.slice(0, Math.max(first, 0));
    const bm = before.match(/\b(\d*d\d+)\b/), base = bm ? bm[1] : null;
    let cur = base; steps.forEach(s => { if (s.lvl <= level) cur = s.die; });
    const next = steps.filter(s => s.lvl > level).map(s => `${s.die} (nv. ${s.lvl})`);
    return { text: `Dado actual (nivel ${level}): <strong>${esc(cur || "—")}</strong>${next.length ? " · luego " + next.map(esc).join(", ") : ""}` };
  }
  function dropScaleSentences(body) {
    return String(body || "").split(/(?<=[.!?])\s+/).filter(s => { SCALE_RE.lastIndex = 0; return !SCALE_RE.test(s); }).join(" ");
  }
  function tableScale(nameN, n, comp, ce) {
    const m = (comp && comp.mods) || {};
    const pb = (comp && comp.profBonus) || 2;
    const clName = ce && ce.cl ? ce.cl.nombre : "";
    const k = nameN.replace(/\s*\(\+1\s+[a-z]+\)\s*$/i, "").trim();

    // --- Dotes con recursos explícitos ---
    if (k === "afortunado") return { badge: "Puntos de suerte: <strong>3</strong>", uses: 3, tag: "descanso largo" };
    if (k === "adepto metamagico") return { badge: "Puntos de hechicería: <strong>2</strong>", uses: 2, tag: "descanso largo" };
    if (k === "adepto marcial") return { badge: "Dado de superioridad: <strong>1d6</strong>", uses: 1, tag: "descanso corto o largo" };
    if (k === "lider inspirador") return { badge: `PG temp: <strong>${Math.max(1, (comp.totalLevel || n) + (m.CAR || 0))}</strong>`, uses: 1, tag: "descanso corto o largo" };
    if (k === "chef") return { badge: `Golosinas: <strong>${pb}</strong> (+${pb} PG temp)`, uses: pb, tag: "descanso largo" };
    if (k === "bendicion del dragon cromatico") return { badge: `Reacción: <strong>${pb}</strong> · Infusión elemental: <strong>1</strong>`, uses: pb, tag: "descanso largo" };
    if (k === "bendicion del dragon gematico") return { badge: `Represalia telequinética: <strong>${pb}</strong> usos`, uses: pb, tag: "descanso largo" };
    if (k === "bendicion del dragon metalico") return { badge: `Alas protectoras: <strong>${pb}</strong> · Curar Heridas gratis: <strong>1</strong>`, uses: pb, tag: "descanso largo" };
    if (k === "tocado por lo desconocido" || k === "tocado por las hadas" || k === "tocado por las sombras" || k === "magia alta de drow" || k === "magia de elfo del bosque") {
      return { badge: "Conjuros gratis: <strong>1 c/u</strong>", uses: 2, tag: "descanso largo" };
    }
    if (k === "iniciado en la magia" || k === "artificiero iniciado" || k === "telepatia" || k === "telepata") {
      return { badge: "Conjuro sin espacio: <strong>1</strong>", uses: 1, tag: "descanso largo" };
    }
    if (k === "teletransportacion feerica" || k === "desvanecerse" || k === "furia orca" || k === "segunda oportunidad") {
      return { uses: 1, tag: "descanso corto o largo" };
    }

    // --- Rasgos base de clases oficiales ---
    if (k === "ataque furtivo") return { badge: `Daño furtivo actual: <strong>${Math.ceil(n / 2)}d6</strong>` };
    if (k === "furia") { const dmg = n >= 16 ? 4 : n >= 9 ? 3 : 2, u = n >= 20 ? 0 : n >= 17 ? 6 : n >= 12 ? 5 : n >= 6 ? 4 : n >= 3 ? 3 : 2; return { badge: `Furia: <strong>+${dmg}</strong> de daño · ${u ? "<strong>" + u + "</strong> usos" : "usos ilimitados"}`, uses: u, tag: u ? "descanso largo" : "" }; }
    if (k === "inspiracion de bardo" || k === "inspiracion bardica") { const d = n >= 15 ? "d12" : n >= 10 ? "d10" : n >= 5 ? "d8" : "d6", u = Math.max(1, m.CAR || 0); return { badge: `Dado: <strong>${d}</strong> · <strong>${u}</strong> usos`, uses: u, tag: n >= 5 ? "descanso corto o largo" : "descanso largo" }; }
    if (k === "canalizar divinidad") { const u = clName === "Clérigo" ? (n >= 18 ? 3 : n >= 6 ? 2 : 1) : 1; return { uses: u, tag: "descanso corto o largo" }; }
    if (k === "forma salvaje") return { badge: n >= 20 ? "Usos ilimitados" : "<strong>2</strong> usos", uses: n >= 20 ? 0 : 2, tag: n >= 20 ? "" : "descanso corto o largo" };
    if (k === "nuevas energias" || k === "tomar aliento") return { badge: `Curación: <strong>1d10 + ${n}</strong>`, uses: 1, tag: "descanso corto o largo" };
    if (k === "oleada de accion") return { uses: n >= 17 ? 2 : 1, tag: "descanso corto o largo" };
    if (k === "indomable") return { uses: n >= 17 ? 3 : n >= 13 ? 2 : 1, tag: "descanso largo" };
    if (k === "superioridad en combate") { const u = n >= 15 ? 6 : n >= 7 ? 5 : 4, d = n >= 18 ? "d12" : n >= 10 ? "d10" : "d8"; return { badge: `Dados: <strong>${u}${d}</strong>`, uses: u, tag: "descanso corto o largo" }; }
    if (k === "fuente de magia") return n >= 2 ? { badge: `Puntos de hechicería: <strong>${n}</strong>`, uses: n, tag: "descanso largo" } : null;
    if (k === "recuperacion arcana") return { badge: `Hasta <strong>${Math.ceil(n / 2)}</strong> niv. de espacio`, uses: 1, tag: "descanso largo" };
    if (k === "portento") return { badge: `Dados diarios: <strong>${n >= 14 ? 3 : 2}</strong>`, uses: n >= 14 ? 3 : 2, tag: "descanso largo" };
    if (k === "artes marciales") return { badge: `Dado de artes marciales: <strong>${n >= 17 ? "d10" : n >= 11 ? "d8" : n >= 5 ? "d6" : "d4"}</strong>` };
    if (k === "ki") return n >= 2 ? { badge: `Puntos de ki: <strong>${n}</strong>`, uses: n, tag: "descanso corto o largo" } : null;
    if (k === "sentido divino") { const u = 1 + Math.max(0, m.CAR || 0); return { uses: u, tag: "descanso largo" }; }
    if (k === "imposicion de manos" || k === "imponer las manos") return { badge: `Reserva de curación: <strong>${5 * n} PG</strong>`, tag: "descanso largo" };
    if (k === "toque de purificacion" || k === "toque purificador") { const u = Math.max(1, m.CAR || 0); return { uses: u, tag: "descanso largo" }; }
    if (k === "mente brillante" || k === "destello de genio") { const u = Math.max(1, m.INT || 0); return { uses: u, tag: "descanso largo" }; }
    if (k === "cancion del filo") return { uses: pb, tag: "descanso largo" };
    if (k === "espiritu de lucha") return { uses: 3, tag: "descanso largo" };
    if (k === "poder psionico") return { badge: `Dados psiónicos: <strong>${pb * 2}</strong>`, uses: pb * 2, tag: "descanso largo" };

    // --- Homebrew y RO ---
    if (k.startsWith("postura (stance)")) { const u = n >= 20 ? 0 : n >= 17 ? 5 : n >= 12 ? 4 : n >= 6 ? 3 : 2; return { badge: u ? `Posturas: <strong>${u}</strong>` : "Posturas ilimitadas", uses: u, tag: u ? "descanso largo" : "" }; }
    if (k.startsWith("impetu (momentum)")) { const u = n >= 17 ? 6 : n >= 11 ? 5 : n >= 5 ? 4 : 3; return { badge: `Ímpetu máx.: <strong>${u}</strong>`, uses: u, tag: "por combate" }; }
    if (k.startsWith("lanzar moneda")) return { badge: "Monedas máx.: <strong>5</strong>", uses: 5 };
    if (k.startsWith("invocar espiritus")) return { badge: "Esferas máx.: <strong>5</strong>", uses: 5 };
    return null;
  }
  function usesFromText(t, totalLvl) {
    const n = norm(t || "").replace(/\s+/g, " ").replace(/descanso prolongado/g, "descanso largo").replace(/corto o prolongado/g, "corto o largo");
    const nClean = n.replace(/una vez (?:por turno|en (?:cada uno de )?tus turnos|en tu turno)/g, "");
    const mPts = nClean.match(/\b(?:tienes|ganas|obtienes|posees)\s+(una|uno|un|dos|tres|cuatro|cinco|seis|\d+)\s+(?:puntos? de (?:suerte|hechiceria|ki|impetu)|dados? de superioridad|cargas?)\b/);
    if (mPts) return NUMW[mPts[1]] || parseInt(mPts[1], 10) || 0;
    if (/(?:cada uno de (?:estos|los|las cuales)|ambos)[^.]{0,60}(?:sin gastar|una vez)/.test(nClean) && /descanso/.test(nClean)) return 2;
    const gated = [...nClean.matchAll(/(?:nivel\s*(\d+)|(\d+)(?:er|o|º|\.)\s*nivel)[^.]{0,80}puedes lanzar[^.]{0,80}una vez/g)];
    if (gated.length) {
      const lv = totalLvl || 1;
      return gated.reduce((a, g) => a + (Number(g[1] || g[2]) <= lv ? 1 : 0), 0);
    }
    let m = nClean.match(/\b(una|dos|tres|cuatro|cinco|seis|\d+)\s+veces?\b[^.]{0,90}\bdescanso/)
      || nClean.match(/\bdescanso[^.]{0,90}\b(una|dos|tres|cuatro|cinco|seis|\d+)\s+veces?\b/);
    if (m) return NUMW[m[1]] || parseInt(m[1], 10) || 0;
    if (/\buna vez\b[^.]{0,120}\b(?:descanso|amanecer|al dia|por dia)\b/.test(nClean)
      || /(?:debes|tienes que|necesitas)\s+(?:terminar|completar|finalizar)\s+un descanso[^.]{0,70}(?:para|antes\s*(?:de\s*)?(?:que\s*)?)(?:poder\s+)?(?:puedas\s+)?(?:volver a\s+)?(?:usar|lanzar|hacer)/.test(nClean)
      || /no puedes (?:volver a )?(?:usar|lanzar|hacer)(?:lo|la|los)?[^.]{0,80}hasta (?:que )?(?:termines|completes|finalices|finalizar)\s+un descanso/.test(nClean)
      || (/puedes (?:usar este rasgo|hacer esto|lanzar(?:lo)?[^.]{0,50}) una vez/.test(nClean) && /descanso/.test(nClean))
      || /\b1\s*\/\s*(?:descanso|dia)\b/.test(nClean)) return 1;
    return 0;
  }
  function usesInfo(body, comp, ce, name) {
    const t = String(body || ""), info = { max: 0, tag: restTag(t), badges: [], scale: false };
    const ts = tableScale(norm(name || ""), (ce && ce.nivel) || (comp && comp.totalLevel) || 1, comp, ce);
    if (ts) {
      if (ts.badge) info.badges.push(ts.badge);
      if (ts.uses) info.max = ts.uses;
      if (ts.tag && !info.tag) info.tag = ts.tag;
    }
    const calc = usesCalc(t, comp, ce);
    if (calc && !info.max) {
      info.badges.push("con tus valores: " + esc(calc));
      if (/uso|punto/.test(calc)) info.max = parseInt(calc, 10) || 0;
    }
    const ds = diceScale(t, (ce && ce.nivel) || 1);
    if (ds) { info.badges.push(ds.text); info.scale = true; }
    if (!info.max) info.max = usesFromText(t, (comp && comp.totalLevel) || (ce && ce.nivel) || 1);
    return info;
  }
  function boxesHTML(max) {
    if (max > 12) return `<span style="font-weight:700;color:#7d1f1b;">${max} usos</span>`;
    return Array.from({ length: max }, () => `<span style="display:inline-block;width:10px;height:10px;border:1.3px solid #7d1f1b;margin-left:3px;vertical-align:-1px;background:#fff;"></span>`).join("");
  }
  function headerRow(leftHTML, max, tag) {
    const right = max ? `<div style="text-align:right;white-space:nowrap;flex:none;">${boxesHTML(max)}${tag ? `<div style="font-size:9px;color:#66584b;">&#8635; ${esc(tag)}</div>` : ""}</div>` : "";
    return `<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;"><div>${leftHTML}</div>${right}</div>`;
  }
  function featureLiHTML(it, comp, ce, n) {
    const lookupName = it.rawName || it.name;
    const info = usesInfo(it.desc, comp, ce, lookupName), left = `<strong>Niv. ${it.lvl}: ${esc(it.name)}</strong>`;
    const body = it.desc ? boldMech(esc(mechSnip(info.scale ? dropScaleSentences(it.desc) : it.desc, n))) : "";
    const badges = info.badges.map(b => `<span style="color:#7d1f1b;font-weight:700;">[${b}]</span>`).join(" ");
    return headerRow(left, info.max, info.tag) + (body ? `<div>${body}${badges ? " " + badges : ""}${!info.max && info.tag ? ` <span style="color:#7d1f1b;">&#8635; ${esc(info.tag)}</span>` : ""}</div>` : (badges ? `<div>${badges}</div>` : ""));
  }
  function itemPrintHeader(titleHTML, it) {
    const max = it.usosMax || 0; return headerRow(titleHTML, max, max ? recLabel(it.rec) !== "Sin recarga" ? recLabel(it.rec) : "" : "");
  }
  function sheetExtraBoxesHTML() {
    const lines = n => Array.from({ length: n }, () => `<div class="dnd-line"></div>`).join("");
    const mi = (char.magicItems || []).filter(x => x.nombre || x.desc), ca = (char.customAbilities || []).filter(x => x.nombre || x.desc);
    return `
      <div class="dnd-box p2-magic">
        <div class="dnd-box-title">Armas y Objetos Mágicos</div>
        ${mi.map(it => `<div style="margin-bottom:6px;">${itemPrintHeader(`<strong>${esc(it.nombre || "Sin nombre")}</strong>${it.bonus ? " [" + esc(it.bonus) + "]" : ""}${it.sinton ? " · Sintonizado" : ""}`, it)}${it.desc ? `<div class="pre-wrap">${boldMech(esc(it.desc))}</div>` : ""}</div>`).join("")}
        ${lines(mi.length ? 2 : 4)}
      </div>
      <div class="dnd-box p2-custom">
        <div class="dnd-box-title">Habilidades Especiales</div>
        ${ca.map(it => `<div style="margin-bottom:6px;">${itemPrintHeader(`<strong>${esc(it.nombre || "Sin nombre")}</strong>${it.usos && !it.usosMax ? " (" + esc(it.usos) + ")" : ""}`, it)}${it.desc ? `<div class="pre-wrap">${boldMech(esc(it.desc))}</div>` : ""}</div>`).join("")}
        ${lines(ca.length ? 2 : 4)}
      </div>`;
  }

  // =========================================================================
  // TRASFONDO: parte mecánica (competencias, idiomas y efecto del rasgo)
  // =========================================================================
  function cleanTxt(t) { return String(t || "").replace(/[.\s]+$/, "").trim(); }
  function bgMechParts(bg) {
    if (!bg) return [];
    const parts = [];
    let hab = Array.isArray(bg.habilidades_fijas) && bg.habilidades_fijas.length ? bg.habilidades_fijas.join(", ") : cleanTxt(bg.habilidades);
    const he = bg.habilidades_elegibles;
    if (he && he.cantidad) hab += (hab ? " + " : "") + "elige " + he.cantidad + (he.opciones && !he.opciones.includes("Cualquiera") ? " de " + he.opciones.join(", ") : "");
    if (hab) parts.push(`<strong>Habilidades:</strong> ${esc(hab)}`);
    const tools = cleanTxt(bg.herramientas), langs = cleanTxt(bg.idiomas);
    if (tools && !/^(ninguna?|—|-)$/i.test(tools)) parts.push(`<strong>Herramientas:</strong> ${esc(tools)}`);
    return parts;
  }
  function bgMechParagraphHTML(comp) {
    const bg = comp.bg; if (!bg) return "";
    const parts = bgMechParts(bg), bf = bgFeature(bg);
    if (!parts.length && !(bf && bf.name)) return "";
    return `<div style="margin-bottom:6px;padding-bottom:5px;border-bottom:1px dotted #cfc3b0;">
      ${parts.length ? `<div>${parts.join(" &middot; ")}</div>` : ""}
      ${bf && bf.name ? `<div><strong>Rasgo — ${esc(bf.name)}:</strong> ${bf.desc ? boldMech(esc(bf.desc)) : ""}</div>` : ""}
    </div>`;
  }


  function calcWeaponBonuses(w, comp) {
    const eqWeapons = (DATA.equipo && DATA.equipo.armas) || [];
    const catMatch = eqWeapons.find(x => norm(x.nombre) === norm(w.name));
    const isProfLegal = !catMatch || comp.isWeaponAllowed(catMatch);
    const propsN = norm((w.props || "") + " " + (catMatch ? (catMatch.propiedades || "") + " " + (catMatch.categoria || "") : ""));
    const isRange = propsN.includes("distancia") || propsN.includes("municion");
    const isThrown = propsN.includes("arrojadiza");
    const isTwoHand = propsN.includes("dos manos") || propsN.includes("pesada");
    const styles = (comp.classOpts && comp.classOpts.activeStyles) || new Set();

    let styleAtk = 0, styleDmg = 0;
    const notes = [];
    if (isRange && styles.has("arqueria")) { styleAtk += 2; notes.push("Arquería +2 atq"); }
    if (!isRange && !isTwoHand && styles.has("duelo")) { styleDmg += 2; notes.push("Duelo +2 daño"); }
    if (isThrown && styles.has("arrojadizas") && !(!isRange && !isTwoHand && styles.has("duelo"))) { styleDmg += 2; notes.push("Arrojadiza +2 daño"); }

    const atkExtra = Number(w.atkExtra) || 0;
    const dmgExtra = Number(w.dmgExtra) || 0;
    if (atkExtra) notes.push(`Atq ${fmtMod(atkExtra)}`);
    if (dmgExtra) notes.push(`Daño ${fmtMod(dmgExtra)}`);
    const atkMod = (comp.mods[w.stat] || 0) + (w.prof && isProfLegal ? comp.profBonus : 0) + (Number(w.magic) || 0) + styleAtk + atkExtra;
    const dmgMod = (comp.mods[w.stat] || 0) + (Number(w.magic) || 0) + styleDmg + dmgExtra;
    return { isProfLegal, atkMod, dmgMod, styleNote: notes.join(", ") };
  }


  // =========================================================================
  // MOTOR DE EQUIPO INICIAL (DETECCIÓN EN EQUIPO/INVENTARIO + ADICIÓN 1-CLIC)
  // =========================================================================
  function matchAliases(textNorm, aliases, exclude) {
    if (exclude && exclude.some(ex => textNorm.includes(ex))) return false;
    return (aliases || []).some(a => textNorm.includes(a));
  }
  function findCatArmor(g) {
    return ((DATA.equipo && DATA.equipo.armaduras) || []).find(a => matchAliases(norm(a.nombre), g.match, g.exclude)) || null;
  }
  function findCatWeapon(g) {
    return ((DATA.equipo && DATA.equipo.armas) || []).find(w => matchAliases(norm(w.nombre), g.match, g.exclude)) || null;
  }
  function isBgEquipmentPresent(bg) {
    if (!bg || !bg.equipo) return false;
    const prefix = norm(bg.nombre + ":");
    const sample = norm(bg.equipo).slice(0, 32).trim();
    return (char.inventory || []).some(line => {
      const nl = norm(line);
      return nl.startsWith(prefix) || (sample.length >= 10 && nl.includes(sample));
    });
  }
  function isGrantAllowedByProf(g, comp) {
    if (g.type === "armor") {
      const arm = findCatArmor(g);
      return !arm || comp.perms.armors.has(arm.categoria);
    }
    if (g.type === "shield") return comp.perms.armors.has("Escudo");
    if (g.type === "weapon") {
      const w = findCatWeapon(g);
      return !w || comp.isWeaponAllowed(w);
    }
    return true;
  }
  function findGrantMatchIndex(g, usedW, usedI) {
    if (g.type === "armor") {
      const arm = findCatArmor(g);
      return (arm && char.armorMode === "eq:" + arm.id) ? "armor" : null;
    }
    if (g.type === "shield") return char.useShield ? "shield" : null;
    if (g.type === "weapon") {
      const idx = (char.weapons || []).findIndex((w, i) => !usedW.has(i) && matchAliases(norm(w.name), g.match, g.exclude));
      return idx >= 0 ? { kind: "w", idx } : null;
    }
    if (g.type === "customWeapon") {
      const target = norm(g.name);
      const idx = (char.weapons || []).findIndex((w, i) => !usedW.has(i) && norm(w.name).includes(target));
      return idx >= 0 ? { kind: "w", idx } : null;
    }
    if (g.type === "kit") {
      const kit = ((DATA.equipo && DATA.equipo.kits_inicio) || []).find(k => k.id === g.id);
      const aliases = [...(g.aliases || [])];
      if (kit) aliases.push(norm(kit.nombre));
      const idx = (char.inventory || []).findIndex((line, i) => !usedI.has(i) && matchAliases(norm(line), aliases, g.exclude));
      return idx >= 0 ? { kind: "i", idx } : null;
    }
    if (g.type === "tool" || g.type === "adv" || g.type === "inv") {
      const idx = (char.inventory || []).findIndex((line, i) => !usedI.has(i) && matchAliases(norm(line), g.match, g.exclude));
      return idx >= 0 ? { kind: "i", idx } : null;
    }
    return null;
  }
  function evalStartingSlots(slots, comp) {
    const usedW = new Set(), usedI = new Set();
    return (slots || []).map(choices => {
      let chosenChoice = null;
      for (const ch of choices) {
        if (!ch.grants || !ch.grants.length) continue;
        const tempW = new Set(usedW), tempI = new Set(usedI);
        let allPresent = true;
        for (const g of ch.grants) {
          const hit = findGrantMatchIndex(g, tempW, tempI);
          if (!hit) { allPresent = false; break; }
          if (hit.kind === "w") tempW.add(hit.idx);
          if (hit.kind === "i") tempI.add(hit.idx);
        }
        if (allPresent) {
          tempW.forEach(x => usedW.add(x));
          tempI.forEach(x => usedI.add(x));
          chosenChoice = ch;
          break;
        }
      }
      return { choices, chosenChoice };
    });
  }
  function renderStartingEquipmentBox(comp) {
    const fcName = comp.firstClass ? comp.firstClass.cl.nombre : "";
    const se = STARTING_EQUIPMENT[fcName];
    const hasBgEq = !!(comp.bg && comp.bg.equipo);
    if (!se && !hasBgEq) return "";

    const evaluated = se ? evalStartingSlots(se.slots, comp) : [];
    const bgPresent = hasBgEq ? isBgEquipmentPresent(comp.bg) : false;

    return `
      <div class="start-eq-box">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <strong>&#127890; Referencia de Equipo Inicial — ${esc(fcName)} (Nivel 1)</strong>
          <span style="font-size:11px;color:var(--ink-muted);">Añade directo con 1 clic (detecta automáticamente lo que ya tienes)${se && se.gold ? ` &bull; Oro alternativo: <strong>${esc(se.gold)}</strong>` : ""}</span>
        </div>
        ${evaluated.length ? `
          <ul class="start-eq-list">
            ${evaluated.map((slot, sIdx) => {
              if (slot.chosenChoice) {
                return `
                  <li class="start-eq-row done">
                    <span class="tag tag-ok">&#10004; En tu equipo</span>
                    <strong>${esc(slot.chosenChoice.label)}</strong>
                    <span style="font-size:10.5px;color:var(--ink-muted);margin-left:auto;">(si lo quitas abajo podrás elegir otra opción)</span>
                  </li>`;
              }
              return `
                <li class="start-eq-row">
                  ${slot.choices.map((ch, cIdx) => {
                    const hasAction = ch.grants && ch.grants.length > 0;
                    const allowed = !hasAction || ch.grants.every(g => isGrantAllowedByProf(g, comp));
                    return `${cIdx > 0 ? `<span class="start-eq-or">o</span>` : ""}<span class="start-eq-opt"><span>${esc(ch.label)}</span>${
                      hasAction
                        ? (allowed
                            ? `<button class="btn btn-primary btn-sm start-eq-btn" onclick="addStartingChoice(${sIdx},${cIdx})">+ Añadir</button>`
                            : `<span class="tag" style="font-size:10px;">&#128274; Sin competencia</span>`)
                        : ""
                    }</span>`;
                  }).join("")}
                </li>`;
            }).join("")}
          </ul>` : ""}
        ${hasBgEq ? `
          <div style="margin-top:7px;padding-top:6px;border-top:1px dotted var(--border);display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <div><strong>Trasfondo (${esc(fixName(comp.bg.nombre))}):</strong> ${esc(comp.bg.equipo)}</div>
            ${bgPresent
              ? `<span class="tag tag-ok">&#10004; En tu inventario</span>`
              : `<button class="btn btn-primary btn-sm start-eq-btn" onclick="copyBgEquipment()">+ Añadir al Inventario</button>`}
          </div>` : ""}
      </div>`;
  }

  function renderEquipoTab(comp) {
    const eq = DATA.equipo || {};
    const armors = (eq.armaduras || []).filter(a => a.categoria !== "Escudo");
    const weaponsCatalog = eq.armas || [];
    const allowedWeapons = weaponsCatalog.filter(w => comp.isWeaponAllowed(w));
    const blockedWeapons = weaponsCatalog.filter(w => !comp.isWeaponAllowed(w));
    if (allowedWeapons.length && !allowedWeapons.some(w => w.id === Number(UI.weaponSelectId))) {
      UI.weaponSelectId = allowedWeapons[0].id;
    }

    // Construir lista filtrada/bloqueada para selector de inventario según categoría
    const rawCatItems = eq[UI.itemSelectCat] || [];
    const catCheckFn = UI.itemSelectCat === "kits_inicio"
      ? (it => comp.perms.kits.has(it.id))
      : UI.itemSelectCat === "herramientas"
        ? (it => comp.isToolAllowed(it))
        : UI.itemSelectCat === "objetos_aventurero"
          ? (it => comp.isAdvObjectAllowed(it))
          : (() => true);

    const allowedCatItems = rawCatItems.filter(catCheckFn);
    const blockedCatItems = rawCatItems.filter(it => !catCheckFn(it));
    if (allowedCatItems.length && !allowedCatItems.some(it => it.id === Number(UI.itemSelectId))) {
      UI.itemSelectId = allowedCatItems[0].id;
    }

    const canShield = comp.perms.armors.has("Escudo");

    return `
      ${renderStartingEquipmentBox(comp)}
      <div class="callout" style="margin-top:0;margin-bottom:14px;">
        <strong>Competencias activas de tu personaje (las demás opciones se bloquean automáticamente para evitar errores):</strong><br>
        <span class="tag tag-accent">Armaduras: ${esc(comp.armorsList.join(", ") || "Ninguna")}</span>
        <span class="tag tag-accent">Armas: ${esc(comp.weaponsList.join("; ") || "Ninguna")}</span>
        <span class="tag tag-gold">Herramientas/Kits: ${esc(comp.toolsSummary.join(", ") || "Ninguna")}</span>
        ${comp.perms.druidNoMetal ? `<span class="tag tag-err">Nota Druida: no usa armaduras ni escudos de metal</span>` : ""}
        ${comp.perms.defensorOnlyShield ? `<span class="tag tag-gold">Nota Defensor: combate exclusivo con escudos (daño 1d4 a 1d12 según nivel)</span>` : ""}
        ${comp.armorStrWarn ? `<span class="tag tag-err">&#9888; ${esc(comp.armorStrWarn)}</span>` : ""}
        ${comp.armorStealthDisadv ? `<span class="tag tag-gold">Desventaja en Sigilo (por armadura)</span>` : ""}
      </div>

      <div class="grid-2">
        <!-- DEFENSA Y ARMAS -->
        <div class="panel">
          <div class="panel-head">
            <h2>Armadura, Escudo y Ataques</h2>
            <span class="tag tag-accent">CA: ${comp.ac}</span>
          </div>
          <div class="panel-body">
            <div class="callout" style="margin-top:0;">
              <div style="display:grid;grid-template-columns:1fr auto;gap:10px;align-items:center;">
                <div>
                  <label style="display:block;font-size:12px;font-weight:700;margin-bottom:3px;">Armadura / Defensa:</label>
                  <select style="width:100%;" onchange="charSet('armorMode', this.value)">
                    <option value="none" ${char.armorMode==="none"?"selected":""}>Sin armadura (10 + DES)</option>
                    ${!IS_HB ? `<option value="barb" ${char.armorMode==="barb"?"selected":""} ${comp.perms.barbUnarmored?"":"disabled"}>Defensa sin Armadura — Bárbaro (10 + DES + CON)${comp.perms.barbUnarmored?"":" [Bloqueado: requiere Bárbaro]"}</option>` : ""}
                    ${!IS_HB ? `<option value="monk" ${char.armorMode==="monk"?"selected":""} ${comp.perms.monkUnarmored?"":"disabled"}>Defensa sin Armadura — Monje (10 + DES + SAB)${comp.perms.monkUnarmored?"":" [Bloqueado: requiere Monje]"}</option>` : ""}
                    ${IS_OF ? `<option value="draconic" ${char.armorMode==="draconic"?"selected":""} ${comp.perms.draconicUnarmored?"":"disabled"}>Resistencia Dracónica — Hechicero (13 + DES)${comp.perms.draconicUnarmored?"":" [Bloqueado: requiere Sangre Dracónica]"}</option>` : ""}
                    ${IS_HB ? `<option value="luchador" ${char.armorMode==="luchador"?"selected":""} ${comp.perms.luchadorUnarmored?"":"disabled"}>Presencia Escénica — El Luchador (10 + CON + CAR)${comp.perms.luchadorUnarmored?"":" [Bloqueado: requiere El Luchador]"}</option>` : ""}
                    ${IS_RO ? `<option value="asura" ${char.armorMode==="asura"?"selected":""} ${comp.perms.asuraUnarmored?"":"disabled"}>Cuerpo de Acero — Camino del Asura (10 + FUE + SAB)${comp.perms.asuraUnarmored?"":" [Bloqueado: requiere Monje Asura N3+]"}</option>` : ""}
                    ${IS_RO ? `<option value="libroProfesor" ${char.armorMode==="libroProfesor"?"selected":""} ${comp.perms.libroProfesor?"":"disabled"}>Libro Avanzado — Escuela del Profesor (13 + DES)${comp.perms.libroProfesor?"":" [Bloqueado: requiere Mago Profesor N2+]"}</option>` : ""}
                    <option value="mage" ${char.armorMode==="mage"?"selected":""} ${comp.perms.mageArmor?"":"disabled"}>Armadura de Mago (13 + DES)${comp.perms.mageArmor?"":" [Bloqueado: sin acceso]"}</option>
                    <option value="natural" ${char.armorMode==="natural"?"selected":""} ${comp.perms.naturalArmor?"":"disabled"}>Armadura Natural Racial${comp.perms.naturalArmor?"":" [Bloqueado: tu raza no posee]"}</option>
                    <optgroup label="Armaduras del Manual (bloqueadas si no eres competente)">
                      ${armors.map(a => {
                        const ok = comp.perms.armors.has(a.categoria);
                        return `<option value="eq:${a.id}" ${char.armorMode==="eq:"+a.id?"selected":""} ${ok?"":"disabled"}>${ok ? "" : "🔒 "}${esc(a.nombre)} [${esc(a.categoria)}] — CA ${esc(a.ca)}${ok ? "" : " (Sin competencia)"}</option>`;
                      }).join("")}
                    </optgroup>
                  </select>
                </div>
                <label style="font-size:12.5px;font-weight:700;padding-top:16px;opacity:${canShield?1:0.45};" title="${canShield?'Añade +2 a tu CA':'Bloqueado: no tienes competencia con escudos'}">
                  <input type="checkbox" ${char.useShield?"checked":""} ${canShield?"":"disabled"} onchange="charSet('useShield', this.checked)"> Escudo (+2)
                </label>
              </div>
              <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px;align-items:center;font-size:12px;">
                <label>Bono CA: <input type="number" style="width:58px;" value="${char.acBonus}" onchange="charSet('acBonus', Number(this.value))"></label>
                <label>Bono Ini: <input type="number" style="width:58px;" value="${char.initBonus}" onchange="charSet('initBonus', Number(this.value))"></label>
                <label>Bono Vel: <input type="number" style="width:62px;" value="${char.speedBonus}" onchange="charSet('speedBonus', Number(this.value))"></label>
                <span style="color:var(--ink-muted);">Fórmula: <strong>${esc(comp.acFormula)}</strong></span>
              </div>
            </div>

            <h3 style="margin:14px 0 6px;font-size:0.98rem;color:var(--accent);">Armas Competentes (${allowedWeapons.length} disponibles / ${blockedWeapons.length} bloqueadas)</h3>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
              <select style="flex:1;min-width:200px;" onchange="UI_set('weaponSelectId', Number(this.value), true)">
                <optgroup label="Armas con competencia (${allowedWeapons.length})">
                  ${allowedWeapons.map(w => `<option value="${w.id}" ${Number(UI.weaponSelectId)===w.id?"selected":""}>${esc(w.nombre)} (${esc(w.dano)} | ${esc(w.propiedades)})</option>`).join("")}
                </optgroup>
                ${blockedWeapons.length ? `
                  <optgroup label="Bloqueadas (sin competencia por raza/clase)">
                    ${blockedWeapons.map(w => `<option value="${w.id}" disabled>🔒 ${esc(w.nombre)} [${esc(w.categoria)}]</option>`).join("")}
                  </optgroup>
                ` : ""}
              </select>
              <button class="btn btn-primary btn-sm" onclick="addCatalogWeapon()" ${allowedWeapons.length?"":"disabled"}>+ Equipar arma</button>
              <button class="btn btn-sm" onclick="addCustomWeapon()">+ Ataque natural / especial</button>
            </div>

            ${(char.weapons || []).map((w, i) => {
              const wm = calcWeaponBonuses(w, comp);
              return `
                <div class="subcard" data-weapon-card="${i}" style="padding:8px 10px;${!wm.isProfLegal?'border-color:var(--err);background:var(--err-soft);':''}">
                  <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;justify-content:space-between;">
                    <input type="text" value="${esc(w.name)}" style="font-weight:700;width:155px;" oninput="setWeaponField(${i},'name',this.value)" onchange="setWeaponField(${i},'name',this.value)">
                    <select onchange="setWeaponField(${i},'stat',this.value)">
                      ${STATS.map(s => `<option value="${s.key}" ${w.stat===s.key?"selected":""}>${s.key}</option>`).join("")}
                    </select>
                    <label style="font-size:11.5px;"><input type="checkbox" ${w.prof && wm.isProfLegal?"checked":""} ${wm.isProfLegal?"":"disabled"} onchange="setWeaponField(${i},'prof',this.checked)"> Comp.</label>
                    <label style="font-size:11px;" title="Bono mágico (suma a ataque y daño)">Mág+<input type="number" min="0" max="5" style="width:42px;" value="${w.magic||0}" oninput="setWeaponField(${i},'magic',Number(this.value))" onchange="setWeaponField(${i},'magic',Number(this.value))"></label>
                    <label style="font-size:11px;" title="Modificador independiente solo a la tirada de ataque (ej. -5 por Francotirador o Gran Experto en Armas)">Atq&plusmn;<input type="number" min="-20" max="20" style="width:48px;" value="${w.atkExtra||0}" oninput="setWeaponField(${i},'atkExtra',Number(this.value))" onchange="setWeaponField(${i},'atkExtra',Number(this.value))"></label>
                    <label style="font-size:11px;" title="Modificador independiente solo al daño (ej. +10 por Francotirador o Gran Experto en Armas)">Daño&plusmn;<input type="number" min="-20" max="20" style="width:48px;" value="${w.dmgExtra||0}" oninput="setWeaponField(${i},'dmgExtra',Number(this.value))" onchange="setWeaponField(${i},'dmgExtra',Number(this.value))"></label>
                    <input type="text" value="${esc(w.damage)}" style="width:118px;" oninput="setWeaponField(${i},'damage',this.value)" onchange="setWeaponField(${i},'damage',this.value)">
                    <button class="btn btn-sm" onclick="dupWeapon(${i})" title="Duplicar arma (ideal para crear versión Francotirador / Gran Experto)">Dup.</button>
                    <button class="btn btn-sm btn-danger" onclick="removeWeapon(${i})">&#10005;</button>
                  </div>
                  <div style="margin-top:5px;font-size:11.5px;display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;color:var(--ink-muted);">
                    <span data-weapon-readout="${i}">Ataque: <strong style="color:var(--accent);">${fmtMod(wm.atkMod)}</strong> &bull; Daño: <strong style="color:var(--ink);">${esc(w.damage)} ${wm.dmgMod ? fmtMod(wm.dmgMod) : ""}</strong>${wm.styleNote ? ` <span class="tag tag-ok">${esc(wm.styleNote)}</span>` : ""}</span>
                    <span data-weapon-status="${i}">${!wm.isProfLegal ? '<strong style="color:var(--err);">Sin competencia con tu clase/raza actual</strong>' : esc(w.props || "")}</span>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        </div>

        <!-- KITS, HERRAMIENTAS E INVENTARIO -->
        <div class="panel">
          <div class="panel-head">
            <h2>Kits, Herramientas, Objetos y Monedas</h2>
            <span class="tag ${comp.carryUsed > comp.carryMax ? 'tag-err' : comp.carryUsed > comp.carryMax * 0.8 ? 'tag-gold' : 'tag-ok'}" title="Peso de armadura, escudo, armas y objetos reconocidos del catálogo">Carga: ${comp.carryUsed} / ${comp.carryMax} lb${comp.isPowerfulBuild ? " (×2)" : ""}</span>
          </div>
          <div class="panel-body">
            <div style="margin-bottom:10px;">
              <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--ink-muted);">
                <span>Capacidad de carga (FUE ${comp.totals.FUE} × ${comp.isPowerfulBuild ? "30" : "15"} lb)</span>
                <strong>${comp.carryUsed > comp.carryMax ? "&#9888; Sobrecargado" : Math.round((comp.carryUsed / Math.max(1, comp.carryMax)) * 100) + "%"}</strong>
              </div>
              <div class="carry-bar"><div class="carry-fill ${comp.carryUsed > comp.carryMax ? 'over' : comp.carryUsed > comp.carryMax * 0.8 ? 'warn' : ''}" style="width:${Math.min(100, Math.round((comp.carryUsed / Math.max(1, comp.carryMax)) * 100))}%"></div></div>
            </div>
            <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-bottom:12px;">
              ${[["pc","PC"],["pp","PP"],["pe","PE"],["po","PO"],["ppt","PPT"]].map(([k, lbl]) => `
                <div class="derived-box" style="text-align:center;padding:5px;">
                  <div class="lbl">${lbl}</div>
                  <input type="number" min="0" style="width:100%;text-align:center;margin-top:3px;font-weight:700;" value="${char.coins[k]||0}" oninput="setCoin('${k}', Number(this.value))" onchange="setCoin('${k}', Number(this.value))">
                </div>
              `).join("")}
            </div>

            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
              <select onchange="setEquipCat(this.value)">
                <option value="kits_inicio" ${UI.itemSelectCat==="kits_inicio"?"selected":""}>Kits de Inicio (según clase)</option>
                <option value="herramientas" ${UI.itemSelectCat==="herramientas"?"selected":""}>Herramientas / Kits / Instrumentos</option>
                <option value="objetos_aventurero" ${UI.itemSelectCat==="objetos_aventurero"?"selected":""}>Objetos y Focos de Aventurero</option>
                <option value="monturas" ${UI.itemSelectCat==="monturas"?"selected":""}>Monturas</option>
              </select>
              <select style="flex:1;min-width:170px;" onchange="UI_set('itemSelectId', Number(this.value), true)">
                ${allowedCatItems.length ? `
                  <optgroup label="Permitidos para tu personaje (${allowedCatItems.length})">
                    ${allowedCatItems.map(it => `<option value="${it.id}" ${Number(UI.itemSelectId)===it.id?"selected":""}>${esc(it.nombre)} (${esc(it.coste)})</option>`).join("")}
                  </optgroup>
                ` : `<option value="" disabled selected>Ninguno disponible en esta categoría</option>`}
                ${blockedCatItems.length ? `
                  <optgroup label="Bloqueados (no corresponden a tu raza/clase/trasfondo)">
                    ${blockedCatItems.map(it => `<option value="${it.id}" disabled>🔒 ${esc(it.nombre)}</option>`).join("")}
                  </optgroup>
                ` : ""}
              </select>
              <button class="btn btn-primary btn-sm" onclick="addCatalogItem()" ${allowedCatItems.length?"":"disabled"}>+ Añadir</button>
            </div>

            ${allowedCatItems.length === 0 ? `
              <div class="callout callout-warn" style="margin-top:0;margin-bottom:8px;">
                Tu combinación actual de raza, clase y trasfondo no otorga competencias en <strong>${UI.itemSelectCat === "herramientas" ? "Herramientas / Kits / Instrumentos" : "esta categoría"}</strong>.
              </div>
            ` : ""}

            <div data-scroll-key="inv-list" style="max-height:230px;overflow-y:auto;border:1px solid var(--border);border-radius:5px;margin-bottom:10px;">
              ${(char.inventory || []).length === 0
                ? `<div style="padding:14px;color:var(--ink-muted);text-align:center;">Inventario vacío.</div>`
                : char.inventory.map((item, i) => `
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding:6px 9px;border-bottom:1px solid var(--border);">
                    <span style="font-size:12px;">${esc(item)}</span>
                    <button class="btn btn-sm btn-danger" onclick="removeInvItem(${i})">&#10005;</button>
                  </div>
                `).join("")}
            </div>

            <div style="display:flex;gap:6px;margin-bottom:10px;">
              <input type="text" id="customInvInput" style="flex:1;" placeholder="Añadir objeto personalizado o botín de campaña...">
              <button class="btn btn-sm" onclick="addCustomInvItem()">+ Agregar</button>
            </div>

            <label style="display:block;font-size:12px;font-weight:700;margin-bottom:3px;">Objetos mágicos / Notas de equipo:</label>
            <textarea rows="3" oninput="charSetQuiet('equipmentNotes', this.value)" onchange="charSetQuiet('equipmentNotes', this.value)" placeholder="Objetos vinculados, infusiones, tesoros...">${esc(char.equipmentNotes)}</textarea>
          </div>
        </div>
      </div>
      ${extraPanelsHTML()}
    `;
  }

  // =========================================================================
  // PESTAÑA 6: GRIMORIO (VACÍO Y BLOQUEADO SI NO TIENE ACCESO A MAGIA)
  // =========================================================================
  // =========================================================================
  // HECHIZOS PERSONALIZADOS
  // =========================================================================
  function customToSpell(c) {
    return { id: "c" + c.cid, cid: c.cid, custom: true, nombre: c.nombre, nivel: Number(c.nivel) || 0, escuela: c.escuela || "—",
      tiempo_lanzamiento: c.tiempo || "—", alcance: c.alcance || "—", componentes: { texto: c.componentes || "—" },
      duracion: c.duracion || "—", concentracion: !!c.concentracion, ritual: !!c.ritual, descripcion: c.descripcion || "",
      en_niveles_superiores: "", clases: [], cuenta: c.cuenta !== false };
  }
  function jid(id) { return typeof id === "string" ? "'" + id + "'" : id; }
  function findAnySpell(id) {
    if (typeof id === "string" && id[0] === "c") { const c = (char.customSpells || []).find(x => "c" + x.cid === id); return c ? customToSpell(c) : null; }
    return (DATA.hechizos || []).find(x => x.id === id) || null;
  }
  window.addCustomSpell = function() {
    const g = id => document.getElementById(id);
    const nombre = (g("cs_nombre").value || "").trim();
    if (!nombre) { toast("Escribe el nombre del hechizo"); return; }
    char.customSpells = char.customSpells || [];
    const cid = (char.customSpells.reduce((m, x) => Math.max(m, x.cid), 0)) + 1;
    char.customSpells.push({ cid, nombre, nivel: Number(g("cs_nivel").value) || 0, escuela: g("cs_escuela").value, tiempo: g("cs_tiempo").value.trim(),
      alcance: g("cs_alcance").value.trim(), componentes: g("cs_comp").value.trim(), duracion: g("cs_dur").value.trim(),
      concentracion: g("cs_conc").checked, ritual: g("cs_rit").checked, descripcion: g("cs_desc").value, cuenta: g("cs_cuenta").checked, prepared: true });
    UI.csDraft = {}; saveChar(); render();
  };
  window.toggleCustomCount = function(id) {
    const c = (char.customSpells || []).find(x => "c" + x.cid === id); if (!c) return;
    c.cuenta = c.cuenta === false; saveChar(); render();
  };
  window.csd = function(el) { UI.csDraft = UI.csDraft || {}; UI.csDraft[el.id] = el.type === "checkbox" ? el.checked : el.value; };
  function customFormHTML() {
    const D = UI.csDraft || {}, esc2 = ["Abjuración", "Adivinación", "Conjuración", "Encantamiento", "Evocación", "Ilusión", "Nigromancia", "Transmutación", "Otra"];
    const inp = (id, ph, w) => `<input type="text" id="${id}" placeholder="${ph}" value="${esc(D[id] || "")}" oninput="csd(this)" style="${w || "flex:1;min-width:110px;"}">`;
    const chk = (id, label, def, bold) => `<label style="font-size:12.5px;${bold ? "font-weight:700;" : ""}"><input type="checkbox" id="${id}" ${(D[id] === undefined ? def : D[id]) ? "checked" : ""} onchange="csd(this)"> ${label}</label>`;
    return `
      <div class="panel">
        <div class="panel-head"><h2>Hechizo Personalizado</h2></div>
        <div class="panel-body">
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
            ${inp("cs_nombre", "Nombre del hechizo", "flex:2;min-width:170px;")}
            <select id="cs_nivel" onchange="csd(this)">${[0,1,2,3,4,5,6,7,8,9].map(n => `<option value="${n}" ${String(D.cs_nivel) === String(n) ? "selected" : ""}>${n === 0 ? "Truco (0)" : "Nivel " + n}</option>`).join("")}</select>
            <select id="cs_escuela" onchange="csd(this)">${esc2.map(e => `<option ${D.cs_escuela === e ? "selected" : ""}>${e}</option>`).join("")}</select>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
            ${inp("cs_tiempo", "Tiempo (1 acción)")}${inp("cs_alcance", "Alcance (30 pies)")}${inp("cs_comp", "Componentes (V, S, M)")}${inp("cs_dur", "Duración (Instantánea)")}
          </div>
          <textarea id="cs_desc" rows="3" placeholder="Descripción / efecto del hechizo" oninput="csd(this)" style="width:100%;margin-bottom:6px;">${esc(D.cs_desc || "")}</textarea>
          <div style="display:flex;gap:14px;flex-wrap:wrap;align-items:center;">
            ${chk("cs_conc", "Concentración", false)}${chk("cs_rit", "Ritual", false)}
            ${chk("cs_cuenta", "Cuenta para el límite de hechizos aprendidos / preparados", true, true)}
            <button class="btn btn-primary btn-sm" onclick="addCustomSpell()">+ Añadir al Grimorio</button>
          </div>
        </div>
      </div>`;
  }
  // =========================================================================
  // RASGOS: resúmenes breves de cada rasgo
  // =========================================================================
  function snip(t, n) {
    t = String(t || "").replace(/\s+/g, " ").replace(/^[^\p{L}\p{N}¡¿(]+/u, "").trim();
    if (t.length <= n) return t;
    const cut = t.slice(0, n), dot = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("; "), cut.lastIndexOf(": "));
    if (dot > n * 0.5) return cut.slice(0, dot + 1);
    return cut.slice(0, Math.max(cut.lastIndexOf(" "), 10)) + "…";
  }
  const FT_CACHE = {};
  // =========================================================================
  // RASGOS: lectura del texto del compendio y resúmenes de efecto
  // =========================================================================
  const CAPW = "[A-ZÁÉÍÓÚÑ][\\wáéíóúñ'’-]*", CONN = "(?:de|del|la|las|los|el|y|en|con|para|a|al)";
  const CONNS = "(?:" + CONN + "\\s+){0,2}";
  const TITLE_TAIL = new RegExp("(" + CAPW + "(?:\\s+" + CONNS + CAPW + ")*)\\s*$");
  function parseHeads(text) {
    if (!text) return []; if (FT_CACHE[text]) return FT_CACHE[text];
    const cutIdx = text.indexOf("Lista Base de Conjuros");
    const cleanText = cutIdx >= 0 ? text.slice(0, cutIdx) : text;
    // Formato Homebrew / Novice: "Nivel X: Nombre" o "Nivel X — Nombre:"
    const hbRe = /^Nivel\s+(\d+)\s*(?:—|:)\s*([^\n]+)$/gm;
    const hm = []; let hx;
    while ((hx = hbRe.exec(cleanText))) {
      const rest = hx[2].trim();
      let title = rest, inlineBody = "";
      const colonIdx = rest.indexOf(": ");
      if (colonIdx > 0 && colonIdx < 80) { title = rest.slice(0, colonIdx).trim(); inlineBody = rest.slice(colonIdx + 2).trim(); }
      else title = rest.replace(/:$/, "").trim();
      hm.push({ t: title, l: +hx[1], a: hx.index, b: hbRe.lastIndex, inlineBody });
    }
    if (hm.length) {
      const out = hm.map((h, i) => {
        const tail = cleanText.slice(h.b, i + 1 < hm.length ? hm[i + 1].a : cleanText.length).trim();
        return { t: h.t, l: h.l, body: [h.inlineBody, tail].filter(Boolean).join(" ").trim() };
      });
      return (FT_CACHE[text] = out);
    }
    // Formato clásico del manual
    const re = /([^\n]{2,220})\n\nRasgo de Nivel (\d+)[^\n]*\n/g, m = [], out = []; let x;
    while ((x = re.exec(cleanText))) {
      let t = x[1].trim(), carry = "";
      if (t.length > 46 || /^[^A-ZÁÉÍÓÚÑ]/.test(t)) { const mm = t.match(TITLE_TAIL); if (mm) { carry = t.slice(0, mm.index).trim(); t = mm[1]; } }
      m.push({ t, l: +x[2], a: x.index, b: re.lastIndex, carry });
    }
    m.forEach((h, i) => {
      let body = cleanText.slice(h.b, i + 1 < m.length ? m[i + 1].a : cleanText.length).trim();
      if (i + 1 < m.length && m[i + 1].carry) body += " " + m[i + 1].carry;
      out.push({ t: h.t, l: h.l, body });
    });
    return (FT_CACHE[text] = out);
  }
  const FT_NOISE = /^(mejora de (la )?(puntuaci[oó]n de )?caracter[ií]sticas?|aumento de (puntuaci[oó]n de )?caracter[ií]sticas?|lanzamiento de (hechizos|conjuros)|magia de pacto|(arquetipo|colegio|dominio|c[ií]rculo|camino|senda|juramento|origen|patr[oó]n|tradici[oó]n|especialidad|escuela)\b.*)$/i;
  const FT_MECH = /\d|acci[oó]n|ventaja|da[nñ]o|descanso|reacci[oó]n|turno|salvaci[oó]n|competencia|bonificador|puntos|veces|usos|pies/i;
  function effectSnip(body, n) {
    const t = String(body || "").replace(/\s+/g, " ").trim(); if (!t) return "";
    const ss = t.split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÑ¡¿(0-9])/);
    let i = 0; for (let k = 0; k < Math.min(3, ss.length); k++) { if (FT_MECH.test(ss[k])) { i = k; break; } }
    if (i > 0 && /^(Para (hacerlo|ello)|Esto|Esta|Este|Al hacerlo|En ese caso)/i.test(ss[i])) i--;
    let out = ""; for (let k = i; k < ss.length; k++) { out += (out ? " " : "") + ss[k]; if (out.length >= n * 0.7) break; }
    return out.length > n + 30 ? snip(out, n + 30) : out;
  }
  function featureItems(ce) {
    const items = [], seen = new Set();
    const clName = ce.cl ? ce.cl.nombre : "", subName = ce.sub ? ce.sub.nombre : "";
    const add = (name, lvl, desc, sub) => {
      const raw = String(name || "").trim();
      if (!raw || FT_NOISE.test(raw)) return;
      const fixed = fixName(raw, clName, lvl, sub ? subName : null);
      const k = norm(fixed) + lvl;
      if (seen.has(k)) return;
      seen.add(k);
      items.push({ lvl, name: fixed, rawName: raw, desc, sub: !!sub });
    };
    const heads = parseHeads(ce.cl.rasgos_base || "");
    if (heads.length) heads.filter(h => h.l <= ce.nivel).forEach(h => add(h.t, h.l, h.body, false));
    else (ce.cl.tabla_progresion || []).filter(r => r.nivel <= ce.nivel && r.rasgos && r.rasgos !== "—").forEach(r => String(r.rasgos).split(/,\s*(?![^()]*\))/).forEach(n => add(n, r.nivel, "", false)));
    if (ce.sub) {
      if (clName === "Novice" && subName === "Super Novice") {
        const ns = getNoviceState([ce]);
        if (ns && ns.isSuper) {
          if (ns.lvl >= 5) {
            add("Enfoque: " + (ns.enfoque === "magia" ? "Senda de la Magia" : "Senda del Acero"), 5,
              ns.enfoque === "magia" ? "Tabla de Semilanzador y +INT al daño/curación de trucos y conjuros Nv. 1–2 (1/turno)." : "Ataque Adicional (2 ataques por acción de Atacar).", true);
          }
          if (ns.catA.length) add("Catálogo A (" + ns.catA.join(", ") + ")", 3, "Paquetes de competencias elegidos como Super Novice.", true);
          const allBD = [
            ...(ns.cats.catalogo_b_pasivos || []).map(x => ({ key: "B:" + x.rasgo, name: x.rasgo, desc: x.funcionamiento })),
            ...(ns.cats.catalogo_c_activos || []).map(x => ({ key: "C:" + x.rasgo, name: x.rasgo, desc: x.funcionamiento })),
            ...(ns.cats.catalogo_d_magicos || []).map(x => ({ key: "D:" + x.rasgo, name: x.rasgo, desc: x.funcionamiento }))
          ];
          const bdByKey = new Map(allBD.map(x => [x.key, x]));
          ns.catBD.forEach(k => {
            if (k.startsWith("D:Lanzamiento:")) {
              const cln = k.replace("D:Lanzamiento:", "");
              add("Lanzamiento de Conjuros (" + cln + ")", 3, "Lista Nv. 1–2 de " + cln + " usando Inteligencia y tabla unificada de espacios.", true);
            } else if (bdByKey.has(k)) {
              const it = bdByKey.get(k);
              add(it.name, 3, it.desc, true);
            }
          });
          if (ns.lvl >= 20) add("Ángel Guardián (Guardian Angel)", 20, "Una vez por descanso largo al caer a 0 PG o como acción adicional bajo mitad de PG: recuperas mitad de PG máximos y durante 1 minuto tienes resistencia a todo daño excepto psíquico y ventaja en todas las salvaciones.", true);
        }
      } else {
        const subArr = Array.isArray(ce.sub.rasgos_por_nivel) ? ce.sub.rasgos_por_nivel : (Array.isArray(ce.sub.rasgos) ? ce.sub.rasgos : null);
        if (subArr) subArr.filter(r => (r.nivel || 0) <= ce.nivel).forEach(r => add(r.nombre || r.titulo, r.nivel || ce.nivel, r.descripcion || r.texto || "", true));
        else parseHeads(ce.sub.descripcion || "").filter(h => h.l <= ce.nivel).forEach(h => add(h.t, h.l, h.body, true));
      }
    }
    return items.sort((a, b) => a.lvl - b.lvl);
  }
  function dragonbornTraits(subName, comp) {
    const grp = getDragonGroup(subName);
    const da = (comp && comp.dragonAncestryObj) || getDragonAncestryObj(subName, char.dragonAncestry);
    const lv = (comp && comp.totalLevel) || 1;
    const pb = (comp && comp.profBonus) || 2;
    const conMod = (comp && comp.mods) ? comp.mods.CON : 0;
    const dc = 8 + conMod + pb;
    const sn = norm(subName || "");
    const out = [];

    if (grp === "phb") {
      const die = lv >= 16 ? "5d6" : lv >= 11 ? "4d6" : lv >= 6 ? "3d6" : "2d6";
      const isSangre = sn.includes("sangre");
      const isRaven = sn.includes("ravenite");
      out.push({
        name: `Ascendencia Dracónida (Dragón ${da.id})`,
        desc: `Daño de ${da.dmg}. ${isSangre || isRaven ? "Resistencia al daño reemplazada por variante de Wildemount." : "Tienes resistencia al daño de " + da.dmg + "."}`
      });
      out.push({
        name: "Arma de Aliento",
        desc: `Acción: exhalas ${da.dmg} en un ${da.area}. Tirada de salvación de ${da.save} (CD ${dc}); inflige ${die} de daño de ${da.dmg} si falla o la mitad si tiene éxito. Recuperas su uso tras un descanso corto o largo (1 uso por descanso corto o largo).`
      });
      if (isSangre) {
        out.push({ name: "Visión en la Oscuridad", desc: "Ves en luz tenue a 60 pies como brillante y en oscuridad como luz tenue." });
        out.push({ name: "Presencia Intimidante", desc: "Realizas una prueba de Intimidación o Persuasión con ventaja una vez por descanso largo." });
      } else if (isRaven) {
        out.push({ name: "Visión en la Oscuridad", desc: "Ves en luz tenue a 60 pies como brillante y en oscuridad como luz tenue." });
        out.push({ name: "Reacción Vengativa", desc: "Reacción al recibir daño de una criatura a alcance de tu arma: realizas un ataque contra ella una vez por descanso corto o largo." });
      } else {
        out.push({ name: `Resistencia al Daño (${da.dmg})`, desc: `Tienes resistencia al daño de ${da.dmg}.` });
      }
      return out;
    }

    // Fizban (Cromático, Gemático, Metálico)
    const die = lv >= 17 ? "4d10" : lv >= 11 ? "3d10" : lv >= 5 ? "2d10" : "1d10";
    out.push({
      name: `Ascendencia Dracónida (Dragón ${da.id})`,
      desc: `Resistencia al daño de ${da.dmg}.`
    });
    out.push({
      name: "Arma de Aliento",
      desc: `Al usar la acción de Atacar, reemplazas 1 ataque por una exhalación de ${da.dmg} en ${da.area}. Tirada de salvación de ${da.save} (CD ${dc}); inflige ${die} de daño de ${da.dmg} (mitad si supera). Puedes usar este rasgo un número de veces igual a tu bonificador de competencia (${pb} usos) y recuperas todos los usos tras un descanso largo.`
    });
    if (grp === "cromatico" && lv >= 5) {
      out.push({ name: "Protección Cromática", desc: `Acción: durante 1 minuto obtienes inmunidad al daño de ${da.dmg}. Una vez por descanso largo.` });
    } else if (grp === "gematico") {
      out.push({ name: "Mente Psiónica", desc: "Telepatía a 30 pies con cualquier criatura que puedas ver y entienda al menos un idioma." });
      if (lv >= 5) out.push({ name: "Vuelo Gemático", desc: "Acción adicional: manifiestas alas espectrales durante 1 minuto (velocidad de vuelo igual a caminar y puedes flotar). Una vez por descanso largo." });
    } else if (grp === "metalico" && lv >= 5) {
      out.push({ name: "Arma de Aliento Metálico", desc: `Al usar la acción de Atacar, reemplazas 1 ataque por un cono de 15 pies (CD ${dc}). Elige: Aliento Enervante (salvación de CON o incapacitado hasta tu próximo turno) o Aliento de Repulsión (salvación de FUE o empujado 20 pies y derribado). Una vez por descanso largo.` });
    }
    return out;
  }

  function genasiMpmmTraits(subName, comp) {
    const s = norm(subName || "");
    const pb = (comp && comp.profBonus) || 2;
    const out = [
      { name: "Visión en la Oscuridad", desc: "Ves a 60 pies en oscuridad como luz tenue y en luz tenue como brillante (en blanco y negro)." }
    ];
    if (s.includes("agua")) {
      out.push({ name: "Anfibio y Nado", desc: "Puedes respirar aire y agua y tienes velocidad de nado igual a tu velocidad al caminar." });
      out.push({ name: "Resistencia al Ácido", desc: "Tienes resistencia al daño por ácido." });
      out.push({ name: "Invocar a las Olas", desc: "Conoces Salpicadura Ácida. Al nivel 3 lanzas Crear o Destruir Agua una vez y al nivel 5 Caminar Sobre las Aguas una vez (descanso largo; INT, SAB o CAR; también con espacios de conjuro)." });
    } else if (s.includes("aire")) {
      out.push({ name: "Resistencia al Rayo", desc: "Tienes resistencia al daño por rayo." });
      out.push({ name: "Aliento Interminable", desc: "Puedes aguantar la respiración de forma indefinida mientras no estés incapacitado." });
      out.push({ name: "Mezclarse con el Viento", desc: "Conoces Agarre Electrizante. Al nivel 3 lanzas Caída de Pluma una vez y al nivel 5 Levitar una vez (descanso largo; INT, SAB o CAR; también con espacios de conjuro)." });
    } else if (s.includes("tierra")) {
      out.push({ name: "Marcha Terrestre", desc: "Puedes moverte por terreno difícil en suelo o piso sin gastar movimiento adicional." });
      out.push({ name: "Fusionarse con la Piedra", desc: `Conoces Guardia de Cuchillas y puedes lanzarlo como acción adicional un número de veces igual a tu bonificador de competencia (${pb} usos) por descanso largo. Al nivel 5 lanzas Pasar sin Dejar Rastro una vez por descanso largo (INT, SAB o CAR; también con espacios de conjuro).` });
    } else {
      out.push({ name: "Resistencia al Fuego", desc: "Tienes resistencia al daño por fuego." });
      out.push({ name: "Extender las Llamas", desc: "Conoces Crear Llama. Al nivel 3 lanzas Manos Ardientes una vez y al nivel 5 Filo Flamígero una vez (descanso largo; INT, SAB o CAR; también con espacios de conjuro)." });
    }
    return out;
  }

  function parseTraitsBlock(text) {
    const out = [];
    if (!text) return out;
    // Primero intentar párrafos con formato "Título: desc" o "Título. desc"
    const paras = text.split(/\n\n+/).map(p => p.trim()).filter(Boolean);
    const structured = [];
    paras.forEach(p => {
      const flatP = p.replace(/\s+/g, " ");
      const mm = flatP.match(/^([A-ZÁÉÍÓÚÑ][A-Za-zÁÉÍÓÚÑáéíóúñ0-9'’\-\s]{2,52})[:.]\s+([\s\S]+)$/);
      if (mm && mm[1].split(" ").length <= 7 && !/^(Edad|Alineamiento|Tama[nñ]o|Idiomas?|Velocidad|Aumento|Tipo|Subrazas?|Rasgos?|Elementos?)/i.test(mm[1])) {
        structured.push({ name: mm[1].trim(), desc: mm[2].trim() });
      }
    });
    if (structured.length >= Math.max(1, Math.floor(paras.length * 0.55))) return structured;

    // Respaldo: separar rasgos concatenados ("Título Con Mayúsculas texto...", tolerando 1 palabra en minúscula en el título)
    const flat = text.replace(/\s+/g, " ").trim();
    const re = new RegExp("(?:^|(?<=[.!?:] ))(" + CAPW + "(?:\\s+(?:" + CONN + "\\s+){0,2}(?:" + CAPW + "|[a-záéíóúñ]{3,16})){0,4})\\s+(?=[A-ZÁÉÍÓÚÑ¿¡])", "g");
    const simpleRe = new RegExp("(?:^|(?<=[.!?:] ))((?:" + CAPW + ")(?:\\s+" + CONNS + CAPW + "){0,4})\\s+(?=[a-záéíóúñ¿¡])", "g");
    const marks = []; let x;
    while ((x = simpleRe.exec(flat))) {
      const words = x[1].split(" ");
      if (words.length >= 2) {
        const name = words.slice(0, -1).join(" ");
        marks.push({ name, a: x.index });
      }
    }
    if (marks.length) {
      marks.forEach((mk, i) => {
        const start = mk.a + mk.name.length + 1, end = i + 1 < marks.length ? marks[i + 1].a : flat.length;
        const desc = flat.slice(start, end).trim();
        if (mk.name.length < 48 && desc.length > 15 && !/^(Edad|Alineamiento|Tama[nñ]o|Idiomas?|Velocidad|Aumento|Tipo)/i.test(mk.name)) {
          out.push({ name: mk.name, desc });
        }
      });
      if (out.length) return out;
    }
    // Último respaldo por párrafos con nombre en minúsculas (ej. Goliath Legado, Cambiante)
    paras.forEach(p => {
      const flatP = p.replace(/\s+/g, " ");
      const m2 = flatP.match(/^([A-ZÁÉÍÓÚÑ][a-záéíóúñ]+(?:\s+(?:de|del|la|las|los|en|y|a)?\s*[A-Za-zÁÉÍÓÚÑáéíóúñ]+){1,4})\s+([A-ZÁÉÍÓÚÑ][\s\S]+)$/);
      if (m2 && !/^(Edad|Alineamiento|Tama[nñ]o|Idiomas?|Velocidad|Aumento|Tipo)/i.test(m2[1])) {
        out.push({ name: m2[1].trim(), desc: m2[2].trim() });
      }
    });
    return out;
  }

  function raceTraits(race, subName, comp) {
    if (!race) return [];
    const id = race.id;
    const lv = (comp && comp.totalLevel) || 1;
    const pb = (comp && comp.profBonus) || 2;
    const mods = (comp && comp.mods) || { FUE: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 };

    // 1. Manejadores dedicados para razas con opciones internas / tablas / formato especial
    if (id === 6) return dragonbornTraits(subName, comp);
    if (id === 44) return genasiMpmmTraits(subName, comp);

    if (id === 1) { // Linaje Customizado
      return [
        { name: "Dote Inicial", desc: "Obtienes una dote de tu elección a nivel 1." },
        char.customLineageTrait === "skill"
          ? { name: "Rasgo Variable (Habilidad)", desc: "Obtienes competencia en una habilidad de tu elección." }
          : { name: "Visión en la Oscuridad", desc: "Ves a 60 pies en oscuridad como luz tenue y en luz tenue como brillante." }
      ];
    }

    if (id === 4) { // Humano
      return subName === "Humano Variante"
        ? [
            { name: "Habilidad Adicional", desc: "Ganas competencia con una habilidad de tu elección." },
            { name: "Dote Inicial", desc: "Obtienes una dote de tu elección a nivel 1." }
          ]
        : [{ name: "Versatilidad Humana", desc: "+1 a todas las puntuaciones de característica y un idioma adicional a elección." }];
    }

    if (id === 8) { // Semielfo (Estándar y Variante con selector limpio)
      const base = [
        { name: "Visión en la Oscuridad", desc: "Ves en luz tenue a 60 pies como brillante y en oscuridad como luz tenue." },
        { name: "Ascendencia Feérica", desc: "Ventaja en tiradas de salvación contra ser hechizado; la magia no puede dormirte." }
      ];
      if (subName === "Semielfo Variante (Herencia Élfica)") {
        const h = HALFELF_HERITAGES.find(x => x.id === char.halfElfHeritage) || HALFELF_HERITAGES[0];
        base.push({ name: h.name, desc: h.desc });
      } else {
        base.push({ name: "Versatilidad en Habilidades", desc: "Eres competente con dos habilidades de tu elección." });
      }
      return base;
    }

    if (id === 35) { // Aasimar (Multiverso — solo la Revelación Celestial elegida)
      const sn = norm(subName || "");
      const out = [
        { name: "Visión en la Oscuridad", desc: "Ves en luz tenue a 60 pies como brillante y en oscuridad como luz tenue." },
        { name: "Resistencia Celestial", desc: "Tienes resistencia al daño necrótico y al daño radiante." },
        { name: "Manos Sanadoras", desc: `Acción: tocas a una criatura para que recupere ${pb}d4 puntos de golpe. Una vez por descanso largo.` },
        { name: "Portador de la Luz", desc: "Conoces el truco Luz (aptitud Carisma)." }
      ];
      if (lv >= 3) {
        const dc = 8 + pb + mods.CAR;
        if (sn.includes("consumo")) {
          out.push({ name: "Revelación Celestial: Consumo Radiante", desc: `Acción adicional (1 minuto, una vez por descanso largo): emites luz brillante 10 pies (tenue +10 pies); al final de tus turnos las criaturas a 10 pies reciben ${pb} daño radiante, y 1/turno infliges +${pb} daño radiante adicional al golpear.` });
        } else if (sn.includes("velo")) {
          out.push({ name: "Revelación Celestial: Velo Necrótico", desc: `Acción adicional (1 minuto, una vez por descanso largo): las criaturas no aliadas a 10 pies que te vean hacen salvación de CAR (CD ${dc}) o quedan asustadas hasta el final de tu próximo turno; 1/turno infliges +${pb} daño necrótico adicional al golpear.` });
        } else {
          out.push({ name: "Revelación Celestial: Alma Radiante", desc: `Acción adicional (1 minuto, una vez por descanso largo): obtienes velocidad de vuelo igual a tu velocidad al caminar y 1/turno infliges +${pb} daño radiante adicional al golpear.` });
        }
      }
      return out;
    }

    if (id === 38) { // Cambiaformas / Shifter (solo la Transformación elegida)
      const sf = SHIFTER_FORMS.find(x => x.id === char.shifterForm) || SHIFTER_FORMS[0];
      return [
        { name: "Instintos Bestiales", desc: "Competencia en una habilidad entre Acrobacias, Atletismo, Intimidación o Supervivencia." },
        { name: "Visión en la Oscuridad", desc: "Ves a 60 pies en oscuridad como luz tenue y en luz tenue como brillante." },
        { name: `Transformación (${sf.id})`, desc: `Acción adicional (1 minuto): ganas ${pb * 2} PG temporales. Puedes usar este rasgo un número de veces igual a tu bonificador de competencia (${pb} usos) por descanso largo. ${sf.desc}` }
      ];
    }

    if (id === 41) { // Eladrín (Multiverso — solo la Estación elegida)
      const sea = ELADRIN_SEASONS.find(x => x.id === char.eladrinSeason) || ELADRIN_SEASONS[0];
      const bestMod = Math.max(mods.INT, mods.SAB, mods.CAR);
      const dc = 8 + pb + bestMod;
      const eff = lv >= 3 ? " " + sea.descMpmm.replace("{dc}", dc).replace("{pb}", pb) : "";
      return [
        { name: "Visión en la Oscuridad", desc: "Ves a 60 pies en oscuridad como luz tenue y en luz tenue como brillante." },
        { name: "Ascendencia Feérica", desc: "Ventaja en tiradas de salvación para evitar o terminar la condición Hechizado." },
        { name: "Trance (4 horas)", desc: "Descanso largo en 4 horas de meditación; al terminar puedes cambiar tu estación y ganar 2 competencias temporales con armas o herramientas." },
        { name: `Paso Feérico (${sea.id})`, desc: `Acción adicional: te teletransportas hasta 30 pies a un espacio desocupado que puedas ver. Puedes usarlo un número de veces igual a tu bonificador de competencia (${pb} usos) por descanso largo.${eff}` }
      ];
    }

    if (id === 54) { // Kobold (Multiverso — solo el Legado elegido)
      const sn = norm(subName || "");
      const out = [
        { name: "Visión en la Oscuridad", desc: "Ves en luz tenue a 60 pies como brillante y en oscuridad como luz tenue." },
        { name: "Grito Dracónico", desc: `Acción adicional: hasta el inicio de tu próximo turno, tú y tus aliados tenéis ventaja en tiradas de ataque contra enemigos a 10 pies que puedan oírte. Puedes usar este rasgo un número de veces igual a tu bonificador de competencia (${pb} usos) por descanso largo.` }
      ];
      if (sn.includes("desafio")) out.push({ name: "Legado Kobold: Desafío", desc: "Ventaja en tiradas de salvación para evitar o terminar la condición Asustado." });
      else if (sn.includes("hechiceria")) out.push({ name: "Legado Kobold: Hechicería Draconiana", desc: "Conoces un truco a elección de la lista de Hechicero (INT, SAB o CAR)." });
      else out.push({ name: "Legado Kobold: Astucia", desc: "Competencia en una habilidad entre Conocimiento Arcano, Investigación, Medicina, Juego de Manos o Supervivencia." });
      return out;
    }

    if (id === 69) { // Simic Híbrido (mejoras elegidas en N1 y N5)
      const m1 = SIMIC_LVL1.find(x => x.id === char.simic1) || SIMIC_LVL1[0];
      const out = [
        { name: "Visión en la Oscuridad", desc: "Ves en luz tenue a 60 pies como brillante y en oscuridad como luz tenue." },
        { name: `Mejora Animal N1: ${m1.name}`, desc: m1.desc }
      ];
      if (lv >= 5) {
        const m5 = SIMIC_LVL5.find(x => x.id === char.simic5) || SIMIC_LVL5[0];
        const dc = 8 + pb + mods.CON;
        const die = lv >= 17 ? "4d10" : lv >= 11 ? "3d10" : "2d10";
        const conUses = Math.max(1, mods.CON);
        out.push({
          name: `Mejora Animal N5: ${m5.name}`,
          desc: m5.desc.replace("{dc}", dc).replace("{die}", die).replace("{conUses}", conUses)
        });
      }
      return out;
    }

    // 2. Parser general robusto (maneja encabezados ausentes, títulos pegados y subrazas concatenadas)
    const d = String(race.descripcion || "");
    const out = [];
    const subIdx = d.indexOf("\nSubrazas\n");
    const rasIdx = d.indexOf("\nRasgos\n");

    let mainBlock = "";
    if (rasIdx >= 0) {
      mainBlock = d.slice(rasIdx + 8, subIdx >= 0 ? subIdx : d.length).trim();
    } else if (subIdx < 0) {
      // Razas sin cabecera "\nRasgos\n" (ej. Githyanki 45, Githzerai 46, Shadar-Kai 59)
      const velMatch = d.match(/Velocidad:[^\n]+\n+/i);
      if (velMatch) mainBlock = d.slice(velMatch.index + velMatch[0].length).trim();
    }
    if (mainBlock) {
      parseTraitsBlock(mainBlock).forEach(t => out.push(t));
    }

    if (subName) {
      // Caso especial: Eladrín (Legado) dentro de Elfo (ID 3) -> muestra solo la estación elegida
      if (id === 3 && subName.includes("Eladrín")) {
        const sea = ELADRIN_SEASONS.find(x => x.id === char.eladrinSeason) || ELADRIN_SEASONS[0];
        const dc = 8 + pb + mods.CAR;
        const carDmg = Math.max(1, mods.CAR);
        const eff = lv >= 3 ? " " + sea.descLegado.replace("{dc}", dc).replace("{carDmg}", carDmg) : "";
        out.push({ name: `Paso Feérico (${sea.id})`, desc: `Acción adicional: te teletransportas hasta 30 pies a un espacio desocupado que puedas ver. Una vez por descanso corto o largo.${eff}` });
        return out;
      }
      // Caso especial: Tiefling Variante (Salvaje / Alado / Lengua del Diablo)
      if (id === 10 && subName.includes("Salvaje")) {
        const tv = TIEFLING_VARIANTS.find(x => x.id === char.tieflingVariant) || TIEFLING_VARIANTS[0];
        out.push({ name: `Variante: ${tv.name}`, desc: tv.desc });
        return out;
      }

      // Buscar subraza aunque su título haya quedado pegado al final de la línea anterior
      const subSection = subIdx >= 0 ? d.slice(subIdx + 10) : d;
      const escSub = subName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const mStart = subSection.match(new RegExp("(?:^|\\n|[.!?]\\s+|\\s{1,2})" + escSub + "(?:\\s*\\n|\\s+[A-ZÁÉÍÓÚÑ])"));
      if (mStart) {
        const startPos = mStart.index + mStart[0].indexOf(subName) + subName.length;
        let body = subSection.slice(startPos);
        let cut = body.length;
        (race.subrazas || []).forEach(o => {
          const o2 = typeof o === "string" ? o : o.nombre;
          if (!o2 || o2 === subName) return;
          const escO = o2.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          const mNext = body.match(new RegExp("(?:\\n|[.!?]\\s+|\\s+)" + escO + "(?:\\s*\\n|\\s+[A-ZÁÉÍÓÚÑ])"));
          if (mNext && mNext.index < cut) cut = mNext.index;
        });
        // Cortar si aparece "Variantes de Tiefling" al final de Linaje de Zariel
        const mVar = body.match(/\nVariantes de /);
        if (mVar && mVar.index < cut) cut = mVar.index;
        body = body.slice(0, cut).trim();
        // Quitar párrafo introductorio de lore si existe antes de "Aumento de Características:"
        const mAum = body.match(/Aumento de Caracter[ií]sticas?:[^\n]*\n+/i);
        if (mAum) body = body.slice(mAum.index + mAum[0].length).trim();
        parseTraitsBlock(body).forEach(t => {
          const tn = norm(t.name);
          // Evitar errata del PDF de Duergar que repite "Resistencia de los enanos"
          if (id === 2 && subName.includes("Duergar") && tn === "resistencia de los enanos") return;
          // Si la subraza mejora o reemplaza un rasgo base con el mismo nombre (ej. Visión en la Oscuridad 120 pies en Duergar o Drow), reemplazar el rasgo base en lugar de duplicarlo
          const dupIdx = out.findIndex(x => {
            const xn = norm(x.name);
            return xn === tn || (xn === "vision en la oscuridad" && tn.startsWith("vision en la oscuridad"));
          });
          if (dupIdx >= 0) out[dupIdx] = t;
          else out.push(t);
        });
      }
    }
    return out;
  }

  function bgFeature(bg) {
    if (!bg) return null; const d = String(bg.descripcion || ""), name = bg.rasgo || "";
    const m = d.match(/Rasgo:\s*([^\n]+)\n\n([\s\S]*?)(?:\n\n|$)/);
    return { name: (m && m[1].trim()) || name, desc: m ? m[2].trim() : "" };
  }
  function featureBlocksHTML(comp, descChars, budget) {
    const out = []; let used = 0;
    const head = t => `<div style="margin:6px 0 2px;font-weight:700;color:#7d1f1b;font-size:9.5px;text-transform:uppercase;letter-spacing:.4px;">${esc(t)}</div>`;
    const line = (name, desc, lvl, rawLookup) => {
      let d = ""; if (desc && used < budget) { d = effectSnip(desc, descChars); used += d.length; }
      const info = desc ? usesInfo(desc, comp, { nivel: comp.totalLevel }, rawLookup || name) : { max: 0, tag: "", badges: [] };
      const badges = (info.badges || []).map(b => `<span style="color:#7d1f1b;font-weight:700;">[${b}]</span>`).join(" ");
      return `<div style="margin:0 0 4px;">${headerRow(`<strong>${lvl ? "N" + lvl + " · " : ""}${esc(fixName(name))}</strong>`, info.max, info.tag)}${d || badges ? `<div>${d ? boldMech(esc(d)) : ""}${badges ? (d ? " " : "") + badges : ""}</div>` : ""}</div>`;
    };
    if (comp.race) {
      out.push(head("Raza: " + fixName(comp.race.nombre) + (comp.subrace ? " — " + fixName(comp.subrace.nombre) : "") + (comp.dragonAncestryObj ? " (" + comp.dragonAncestryObj.id + ")" : "")));
      out.push(`<div style="margin:0 0 3px;">Velocidad ${esc(comp.speed)} pies · Tamaño ${esc(comp.race.tamano === "Pequeño o Mediano" ? char.tamanoElegido : comp.race.tamano)}</div>`);
      raceTraits(comp.race, comp.subrace && comp.subrace.nombre, comp).filter(t => !/^idioma/i.test(t.name)).forEach(t => out.push(line(t.name, t.desc, 0)));
    }
    if (comp.chosenFeats.length) { out.push(head("Dotes")); comp.chosenFeats.forEach(cf => out.push(line(fixName(cf.feat.nombre) + (cf.statPicked ? " (+1 " + cf.statPicked + ")" : ""), cf.feat.descripcion, 0, cf.feat.nombre))); }
    if (comp.toolExp && (comp.toolExp.picked || comp.toolExp.artificer)) {
      out.push(head("Pericia con herramientas"));
      if (comp.toolExp.picked) out.push(`<div style="margin:0 0 3px;"><strong>Herramientas de ladrón</strong> ×2 — bono <strong>${fmtMod(comp.toolExp.bonus)}</strong> (competencia duplicada).</div>`);
      if (comp.toolExp.artificer) out.push(`<div style="margin:0 0 3px;"><strong>Artificiero N6</strong> — duplicas tu bonificador de competencia en las herramientas en las que eres competente.</div>`);
    }
    const bf = bgFeature(comp.bg); if (bf) { out.push(head("Trasfondo: " + fixName(comp.bg.nombre))); const bp = bgMechParts(comp.bg); if (bp.length) out.push(`<div style="margin:0 0 3px;">${bp.join(" &middot; ")}</div>`); const binfo = bf.desc ? usesInfo(bf.desc, comp, { nivel: comp.totalLevel }, bf.name) : { max: 0, tag: "" }; out.push(`<div style="margin:0 0 4px;">${headerRow(`<strong>${esc(fixName(bf.name))}</strong>`, binfo.max, binfo.tag)}<div>${boldMech(esc(bf.desc))}</div></div>`); }
    if (UI.sheetIncludePage2) out.push(`<div style="margin-top:7px;font-style:italic;color:#66584b;">Rasgos de clase y subclase: ver "Progresión Detallada" en la Hoja 2 / Hoja 3.</div>`);
    return out.join("");
  }

  // =========================================================================
  // AJUSTE DE LA HOJA A UNA PÁGINA CARTA
  // =========================================================================
  function splitPage2ToPage3IfNeeded(H, W) {
    const p2 = document.querySelector('.sheet-wrap .dnd-sheet[data-sheet-kind="page2"]');
    if (!p2) return;

    // 1. Limpiar cualquier Hoja 3 generada en un cálculo previo y restaurar la Hoja 2 original
    document.querySelectorAll('.sheet-wrap [data-auto-p3="1"]').forEach(n => n.remove());
    const p2Left = p2.querySelector("[data-p2-left]");
    const p2Right = p2.querySelector("[data-p2-right]");
    if (!p2Left || !p2Right) return;
    if (p2._origLeftHTML !== undefined) {
      p2Left.innerHTML = p2._origLeftHTML;
      p2Right.innerHTML = p2._origRightHTML;
    } else {
      p2._origLeftHTML = p2Left.innerHTML;
      p2._origRightHTML = p2Right.innerHTML;
    }

    // 2. Medir si la Hoja 2 (columna izq. o der.) cabe cómodamente con escala >= 0.80
    const COMFORT_MIN = 0.80;
    p2.style.zoom = ""; p2.style.transform = ""; p2.style.minHeight = "0";
    p2.style.setProperty("width", (W / COMFORT_MIN) + "mm", "important");
    const fitsComfortably = (p2.offsetHeight * COMFORT_MIN) <= (H * 0.985);
    if (fitsComfortably) return;

    const progBox = p2Right.querySelector(".p2-prog");
    const optsBox = p2Right.querySelector(".p2-opts");
    const optsHTML = optsBox ? optsBox.outerHTML : "";
    const classBlocks = progBox ? [...progBox.querySelectorAll(".p2-class-block")].map(blk => ({
      title: blk.dataset.classTitle || "",
      items: [...blk.querySelectorAll("li[data-prog-item]")].map(li => ({
        html: li.outerHTML,
        weight: Math.max(70, (li.textContent || "").length + 40)
      }))
    })).filter(b => b.items.length) : [];

    // 3. Reorganizar Hoja 2 en dos columnas limpias (Izq: Historia/Aliados; Der: Objetos Mágicos + Habilidades Especiales)
    const magicBox = p2Left.querySelector(".p2-magic");
    const customBox = p2Left.querySelector(".p2-custom");
    p2Right.innerHTML = "";
    if (magicBox) p2Right.appendChild(magicBox);
    if (customBox) p2Right.appendChild(customBox);

    if (!classBlocks.length && !optsHTML) return;

    const refNote = document.createElement("div");
    refNote.style.cssText = "margin-top:6px;font-style:italic;color:#66584b;font-size:9.5px;text-align:right;";
    refNote.textContent = "Progresión detallada de clase y subclase: continúa en la Hoja 3.";
    p2Right.appendChild(refNote);

    // 4. Construir Hoja 3 dedicada a doble columna balanceada (sin cortar ningún rasgo entre columnas)
    const col1Parts = [];
    const col2Parts = [];
    const optsWeight = optsBox ? Math.max(180, (optsBox.textContent || "").length) : 0;
    const totalProgWeight = classBlocks.reduce((sum, b) => sum + 60 + b.items.reduce((s2, it) => s2 + it.weight, 0), 0);
    const targetCol1 = (optsWeight + totalProgWeight) / 2;

    let acc1 = 0;
    if (optsHTML) {
      col1Parts.push(optsHTML);
      acc1 += optsWeight;
    }

    const col1Blocks = [];
    const col2Blocks = [];
    let onCol2 = acc1 >= targetCol1;

    classBlocks.forEach(blk => {
      let cur1 = [], cur2 = [];
      blk.items.forEach(it => {
        if (!onCol2 && (acc1 + it.weight * 0.55 <= targetCol1 || (cur1.length === 0 && col1Blocks.length === 0 && !optsHTML))) {
          cur1.push(it.html);
          acc1 += it.weight;
        } else {
          onCol2 = true;
          cur2.push(it.html);
        }
      });
      if (cur1.length) col1Blocks.push({ title: blk.title, items: cur1 });
      if (cur2.length) col2Blocks.push({ title: cur1.length ? `${blk.title} (cont.)` : blk.title, items: cur2 });
    });

    const renderBlocks = blocks => blocks.map(b => `
      <div style="margin-bottom:7px;">
        <strong style="color:#7d1f1b;">${esc(b.title)}</strong>
        <ul style="margin:3px 0 0 15px;padding:0;">${b.items.join("")}</ul>
      </div>`).join("");

    if (col1Blocks.length) {
      col1Parts.push(`<div class="dnd-box"><div class="dnd-box-title">Progresión Detallada por Clase</div>${renderBlocks(col1Blocks)}</div>`);
    }
    if (col2Blocks.length) {
      col2Parts.push(`<div class="dnd-box"><div class="dnd-box-title">Progresión Detallada${col1Blocks.length ? " (cont.)" : " por Clase"}</div>${renderBlocks(col2Blocks)}</div>`);
    }

    const p3 = document.createElement("div");
    p3.className = "dnd-sheet page-break";
    p3.setAttribute("data-sheet-kind", "page3-auto");
    p3.setAttribute("data-auto-p3", "1");
    p3.innerHTML = `
      <div class="dnd-banner">
        <div class="dnd-char-name">
          <div class="big">${esc(p2.dataset.charName || "Sin Nombre")}</div>
          <div class="cap">Hoja 3 — Progresión de Clase y Subclase</div>
        </div>
        <div class="dnd-banner-grid" style="grid-template-columns:1fr;">
          <div class="dnd-field">
            <div class="v">${esc(p2.dataset.jobBanner || "Sin clase")}</div>
            <div class="l">Rasgos de Clase y Subclase (Nivel Total ${esc(p2.dataset.totalLvl || "1")})</div>
          </div>
        </div>
      </div>
      <div class="dnd-cols" style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px;font-size:10px;line-height:1.42;">
        <div>${col1Parts.join("")}</div>
        <div>${col2Parts.join("")}</div>
      </div>
    `;

    const p2Anchor = p2.parentNode.classList.contains("fit-wrap") ? p2.parentNode : p2;
    p2Anchor.insertAdjacentElement("afterend", p3);
  }

  function fitSheets() {
    const mm = n => { const d = document.createElement("div"); d.style.cssText = "position:absolute;visibility:hidden;height:" + n + "mm;width:1px"; document.body.appendChild(d); const h = d.getBoundingClientRect().height; d.remove(); return h; };
    const H = mm(259), W = 200, Z = !!(window.CSS && CSS.supports && CSS.supports("zoom", "1"));
    splitPage2ToPage3IfNeeded(H, W);

    const sheets = [...document.querySelectorAll(".sheet-wrap .dnd-sheet")]; if (!sheets.length) return;
    sheets.forEach(el => {
      let wrap = el.parentNode.classList.contains("fit-wrap") ? el.parentNode : null;
      if (!wrap) {
        wrap = document.createElement("div");
        wrap.className = "fit-wrap" + (el.classList.contains("page-break") ? " page-break" : "");
        if (el.getAttribute("data-auto-p3") === "1") wrap.setAttribute("data-auto-p3", "1");
        el.classList.remove("page-break"); el.parentNode.insertBefore(wrap, el); wrap.appendChild(el);
      }
      const isSpell = !!el.querySelector(".dnd-spell-grid");
      el.style.zoom = ""; el.style.transform = ""; el.style.minHeight = "0"; el.style.setProperty("width", W + "mm", "important");
      let s = 1, nat = el.offsetHeight, fits = nat <= H * 0.985;
      if (!fits) {
        const minS = isSpell ? 0.82 : 0.62;
        for (s = 0.98; s >= minS - 1e-6; s -= 0.02) {
          el.style.setProperty("width", (W / s) + "mm", "important"); nat = el.offsetHeight;
          if (nat * s <= H * 0.985) { fits = true; break; }
        }
        if (!fits) s = Math.max(s, minS);
      }
      el.style.setProperty("width", (W / s) + "mm", "important");
      if (s < 1) { if (Z) el.style.zoom = String(s); else { el.style.transformOrigin = "top left"; el.style.transform = "scale(" + s + ")"; } }
      if (fits) { el.style.minHeight = (H / s) + "px"; wrap.style.height = H + "px"; }
      else { el.style.minHeight = "0"; wrap.style.height = (nat * s) + "px"; }
      wrap.style.width = W + "mm";
    });
  }
  window.addEventListener("beforeprint", fitSheets);
  window.addEventListener("resize", () => { if (UI.tab === "hoja") fitSheets(); });

  function renderAutoSpellsBlock(comp) {
    const auto = comp.autoSpells || { all: [], active: [], hidden: [] };
    if (!auto.all.length) return "";
    return `
      <div class="auto-spells-box">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <strong>&#10024; Conjuros Otorgados Automáticamente (${auto.active.length}${auto.hidden.length ? ` activos / ${auto.hidden.length} ocultos` : ""})</strong>
          <span style="font-size:11px;color:var(--ink-muted);">Se actualizan solos según tu raza, subclase, dotes, invocaciones y nivel &bull; No ocupan cupo de clase</span>
        </div>
        ${auto.active.length === 0
          ? `<div style="font-size:12px;color:var(--ink-muted);margin-top:6px;">Todos los conjuros automáticos están ocultos actualmente.</div>`
          : `<div class="auto-spells-grid">
              ${auto.active.map(item => `
                <div class="auto-spell-card">
                  <div style="min-width:0;">
                    <strong style="cursor:pointer;color:var(--accent);" onclick="openSpellDetail(${item.sp.id})">${esc(fixName(item.sp.nombre))}</strong>
                    <div style="font-size:10.5px;color:var(--ink-muted);">
                      ${item.sp.nivel === 0 ? "Truco" : "Niv. " + item.sp.nivel} &bull; ${esc(item.sources.join(" / "))}${item.notes.length ? " &bull; <em>" + esc(item.notes.join("; ")) + "</em>" : ""}
                    </div>
                  </div>
                  <button class="btn btn-sm" onclick="toggleHideAutoSpell(${item.sp.id})" title="Ocultar de tu grimorio y de la Hoja de Conjuros (puedes restaurarlo en cualquier momento)">Ocultar</button>
                </div>`).join("")}
            </div>`}
        ${auto.hidden.length ? `
          <div class="auto-hidden-bar">
            <strong>Ocultos (${auto.hidden.length}):</strong>
            ${auto.hidden.map(item => `<button class="btn btn-sm" style="padding:2px 7px;font-size:11px;" onclick="toggleHideAutoSpell(${item.sp.id})" title="Restaurar conjuro automático">+ ${esc(fixName(item.sp.nombre))}</button>`).join("")}
            <button class="btn btn-sm" style="padding:2px 7px;font-size:11px;margin-left:auto;" onclick="restoreAllAutoSpells()">Restaurar todos</button>
          </div>` : ""}
      </div>`;
  }

  function renderExtraSpellsSection(comp) {
    const allSpells = DATA.hechizos || [];
    const autoActiveIds = new Set((comp.autoSpells && comp.autoSpells.active || []).map(x => x.sp.id));
    const extraPickedIds = new Set((char.extraSpells || []).map(s => s.id));
    const eq = norm(UI.extraSpellSearch);
    const extraFiltered = allSpells.filter(sp => {
      if (UI.extraSpellLevel !== "" && sp.nivel !== Number(UI.extraSpellLevel)) return false;
      if (eq && !norm(sp.nombre + " " + fixName(sp.nombre) + " " + sp.escuela + " " + (sp.clases || []).join(" ") + " " + sp.descripcion).includes(eq)) return false;
      return true;
    });
    const extraList = (char.extraSpells || [])
      .map(entry => ({ entry, sp: allSpells.find(x => x.id === entry.id) }))
      .filter(x => x.sp)
      .sort((a, b) => a.sp.nivel - b.sp.nivel || a.sp.nombre.localeCompare(b.sp.nombre));

    return `
      <div class="panel">
        <div class="panel-head">
          <h2>Hechizos Otorgados y Adicionales (Sin Límite — Raza, Subclase, Dotes, Pergaminos, Objetos)</h2>
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            ${comp.autoSpells && comp.autoSpells.active.length ? `<span class="tag tag-ok">Automáticos: ${comp.autoSpells.active.length}</span>` : ""}
            <span class="tag tag-gold">Manuales: ${extraList.length} (no consumen cupo)</span>
          </div>
        </div>
        <div class="panel-body">
          ${renderAutoSpellsBlock(comp)}
          <div class="callout" style="margin-top:0;margin-bottom:10px;font-size:12px;">
            Aquí abajo puedes añadir manualmente cualquier otro conjuro que <strong>no cuente contra tu tope de clase</strong>: pergaminos copiados por un Mago en campaña, conjuros a elección de dotes/razas (ej. truco de Alto Elfo o conjuro elegido de <em>Tocado por las Hadas</em>), objetos mágicos o bendiciones.
          </div>
          <div class="grid-2">
            <div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
                <input type="text" id="extraSpellSearch" style="flex:1;min-width:140px;" placeholder="Buscar cualquier conjuro del compendio..." value="${esc(UI.extraSpellSearch)}">
                <select onchange="UI_set('extraSpellLevel', this.value)">
                  <option value="">Nivel (todos)</option>
                  <option value="0" ${UI.extraSpellLevel==="0"?"selected":""}>Truco (0)</option>
                  ${[1,2,3,4,5,6,7,8,9].map(n => `<option value="${n}" ${UI.extraSpellLevel===String(n)?"selected":""}>Nivel ${n}</option>`).join("")}
                </select>
                <select onchange="UI_set('extraSpellSource', this.value, true)" title="Etiqueta de origen al añadir">
                  ${EXTRA_SPELL_SOURCES.map(src => `<option value="${esc(src)}" ${UI.extraSpellSource===src?"selected":""}>Origen: ${esc(src)}</option>`).join("")}
                </select>
              </div>
              <div class="spell-list" data-scroll-key="extra-spells-lib" style="max-height:280px;">
                ${extraFiltered.slice(0, 80).map(sp => {
                  const picked = extraPickedIds.has(sp.id);
                  const isAuto = autoActiveIds.has(sp.id);
                  return `
                    <div class="spell-row ${picked || isAuto ? "picked" : ""}">
                      <div style="min-width:0;">
                        <strong style="cursor:pointer;color:var(--accent);" onclick="openSpellDetail(${sp.id})">${esc(fixName(sp.nombre))}</strong>${isAuto ? ` <span class="tag tag-ok">Automático</span>` : ""}
                        <div style="font-size:11px;color:var(--ink-muted);">${sp.nivel===0?"Truco":"Niv. "+sp.nivel} &bull; ${esc(sp.escuela)} &bull; ${esc((sp.clases||[]).slice(0,3).join(", "))}</div>
                      </div>
                      ${isAuto && !picked
                        ? `<button class="btn btn-sm" disabled title="Ya está incluido automáticamente arriba">Ya incluido</button>`
                        : `<button class="btn btn-sm ${picked ? "btn-danger" : "btn-primary"}" onclick="toggleExtraSpell(${sp.id})">${picked ? "Quitar" : "+ Adicional"}</button>`}
                    </div>`;
                }).join("")}
                ${extraFiltered.length > 80 ? `<div style="padding:7px;text-align:center;font-size:11px;color:var(--ink-muted);">Mostrando 80 de ${extraFiltered.length}. Escribe en el buscador para filtrar.</div>` : ""}
                ${extraFiltered.length === 0 ? `<div style="padding:14px;text-align:center;color:var(--ink-muted);">Sin resultados.</div>` : ""}
              </div>
            </div>
            <div>
              <div style="font-size:12px;font-weight:700;margin-bottom:6px;display:flex;justify-content:space-between;align-items:center;">
                <span>Mis Hechizos Adicionales Manuales (${extraList.length})</span>
                ${extraList.length ? `<button class="btn btn-sm btn-danger" onclick="clearExtraSpells()">Vaciar manuales</button>` : ""}
              </div>
              ${extraList.length === 0 ? `
                <div class="callout" style="margin:0;text-align:center;color:var(--ink-muted);">
                  Aún no has añadido hechizos adicionales manuales.
                </div>
              ` : `
                <div class="spell-list" data-scroll-key="extra-spells-mine" style="max-height:280px;">
                  ${extraList.map(({ entry, sp }) => `
                    <div class="spell-row">
                      <div style="display:flex;align-items:center;gap:7px;min-width:0;flex:1;">
                        ${sp.nivel > 0 ? `<input type="checkbox" ${entry.prepared?"checked":""} onchange="toggleExtraSpellPrepared(${sp.id})" title="Preparado / Disponible hoy">` : `<span class="tag">0</span>`}
                        <div style="min-width:0;flex:1;">
                          <strong style="cursor:pointer;color:var(--accent);" onclick="openSpellDetail(${sp.id})">${esc(fixName(sp.nombre))}</strong>
                          <div style="font-size:11px;color:var(--ink-muted);display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-top:2px;">
                            <span>${sp.nivel===0?"Truco":"Niv. "+sp.nivel}</span>
                            <input type="text" value="${esc(entry.source || "")}" placeholder="Origen (Pergamino, Objeto...)" oninput="setExtraSpellSource(${sp.id}, this.value)" onchange="setExtraSpellSource(${sp.id}, this.value)" style="font-size:11px;padding:1px 5px;width:130px;">
                          </div>
                        </div>
                      </div>
                      <button class="btn btn-sm btn-danger" onclick="toggleExtraSpell(${sp.id})">&#10005;</button>
                    </div>`).join("")}
                </div>`}
            </div>
          </div>
        </div>
      </div>`;
  }

  function renderGrimorioTab(comp) {
    if (!comp.hasMagicAccess) {
      return `
        <div class="panel">
          <div class="panel-head"><h2>Grimorio — Sin Acceso a Magia</h2></div>
          <div class="panel-body" style="text-align:center;padding:30px 20px;">
            <h3 style="margin-top:0;color:var(--accent);">Este personaje no posee capacidad para lanzar conjuros</h3>
            <p style="max-width:580px;margin:0 auto;color:var(--ink-muted);">
              Ni tu clase/subclase actual, ni tu raza, ni tus dotes otorgan acceso a magia. Para evitar confusiones, la lista de conjuros de clase y la Hoja de Conjuros permanecen desactivadas.
            </p>
            <p style="max-width:580px;margin:10px auto 14px;font-size:12.5px;color:var(--ink-muted);">
              ¿Obtuviste un conjuro en campaña mediante un objeto mágico, pergamino o bendición del DM? Puedes habilitar solo la sección de <strong>Hechizos Adicionales</strong> sin cambiar tu clase:
            </p>
            <button class="btn btn-primary btn-sm" onclick="charSet('allowExtraSpells', true)">+ Habilitar Hechizos Adicionales / Personalizados</button>
          </div>
        </div>
      `;
    }

    const allSpells = DATA.hechizos || [];
    const sq = norm(UI.spellSearch);
    const pickedIds = new Set((char.spells || []).map(s => s.id));
    const hasClassCasters = comp.casters.length > 0;

    const filtered = allSpells.filter(sp => {
      if (hasClassCasters && UI.spellClassFilter === "AUTO") {
        const fitsSome = comp.casters.some(c => {
          if (sp.subclase_exclusiva) return !!(c.extraSpellIds && c.extraSpellIds.includes(sp.id));
          if (c.extraSpellIds && c.extraSpellIds.includes(sp.id)) return true;
          return sp.nivel <= c.maxSpellLvl && (sp.clases || []).some(clName => c.spellListKeys.includes(clName));
        });
        if (!fitsSome) return false;
      } else if (UI.spellClassFilter !== "AUTO" && UI.spellClassFilter !== "") {
        if (!(sp.clases || []).includes(UI.spellClassFilter)) return false;
      }
      if (UI.spellLevelFilter !== "" && sp.nivel !== Number(UI.spellLevelFilter)) return false;
      if (sq && !norm(sp.nombre + " " + fixName(sp.nombre) + " " + sp.escuela + " " + sp.descripcion).includes(sq)) return false;
      return true;
    });

    const mySpellsDetailed = (char.spells || [])
      .map(entry => ({ entry, sp: allSpells.find(x => x.id === entry.id) }))
      .filter(x => x.sp)
      .concat((char.customSpells || []).map(c => ({ entry: { prepared: !!c.prepared }, sp: customToSpell(c) })))
      .sort((a, b) => a.sp.nivel - b.sp.nivel || a.sp.nombre.localeCompare(b.sp.nombre));

    const hasWizard = comp.casters.some(c => c.clase === "Mago");
    const hasPrepCaster = comp.casters.some(c => /^Preparados/.test(c.knownOrPrep || ""));

    return `
      <div class="panel">
        <div class="panel-head">
          <h2>Capacidad Mágica y Espacios de Conjuro</h2>
          <div style="display:flex;gap:6px;align-items:center;">
            <span class="tag tag-accent">${comp.novState && comp.casters.length ? (comp.novState.enfoque === "magia" ? "Super Novice — Semilanzador (INT, máx. Nv. 2)" : "Super Novice — Tercio de Lanzador (INT, máx. Nv. 2)") : comp.casters.length ? `Nivel de Lanzador: ${comp.effectiveCasterLvl}` : esc(comp.magicAccessReason)}</span>
            ${!hasClassCasters && char.allowExtraSpells && !(char.extraSpells || []).length && !(char.customSpells || []).length ? `<button class="btn btn-sm" onclick="charSet('allowExtraSpells', false)">Ocultar Grimorio</button>` : ""}
          </div>
        </div>
        <div class="panel-body">
          ${comp.casters.length ? `
            <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(255px,1fr));gap:8px;margin-bottom:10px;">
              ${comp.casters.map(c => {
                const isWiz = c.clase === "Mago";
                const bookCap = isWiz ? (6 + Math.max(0, c.nivel - 1) * 2) : 0;
                return `
                <div class="callout" style="margin:0;">
                  <div style="font-weight:800;color:var(--accent);">${esc(c.clase)} ${c.nivel} ${c.subclase ? `(${esc(fixName(c.subclase))})` : ""}</div>
                  <div style="margin-top:3px;">Aptitud: <strong>${c.ability}</strong> &bull; CD: <strong>${c.dc}</strong> &bull; Ataque: <strong>${fmtMod(c.atk)}</strong></div>
                  <div style="font-size:11.5px;color:var(--ink-muted);margin-top:2px;">Máx. nivel: <strong>Niv. ${c.maxSpellLvl}</strong> &bull; Trucos: <strong>${c.cantrips}</strong>${isWiz ? ` &bull; Libro base: <strong>${bookCap}</strong>` : ""} &bull; ${esc(c.knownOrPrep)}</div>
                </div>`;
              }).join("")}
            </div>
            ${(comp.effectiveCasterLvl > 0 || comp.spellSlots.some(v => v > 0)) ? `
              <table class="stat-table">
                <thead><tr><th>Espacios</th>${[1,2,3,4,5,6,7,8,9].map(n => `<th>Niv. ${n}</th>`).join("")}</tr></thead>
                <tbody><tr><td class="stat-code">Total</td>${comp.spellSlots.map(v => `<td><strong>${v || "—"}</strong></td>`).join("")}</tr></tbody>
              </table>
            ` : ""}
            ${comp.pactMagic ? `
              <div class="callout callout-warn">
                <strong>Magia de Pacto (Brujo):</strong> ${comp.pactMagic.slots} espacio(s) de <strong>Nivel ${comp.pactMagic.slotLevel}</strong> (descanso corto)
                ${comp.pactMagic.arcanum.length ? ` &bull; <strong>Arcano Místico (1/día):</strong> Niveles ${comp.pactMagic.arcanum.join(", ")}` : ""}
              </div>
            ` : ""}
          ` : `
            <div class="callout callout-accent" style="margin-top:0;">
              <strong>Origen de tu magia:</strong> ${esc(comp.magicAccessReason)}. Agrega tus conjuros en la sección <strong>Hechizos Adicionales (sin límite)</strong> o crea uno en <strong>Hechizo Personalizado</strong>.
            </div>
          `}
        </div>
      </div>

      ${hasClassCasters ? `
      <div class="grid-2">
        <div class="panel">
          <div class="panel-head"><h2>1. Biblioteca de Hechizos de Clase (${filtered.length})</h2></div>
          <div class="panel-body">
            ${spellCountersHTML(comp)}
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
              <input type="text" id="spellSearch" style="flex:1;min-width:150px;" placeholder="Buscar hechizo de tu clase..." value="${esc(UI.spellSearch)}">
              <select onchange="UI_set('spellClassFilter', this.value)">
                <option value="AUTO" ${UI.spellClassFilter==="AUTO"?"selected":""}>Mis clases lanzadoras</option>
                ${(IS_HB ? ["Hoja Espiritual","Clérigo","Artificiero","Bardo","Brujo","Druida","Explorador","Hechicero","Mago","Paladín"] : ["Artificiero","Bardo","Brujo","Clérigo","Druida","Explorador","Hechicero","Mago","Mago (Cronurgia)","Mago (Graviturgia)","Paladín"]).map(cl => `<option value="${cl}" ${UI.spellClassFilter===cl?"selected":""}>${cl}</option>`).join("")}
              </select>
              <select onchange="UI_set('spellLevelFilter', this.value)">
                <option value="">Nivel (todos)</option>
                <option value="0" ${UI.spellLevelFilter==="0"?"selected":""}>Truco (0)</option>
                ${[1,2,3,4,5,6,7,8,9].map(n => `<option value="${n}" ${UI.spellLevelFilter===String(n)?"selected":""}>Nivel ${n}</option>`).join("")}
              </select>
            </div>
            <div class="spell-list" data-scroll-key="class-spells-lib">
              ${filtered.slice(0, 120).map(sp => {
                const picked = pickedIds.has(sp.id);
                const autoHit = (comp.autoSpells && comp.autoSpells.active || []).find(x => x.sp.id === sp.id);
                const lk = picked ? { ok: true } : spellLock(sp, comp);
                return `
                  <div class="spell-row ${picked || autoHit ? "picked" : ""}">
                    <div style="min-width:0;">
                      <strong style="cursor:pointer;color:var(--accent);" onclick="openSpellDetail(${sp.id})">${esc(fixName(sp.nombre))}</strong>${autoHit ? ` <span class="tag tag-ok">Automático (${esc(autoHit.shortTags.join("/"))} — ya incluido)</span>` : comp.casters.some(c => c.freeSpellIds && c.freeSpellIds.includes(sp.id)) ? ` <span class="tag tag-ok">Subclase (gratis)</span>` : ""}
                      <div style="font-size:11.5px;color:var(--ink-muted);">
                        ${!lk.ok ? `<span style="color:var(--err);font-weight:700;">${esc(lk.why)}</span><br>` : ""}${sp.nivel===0?"Truco":"Niv. "+sp.nivel} &bull; ${esc(sp.escuela)} &bull; ${esc(sp.tiempo_lanzamiento.split(",")[0])}
                        ${sp.homebrew ? ' <span class="tag tag-accent">RO</span>' : ''}${sp.concentracion ? ' <span class="tag tag-gold">C</span>' : ''}${sp.ritual ? ' <span class="tag tag-accent">R</span>' : ''}
                      </div>
                    </div>
                    ${!lk.ok ? `<button class="btn btn-sm" disabled title="${esc(lk.why)}">🔒 Bloqueado</button>` : `<button class="btn btn-sm ${picked ? "btn-danger" : "btn-primary"}" onclick="toggleCharSpell(${sp.id})">${picked ? "Quitar" : "+ Añadir"}</button>`}
                  </div>
                `;
              }).join("")}
              ${filtered.length > 120 ? `<div style="padding:8px;text-align:center;font-size:11.5px;color:var(--ink-muted);">Mostrando los primeros 120 resultados. Usa el filtro para acotar.</div>` : ""}
              ${filtered.length === 0 ? `<div style="padding:18px;text-align:center;color:var(--ink-muted);">Sin resultados para este filtro.</div>` : ""}
            </div>
          </div>
        </div>

        <div class="panel">
          <div class="panel-head">
            <h2>${hasWizard ? "Mi Libro de Conjuros y Preparados" : hasPrepCaster ? "Mis Hechizos de Clase (Marca Preparados)" : "Mis Hechizos Conocidos"} (${mySpellsDetailed.length})</h2>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${mySpellsDetailed.length ? `<button class="btn btn-sm btn-danger" onclick="clearSpells()">Vaciar</button>` : ""}
            </div>
          </div>
          <div class="panel-body">
            ${hasWizard ? `<div class="callout" style="margin-top:0;margin-bottom:8px;font-size:11.5px;"><strong>Mago:</strong> agrega aquí los conjuros aprendidos al subir de nivel (<strong>6 en N1 + 2 por nivel</strong>) y marca la casilla izquierda &#9745; en los que lleves <strong>preparados hoy</strong>. Si copias pergaminos en campaña, agrégalos en <em>Hechizos Adicionales</em> abajo.</div>`
              : hasPrepCaster ? `<div class="callout" style="margin-top:0;margin-bottom:8px;font-size:11.5px;"><strong>Preparación diaria:</strong> marca la casilla izquierda &#9745; para elegir tus conjuros <strong>preparados hoy</strong> hasta tu límite. Los conjuros sin marcar quedan guardados como referencia en tu lista.</div>` : ""}
            ${mySpellsDetailed.length === 0 ? `
              <div class="callout" style="margin:0;text-align:center;color:var(--ink-muted);">
                Añade trucos y conjuros desde la biblioteca de tu clase. Se incluirán ordenados por nivel en tu Hoja de Conjuros D&amp;D 5e.
              </div>
            ` : `
              <div class="spell-list" data-scroll-key="class-spells-mine">
                ${mySpellsDetailed.map(({ entry, sp }) => `
                  <div class="spell-row">
                    <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                      ${sp.nivel > 0 ? `<input type="checkbox" ${entry.prepared?"checked":""} ${preparedLocked(sp.id, comp) ? "disabled" : ""} onchange="toggleSpellPrepared(${jid(sp.id)})" title="${preparedLocked(sp.id, comp) ? "Ya alcanzaste el máximo de conjuros preparados hoy" : "Preparado hoy"}">` : `<span class="tag">0</span>`}
                      <div>
                        <strong style="cursor:pointer;color:var(--accent);" onclick="openSpellDetail(${jid(sp.id)})">${esc(fixName(sp.nombre))}</strong>${comp.casters.some(c => c.freeSpellIds && c.freeSpellIds.includes(sp.id)) ? ` <span class="tag tag-ok">Gratis</span>` : ""}${sp.nivel > 0 && hasPrepCaster ? (entry.prepared ? ` <span class="tag tag-accent">Prep.</span>` : ` <span class="tag">En lista</span>`) : ""}
                        <div style="font-size:11.5px;color:var(--ink-muted);">${sp.nivel===0?"Truco":"Nivel "+sp.nivel} &bull; ${esc(sp.escuela)} &bull; ${esc(sp.alcance)}${sp.custom ? ` <span class="tag tag-gold">Custom</span> <label style="font-size:11px;"><input type="checkbox" ${sp.cuenta ? "checked" : ""} onchange="toggleCustomCount('${sp.id}')"> cuenta para el límite</label>` : ""}</div>
                      </div>
                    </div>
                    <button class="btn btn-sm btn-danger" onclick="toggleCharSpell(${jid(sp.id)})">&#10005;</button>
                  </div>
                `).join("")}
              </div>
            `}
          </div>
        </div>
      </div>
      ` : ""}

      ${renderExtraSpellsSection(comp)}
      ${customFormHTML()}
    `;
  }

  // =========================================================================
  // PESTAÑA 7: HISTORIA Y ROL
  // =========================================================================
  function renderBioTab() {
    return `
      <div class="grid-2">
        <div class="panel">
          <div class="panel-head"><h2>Identidad y Apariencia</h2></div>
          <div class="panel-body">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              <div><label style="font-size:12px;font-weight:700;">Nombre del Personaje:</label><input type="text" id="bioNameInput" style="width:100%;" value="${esc(char.nombre)}" oninput="charSetQuiet('nombre', this.value)" onchange="charSetQuiet('nombre', this.value)"></div>
              <div><label style="font-size:12px;font-weight:700;">Nombre del Jugador:</label><input type="text" style="width:100%;" value="${esc(char.jugador)}" oninput="charSetQuiet('jugador', this.value)" onchange="charSetQuiet('jugador', this.value)"></div>
              <div><label style="font-size:12px;font-weight:700;">Alineamiento:</label>
                <select style="width:100%;" onchange="charSetQuiet('alineamiento', this.value)">
                  <option value="" ${!char.alineamiento?"selected":""}>-- Seleccionar Alineamiento --</option>
                  ${ALIGNMENTS.map(a => `<option value="${esc(a)}" ${char.alineamiento===a?"selected":""}>${esc(a)}</option>`).join("")}
                </select>
              </div>
              <div><label style="font-size:12px;font-weight:700;">Puntos de Experiencia (PX):</label><input type="number" min="0" style="width:100%;" value="${char.xp}" oninput="charSetQuiet('xp', Number(this.value))" onchange="charSetQuiet('xp', Number(this.value))"></div>
            </div>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:8px;">
              <div><label style="font-size:11.5px;font-weight:700;">Edad:</label><input type="text" style="width:100%;" value="${esc(char.edad)}" oninput="charSetQuiet('edad', this.value)" onchange="charSetQuiet('edad', this.value)"></div>
              <div><label style="font-size:11.5px;font-weight:700;">Altura:</label><input type="text" style="width:100%;" value="${esc(char.altura)}" oninput="charSetQuiet('altura', this.value)" onchange="charSetQuiet('altura', this.value)"></div>
              <div><label style="font-size:11.5px;font-weight:700;">Peso:</label><input type="text" style="width:100%;" value="${esc(char.peso)}" oninput="charSetQuiet('peso', this.value)" onchange="charSetQuiet('peso', this.value)"></div>
              <div><label style="font-size:11.5px;font-weight:700;">Ojos:</label><input type="text" style="width:100%;" value="${esc(char.ojos)}" oninput="charSetQuiet('ojos', this.value)" onchange="charSetQuiet('ojos', this.value)"></div>
              <div><label style="font-size:11.5px;font-weight:700;">Piel:</label><input type="text" style="width:100%;" value="${esc(char.piel)}" oninput="charSetQuiet('piel', this.value)" onchange="charSetQuiet('piel', this.value)"></div>
              <div><label style="font-size:11.5px;font-weight:700;">Pelo:</label><input type="text" style="width:100%;" value="${esc(char.pelo)}" oninput="charSetQuiet('pelo', this.value)" onchange="charSetQuiet('pelo', this.value)"></div>
            </div>
            <label style="display:block;font-size:12px;font-weight:700;margin:10px 0 4px;">Historia del Personaje:</label>
            <textarea rows="5" oninput="charSetQuiet('historia', this.value)" onchange="charSetQuiet('historia', this.value)">${esc(char.historia)}</textarea>
            <label style="display:block;font-size:12px;font-weight:700;margin:8px 0 4px;">Aliados, Gremio y Organizaciones:</label>
            <textarea rows="3" oninput="charSetQuiet('aliados', this.value)" onchange="charSetQuiet('aliados', this.value)">${esc(char.aliados)}</textarea>
          </div>
        </div>

        <div class="panel">
          <div class="panel-head"><h2>Personalidad, Ideales, Vínculos y Defectos</h2></div>
          <div class="panel-body">
            <label style="display:block;font-size:12px;font-weight:700;margin-bottom:3px;">Rasgos de Personalidad:</label>
            <textarea rows="3" oninput="charSetQuiet('personalidad', this.value)" onchange="charSetQuiet('personalidad', this.value)">${esc(char.personalidad)}</textarea>
            <label style="display:block;font-size:12px;font-weight:700;margin:8px 0 3px;">Ideales:</label>
            <textarea rows="3" oninput="charSetQuiet('ideales', this.value)" onchange="charSetQuiet('ideales', this.value)">${esc(char.ideales)}</textarea>
            <label style="display:block;font-size:12px;font-weight:700;margin:8px 0 3px;">Vínculos:</label>
            <textarea rows="3" oninput="charSetQuiet('vinculos', this.value)" onchange="charSetQuiet('vinculos', this.value)">${esc(char.vinculos)}</textarea>
            <label style="display:block;font-size:12px;font-weight:700;margin:8px 0 3px;">Defectos:</label>
            <textarea rows="3" oninput="charSetQuiet('defectos', this.value)" onchange="charSetQuiet('defectos', this.value)">${esc(char.defectos)}</textarea>
          </div>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // PESTAÑA 8: HOJA D&D 5e IMPRIMIBLE EN TAMAÑO CARTA
  // =========================================================================

  function sheetClassOptsHTML(comp) {
    const sections = [];
    if ((char.fightingStyles || []).length) {
      const items = char.fightingStyles.map(id => FIGHTING_STYLES.find(x => x.id === id)).filter(Boolean);
      sections.push(`<div style="margin-bottom:6px;"><strong style="color:#7d1f1b;">Estilos de Combate</strong><ul style="margin:2px 0 0 15px;padding:0;">${items.map(fs => {
        const info = usesInfo(fs.desc, comp, { nivel: comp.totalLevel }, fs.name);
        return `<li style="margin-bottom:3px;">${headerRow(`<strong>${esc(fs.name)}</strong>`, info.max, info.tag)}<div>${boldMech(esc(fs.desc))}</div></li>`;
      }).join("")}</ul></div>`);
    }
    if ((char.metamagic || []).length) {
      const items = char.metamagic.map(id => METAMAGIC_OPTIONS.find(x => x.id === id)).filter(Boolean);
      sections.push(`<div style="margin-bottom:6px;"><strong style="color:#7d1f1b;">Metamagia</strong><ul style="margin:2px 0 0 15px;padding:0;">${items.map(m => `<li style="margin-bottom:3px;"><strong>${esc(m.name)} (${esc(m.cost)}):</strong> ${boldMech(esc(m.desc))}</li>`).join("")}</ul></div>`);
    }
    if ((char.maneuvers || []).length) {
      const items = char.maneuvers.map(id => MANEUVER_OPTIONS.find(x => x.id === id)).filter(Boolean);
      sections.push(`<div style="margin-bottom:6px;"><strong style="color:#7d1f1b;">Maniobras de Combate</strong><ul style="margin:2px 0 0 15px;padding:0;">${items.map(m => `<li style="margin-bottom:3px;"><strong>${esc(m.name)}:</strong> ${boldMech(esc(m.desc))}</li>`).join("")}</ul></div>`);
    }
    if (char.pactBoon || (char.invocations || []).length) {
      const pb = PACT_BOONS.find(x => x.id === char.pactBoon);
      const items = (char.invocations || []).map(id => INVOCATION_OPTIONS.find(x => x.id === id)).filter(Boolean);
      sections.push(`<div style="margin-bottom:6px;"><strong style="color:#7d1f1b;">Pacto e Invocaciones Sobrenaturales</strong>${pb && pb.id ? `<div style="margin-top:2px;"><strong>${esc(pb.name)}</strong></div>` : ""}${items.length ? `<ul style="margin:2px 0 0 15px;padding:0;">${items.map(inv => {
        const info = usesInfo(inv.desc, comp, { nivel: comp.totalLevel }, inv.name);
        return `<li style="margin-bottom:3px;">${headerRow(`<strong>${esc(inv.name)}</strong>`, info.max, info.tag)}<div>${boldMech(esc(inv.desc))}</div></li>`;
      }).join("")}</ul>` : ""}</div>`);
    }
    if ((char.infusions || []).length) {
      const items = char.infusions.map(id => INFUSION_OPTIONS.find(x => x.id === id)).filter(Boolean);
      const cap = comp.classOpts ? comp.classOpts.infusionActiveCap : 2;
      sections.push(`<div style="margin-bottom:6px;"><strong style="color:#7d1f1b;">Infusiones de Artificiero (activos máx.: ${cap})</strong><ul style="margin:2px 0 0 15px;padding:0;">${items.map(inf => {
        const info = usesInfo(inf.desc, comp, { nivel: comp.totalLevel }, inf.name);
        return `<li style="margin-bottom:3px;">${headerRow(`<strong>${esc(inf.name)}</strong>`, info.max, info.tag)}<div>${boldMech(esc(inf.desc))}</div></li>`;
      }).join("")}</ul></div>`);
    }
    return sections.length ? `<div class="dnd-box p2-opts"><div class="dnd-box-title">Estilos y Opciones de Clase</div>${sections.join("")}</div>` : "";
  }

  function renderHojaTab(comp) {
    const allSpells = DATA.hechizos || [];
    const jobBanner = comp.classEntries.map(ce => `${ce.cl.nombre} ${ce.nivel}${ce.sub ? " (" + fixName(ce.sub.nombre) + ")" : ""}`).join(" / ") || "Sin clase";
    const raceBanner = comp.race ? fixName(comp.race.nombre) + (comp.subrace ? " — " + fixName(comp.subrace.nombre) : "") + (comp.dragonAncestryObj ? " (" + comp.dragonAncestryObj.id + ")" : "") : "Sin raza";

    const spellsByLvl = {};
    for (let l = 0; l <= 9; l++) spellsByLvl[l] = [];
    if (comp.hasMagicAccess) {
      const seenSheetIds = new Set();
      (comp.autoSpells && comp.autoSpells.active || []).forEach(item => {
        if (!seenSheetIds.has(item.sp.id)) {
          seenSheetIds.add(item.sp.id);
          spellsByLvl[item.sp.nivel].push({
            entry: { prepared: true, source: item.shortTags.join("/") + (item.notes[0] ? " · " + item.notes[0] : "") },
            sp: item.sp
          });
        }
      });
      (char.spells || []).forEach(entry => {
        const sp = allSpells.find(x => x.id === entry.id);
        if (sp && !seenSheetIds.has(sp.id)) { seenSheetIds.add(sp.id); spellsByLvl[sp.nivel].push({ entry, sp }); }
      });
      (char.extraSpells || []).forEach(entry => {
        const sp = allSpells.find(x => x.id === entry.id);
        if (sp && !seenSheetIds.has(sp.id)) { seenSheetIds.add(sp.id); spellsByLvl[sp.nivel].push({ entry: Object.assign({ extra: true }, entry), sp }); }
      });
      (char.customSpells || []).forEach(c => { const sp = customToSpell(c); spellsByLvl[sp.nivel].push({ entry: { prepared: !!c.prepared, source: "Custom" }, sp }); });
      for (let l = 0; l <= 9; l++) spellsByLvl[l].sort((a, b) => fixName(a.sp.nombre).localeCompare(fixName(b.sp.nombre)));
    }



    const page1 = `
      <div class="dnd-sheet">
        <div class="dnd-banner">
          <div class="dnd-char-name">
            <div class="big">${esc(char.nombre || "Sin Nombre")}</div>
            <div class="cap">Nombre del Personaje</div>
          </div>
          <div class="dnd-banner-grid">
            <div class="dnd-field"><div class="v">${esc(jobBanner)}</div><div class="l">Clase y Nivel (${comp.totalLevel})</div></div>
            <div class="dnd-field"><div class="v">${esc(comp.bg ? fixName(comp.bg.nombre) : "")}</div><div class="l">Trasfondo</div></div>
            <div class="dnd-field"><div class="v">${esc(char.jugador || "—")}</div><div class="l">Jugador</div></div>
            <div class="dnd-field"><div class="v">${esc(raceBanner)}</div><div class="l">Raza / Subraza</div></div>
            <div class="dnd-field"><div class="v">${esc(char.alineamiento)}</div><div class="l">Alineamiento</div></div>
            <div class="dnd-field"><div class="v">${char.xp || 0}</div><div class="l">Experiencia (PX)</div></div>
          </div>
        </div>

        <div class="dnd-cols">
          <!-- COLUMNA 1 -->
          <div>
            <div class="dnd-col-left">
              <div class="dnd-abilities">
                ${STATS.map(s => `
                  <div class="dnd-ab-box">
                    <div class="ab-name">${s.key}</div>
                    <div class="ab-mod">${fmtMod(comp.mods[s.key])}</div>
                    <div class="ab-score">${comp.totals[s.key]}</div>
                  </div>
                `).join("")}
              </div>

              <div>
                <div class="dnd-inline-stat"><div class="num">&nbsp;</div><div class="txt">Inspiración</div></div>
                <div class="dnd-inline-stat"><div class="num">+${comp.profBonus}</div><div class="txt">Bono de Competencia</div></div>

                <div class="dnd-box">
                  <div class="dnd-box-title">Tiradas de Salvación</div>
                  ${STATS.map(s => {
                    const sv = comp.saves[s.key];
                    return `<div class="dnd-list-row"><span class="dot">${sv.prof?"&#9679;":"&#9675;"}</span><span class="mod">${fmtMod(sv.val)}</span><span class="nm">${s.key}</span></div>`;
                  }).join("")}
                </div>

                <div class="dnd-box">
                  <div class="dnd-box-title">Habilidades</div>
                  ${SKILLS.map(sk => {
                    const st = comp.skillMap[sk.name];
                    const sym = st.exp ? "&#9673;" : st.prof ? "&#9679;" : st.joat ? "&#9680;" : "&#9675;";
                    return `<div class="dnd-list-row"><span class="dot">${sym}</span><span class="mod">${fmtMod(st.val)}</span><span class="nm">${esc(sk.name)}</span><span class="ab">${sk.stat}</span></div>`;
                  }).join("")}
                </div>
              </div>
            </div>

            <div class="dnd-inline-stat" style="margin-top:4px;">
              <div class="num">${comp.passivePerception}</div>
              <div class="txt">Percepción Pasiva (SAB)</div>
            </div>
            <div class="dnd-inline-stat">
              <div class="num">${comp.passiveInvestigation}</div>
              <div class="txt">Investigación Pasiva (INT)</div>
            </div>
          </div>

          <!-- COLUMNA 2 -->
          <div>
            <div class="dnd-combat-top">
              <div class="dnd-shield"><div class="big">${comp.ac}</div><div class="cap">CA</div></div>
              <div class="dnd-shield"><div class="big">${fmtMod(comp.init)}</div><div class="cap">Iniciativa</div></div>
              <div class="dnd-shield"><div class="big">${comp.speed} p</div><div class="cap">Velocidad</div></div>
            </div>

            <div class="dnd-box dnd-box-tint">
              <div style="display:flex;justify-content:space-between;font-size:10px;border-bottom:1px solid #d4c8b8;padding-bottom:3px;margin-bottom:4px;">
                <span>Puntos de Golpe Máximos:</span>
                <strong style="font-size:13px;">${comp.maxHp}</strong>
              </div>
              <div style="height:28px;border-bottom:1px dashed #c8bba9;display:flex;align-items:flex-end;justify-content:center;font-size:8.5px;text-transform:uppercase;color:#6b5e53;">Puntos de Golpe Actuales</div>
              <div style="height:22px;display:flex;align-items:flex-end;justify-content:center;font-size:8.5px;text-transform:uppercase;color:#6b5e53;">Puntos de Golpe Temporales</div>
            </div>

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
              <div class="dnd-box" style="text-align:center;">
                <div class="dnd-box-title">Dados de Golpe</div>
                <div style="font-size:12.5px;font-weight:800;margin:2px 0;">${esc(comp.hitDiceStr)}</div>
                <div style="font-size:8px;color:#6b5e53;">Total</div>
              </div>
              <div class="dnd-box" style="font-size:9.5px;">
                <div class="dnd-box-title">Salv. Muerte</div>
                <div>Éxitos: &#9675; &#9675; &#9675;</div>
                <div>Fallos: &#9675; &#9675; &#9675;</div>
              </div>
            </div>

            <div class="dnd-box">
              <div class="dnd-box-title">Ataques y Combate</div>
              <table class="dnd-mini-table">
                <thead><tr><th style="width:42%;">Nombre</th><th style="width:18%;">Bonif.</th><th style="width:40%;">Daño / Efecto</th></tr></thead>
                <tbody>
                  ${(char.weapons || []).map(w => {
                    const wm = calcWeaponBonuses(w, comp);
                    return `<tr><td><strong>${esc(w.name)}</strong></td><td style="text-align:center;font-weight:700;">${fmtMod(wm.atkMod)}</td><td>${boldMech(esc(w.damage))} ${wm.dmgMod ? fmtMod(wm.dmgMod) : ""}</td></tr>`;
                  }).join("")}
                  ${comp.hasMagicAccess ? comp.casters.map(c => `<tr><td><em>Magia (${esc(c.clase)})</em></td><td style="text-align:center;font-weight:700;">${fmtMod(c.atk)}</td><td>CD ${c.dc} (${c.ability})</td></tr>`).join("") : ""}
                  ${Array.from({ length: Math.max(0, 5 - (char.weapons || []).length - (comp.hasMagicAccess ? comp.casters.length : 0)) }, () => `<tr><td>&nbsp;</td><td></td><td></td></tr>`).join("")}
                </tbody>
              </table>
              <div style="font-size:8.8px;color:#66584b;margin-top:4px;">CA: ${esc(comp.acFormula)}${comp.armorStealthDisadv ? " &bull; <strong>Desv. Sigilo</strong>" : ""}${comp.armorStrWarn ? ` &bull; <strong style="color:#9c2020;">${esc(comp.armorStrWarn)}</strong>` : ""}</div>
            </div>

            <div class="dnd-box" style="font-size:9.5px;line-height:1.35;">
              <div class="dnd-box-title">Competencias e Idiomas</div>
              <div><strong>Armaduras:</strong> ${esc(comp.armorsList.join(", ") || "Ninguna")}</div>
              <div><strong>Armas:</strong> ${esc(comp.weaponsList.join("; ") || "Ninguna")}</div>
              ${comp.toolsSummary.length ? `<div><strong>Herramientas:</strong> ${esc(comp.toolsSummary.join(", "))}</div>` : ""}
              <div><strong>Idiomas:</strong> ${esc(languagesList(comp) || "Común")}</div>
              ${char.competenciasExtra ? `<div><strong>Extras:</strong> ${esc(char.competenciasExtra)}</div>` : ""}
            </div>

            <div class="dnd-box">
              <div class="dnd-box-title">Equipo y Monedas</div>
              <div class="dnd-coins">
                ${[["pc","PC"],["pp","PP"],["pe","PE"],["po","PO"],["ppt","PPT"]].map(([k, lbl]) => `<div class="dnd-coin">${lbl}<strong>${char.coins[k]||0}</strong></div>`).join("")}
              </div>
              <ul style="margin:3px 0 0 14px;padding:0;font-size:9.5px;line-height:1.35;">
                ${(char.inventory || []).map(it => `<li>${boldMech(esc(it))}</li>`).join("")}
              </ul>
              ${char.equipmentNotes ? `<div style="margin-top:4px;font-size:9px;border-top:1px dotted #ccc;padding-top:3px;">${boldMech(esc(char.equipmentNotes))}</div>` : ""}
            </div>
          </div>

          <!-- COLUMNA 3 -->
          <div>
            <div class="dnd-box dnd-box-tint" style="font-size:9.5px;line-height:1.35;">
              <div class="dnd-box-title">Personalidad</div>
              <div class="pre-wrap"><strong>Rasgos:</strong> ${esc(char.personalidad || "—")}</div>
              <div class="pre-wrap" style="margin-top:4px;"><strong>Ideales:</strong> ${esc(char.ideales || "—")}</div>
              <div class="pre-wrap" style="margin-top:4px;"><strong>Vínculos:</strong> ${esc(char.vinculos || "—")}</div>
              <div class="pre-wrap" style="margin-top:4px;"><strong>Defectos:</strong> ${esc(char.defectos || "—")}</div>
            </div>

            <div class="dnd-box" style="font-size:9.5px;line-height:1.35;">
              <div class="dnd-box-title">Rasgos y Atributos</div>
              ${featureBlocksHTML(comp, UI.sheetDensity === "wide" ? 250 : UI.sheetDensity === "compact" ? 330 : 290, 99999)}
            </div>
          </div>
        </div>
      </div>
    `;

    const nItems = comp.classEntries.reduce((a, ce) => a + featureItems(ce).length, 0);
    const detailChars = nItems > 34 ? 440 : nItems > 22 ? 540 : nItems > 12 ? 660 : 800;
    const page2 = UI.sheetIncludePage2 ? `
      <div class="dnd-sheet page-break" data-sheet-kind="page2" data-char-name="${esc(char.nombre || "Sin Nombre")}" data-job-banner="${esc(jobBanner)}" data-total-lvl="${comp.totalLevel}">
        <div class="dnd-banner">
          <div class="dnd-char-name">
            <div class="big">${esc(char.nombre || "Sin Nombre")}</div>
            <div class="cap">Apariencia, Historia y Rasgos</div>
          </div>
          <div class="dnd-banner-grid">
            <div class="dnd-field"><div class="v">${esc(char.edad || "—")}</div><div class="l">Edad</div></div>
            <div class="dnd-field"><div class="v">${esc(char.altura || "—")}</div><div class="l">Altura</div></div>
            <div class="dnd-field"><div class="v">${esc(char.peso || "—")}</div><div class="l">Peso</div></div>
            <div class="dnd-field"><div class="v">${esc(char.ojos || "—")}</div><div class="l">Ojos</div></div>
            <div class="dnd-field"><div class="v">${esc(char.piel || "—")}</div><div class="l">Piel</div></div>
            <div class="dnd-field"><div class="v">${esc(char.pelo || "—")}</div><div class="l">Pelo</div></div>
          </div>
        </div>
        <div class="dnd-cols p2-grid" style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px;font-size:10px;line-height:1.42;">
          <div data-p2-left>
            <div class="dnd-box p2-historia">
              <div class="dnd-box-title">Historia y Trasfondo (${esc(comp.bg ? fixName(comp.bg.nombre) : "Sin trasfondo")})</div>
              ${bgMechParagraphHTML(comp)}<div class="pre-wrap">${esc(char.historia || "Sin historia registrada.")}</div>
            </div>
            ${char.aliados ? `<div class="dnd-box p2-aliados"><div class="dnd-box-title">Aliados y Organizaciones</div><div class="pre-wrap">${esc(char.aliados)}</div></div>` : ""}
            ${sheetExtraBoxesHTML()}
          </div>
          <div data-p2-right>
            ${sheetClassOptsHTML(comp)}
            <div class="dnd-box p2-prog">
              <div class="dnd-box-title">Progresión Detallada por Clase</div>
              ${comp.classEntries.length === 0 ? `<div style="color:#66584b;font-style:italic;">Selecciona una clase para ver su progresión.</div>` : comp.classEntries.map(ce => `
                <div class="p2-class-block" data-class-title="${esc(ce.cl.nombre + " Nivel " + ce.nivel + (ce.sub ? " — " + fixName(ce.sub.nombre) : ""))}" style="margin-bottom:7px;">
                  <strong style="color:#7d1f1b;">${esc(ce.cl.nombre)} Nivel ${ce.nivel}${ce.sub ? " — " + esc(fixName(ce.sub.nombre)) : ""}</strong>
                  <ul style="margin:3px 0 0 15px;padding:0;">
                    ${featureItems(ce).map(it => `<li data-prog-item style="margin-bottom:5px;">${featureLiHTML(it, comp, ce, detailChars)}</li>`).join("")}
                  </ul>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      </div>
    ` : "";

    const pageSpells = UI.sheetBlankSpells
      ? buildSpellSheet(comp, jobBanner, spellsByLvl, true)
      : (comp.hasMagicAccess && UI.sheetIncludeSpells ? buildSpellSheet(comp, jobBanner, spellsByLvl, false) : "");

    const sheets = [UI.sheetIncludePage1 ? page1 : "", page2, pageSpells].filter(Boolean);
    if (sheets.length) sheets[0] = sheets[0].replace(" page-break", "");
    const chk = (key, label, dis) => `<label style="font-size:12.5px;cursor:pointer;${dis ? "opacity:.5;" : ""}"><input type="checkbox" ${UI[key] ? "checked" : ""} ${dis ? "disabled" : ""} onchange="UI_set('${key}', this.checked)"> ${label}</label>`;
    return `
      <div class="panel no-print">
        <div class="panel-head">
          <h2>Vista Previa — Hoja D&amp;D 5e (Tamaño Carta)</h2>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-sm" onclick="exportChar()">Exportar Personaje (.json)</button>
            <button class="btn btn-primary btn-sm" onclick="window.print()">Imprimir / Guardar PDF (Carta)</button>
          </div>
        </div>
        <div class="panel-body sheet-controls">
          <div class="grp"><strong style="font-size:12px;">Hojas a generar:</strong>
            ${chk("sheetIncludePage1", "Hoja 1 (personaje)")}
            ${chk("sheetIncludePage2", "Hoja 2 (historia, dotes, progresión)")}
            ${chk("sheetIncludeSpells", "Hoja de hechizos", !comp.hasMagicAccess || UI.sheetBlankSpells)}
            ${chk("sheetBlankSpells", "Hoja de hechizos en blanco")}
          </div>
          <div class="grp"><strong style="font-size:12px;">Hoja de hechizos:</strong>
            ${chk("sheetDetailedSpells", "Descripción completa", !comp.hasMagicAccess || UI.sheetBlankSpells)}
            ${chk("sheetSpellLines", "Líneas libres para anotar", !comp.hasMagicAccess || UI.sheetBlankSpells)}
          </div>
          <div class="grp"><strong style="font-size:12px;">Espacio:</strong>
            <select onchange="UI_set('sheetDensity', this.value)">
              <option value="compact" ${UI.sheetDensity==="compact"?"selected":""}>Compacta</option>
              <option value="comfy" ${UI.sheetDensity==="comfy"?"selected":""}>Cómoda</option>
              <option value="wide" ${UI.sheetDensity==="wide"?"selected":""}>Amplia (llena la página)</option>
            </select>
          </div>
          ${comp.hasMagicAccess ? "" : `<span style="font-size:12px;color:var(--ink-muted);">Sin acceso a magia: puedes generar la hoja de hechizos en blanco.</span>`}
          ${sheets.length ? "" : `<span style="font-size:12px;color:var(--err);">Selecciona al menos una hoja.</span>`}
        </div>
      </div>
      <div class="sheet-wrap dens-${UI.sheetDensity || "comfy"}">
        ${sheets.join("\n")}
      </div>
    `;
  }

  // =========================================================================
  // HOJA DE CONJUROS (con o sin conjuros cargados, y plantilla en blanco)
  // =========================================================================
  function buildSpellSheet(comp, jobBanner, spellsByLvl, blank) {
    const extraLines = blank ? 0 : (UI.sheetSpellLines ? 3 : 0);
    const levels = [];
    for (let l = 0; l <= 9; l++) {
      const slotCount = l === 0 ? 0 : (comp.spellSlots[l - 1] || 0);
      const isPactLvl = !blank && comp.pactMagic && comp.pactMagic.slotLevel === l;
      const isArcanumLvl = !blank && comp.pactMagic && comp.pactMagic.arcanum.includes(l);
      if (blank || spellsByLvl[l].length > 0 || slotCount > 0 || isPactLvl || isArcanumLvl || UI.sheetSpellLines && l <= 9 && (comp.casters.length > 0 && l <= Math.max(...comp.casters.map(c => c.maxSpellLvl), 0))) {
        levels.push({ lvl: l, slotCount, isPactLvl, isArcanumLvl });
      }
    }
    const lines = n => Array.from({ length: n }, () => `<div class="dnd-line${blank ? " tight" : ""}"></div>`).join("");
    const bannerGrid = blank || !comp.casters.length
      ? ["Clase lanzadora", "Aptitud mágica", "CD de salvación / Bono de ataque"].map(t => `<div class="dnd-field"><div class="v">&nbsp;</div><div class="l">${t}</div></div>`).join("")
      : comp.casters.map(c => `
          <div class="dnd-field">
            <div class="v">${esc(c.clase)} (${c.ability}) &bull; CD ${c.dc} &bull; Atq ${fmtMod(c.atk)}</div>
            <div class="l">Trucos: ${c.cantrips} &bull; ${esc(c.knownOrPrep)}</div>
          </div>`).join("");
    return `
      <div class="dnd-sheet page-break">
        <div class="dnd-banner">
          <div class="dnd-char-name">
            <div class="big">Hoja de Conjuros</div>
            <div class="cap">${blank ? "Plantilla en blanco" : esc(char.nombre) + " &bull; " + esc(jobBanner)}</div>
          </div>
          <div class="dnd-banner-grid" style="grid-template-columns:repeat(${blank || !comp.casters.length ? 3 : Math.max(1, Math.min(3, comp.casters.length))}, minmax(0,1fr));">${bannerGrid}</div>
        </div>
        ${!blank && comp.pactMagic ? `
          <div class="dnd-box dnd-box-tint" style="font-size:10px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;">
            <span><strong>Magia de Pacto (Brujo):</strong> ${comp.pactMagic.slots} espacio(s) de Nivel ${comp.pactMagic.slotLevel} (descanso corto) — ${"&#9744; ".repeat(comp.pactMagic.slots)}</span>
            ${comp.pactMagic.arcanum.length ? `<span><strong>Arcano Místico (1/día):</strong> Niveles ${comp.pactMagic.arcanum.join(", ")}</span>` : ""}
          </div>` : ""}
        <div class="dnd-spell-grid">
          ${levels.map(({ lvl, slotCount, isPactLvl, isArcanumLvl }) => {
            const list = blank ? [] : spellsByLvl[lvl];
            let rightHdr = lvl === 0 ? "A voluntad" : "";
            if (blank && lvl > 0) rightHdr = "Espacios: ____ &nbsp; Gastados: ____";
            else if (slotCount > 0) rightHdr += `${slotCount} esp. ` + `<span class="slot-check"></span>`.repeat(slotCount);
            if (isPactLvl) rightHdr += ` ${slotCount ? "+ " : ""}${comp.pactMagic.slots} Pacto`;
            if (isArcanumLvl) rightHdr += ` + Arcano (1)`;
            const pad = blank ? (lvl === 0 ? 6 : 7) : extraLines + (list.length === 0 && UI.sheetSpellLines ? 2 : 0);
            return `
              <div class="dnd-spell-lvl-box">
                <div class="dnd-spell-lvl-head"><span>${lvl === 0 ? "Trucos (Nivel 0)" : "Conjuros de Nivel " + lvl}</span><span>${rightHdr}</span></div>
                ${list.length === 0 && !pad ? `<div class="dnd-spell-entry" style="color:#85776a;font-style:italic;">Sin conjuros seleccionados en este nivel.</div>` : ""}
                ${list.map(({ entry, sp }) => `
                  <div class="dnd-spell-entry">
                    <div style="display:flex;justify-content:space-between;gap:5px;">
                      <strong>${lvl > 0 ? (entry.prepared ? "&#9679; " : "&#9675; ") : ""}${esc(fixName(sp.nombre))}${entry.source ? ` <span style="font-weight:400;font-size:8.5px;color:#7d1f1b;">[${esc(entry.source)}]</span>` : ""}</strong>
                      <span style="font-size:9px;color:#66584b;">${boldMech(esc(sp.tiempo_lanzamiento.split(",")[0]))} &bull; ${boldMech(esc(sp.alcance))}${sp.concentracion ? " [C]" : ""}${sp.ritual ? " [R]" : ""}</span>
                    </div>
                    <div style="font-size:9px;color:#5a4d42;">${esc(sp.escuela)} &bull; ${esc(compShort(sp.componentes))} &bull; ${boldMech(esc(sp.duracion))}</div>
                    ${UI.sheetDetailedSpells ? `<div style="margin-top:3px;font-size:9.5px;color:#221c17;line-height:1.35;">${boldMech(esc(sp.descripcion))}${sp.en_niveles_superiores ? " <em>En niveles superiores:</em> " + boldMech(esc(sp.en_niveles_superiores)) : ""}</div>` : ""}
                  </div>`).join("")}
                ${lines(pad)}
              </div>`;
          }).join("")}
        </div>
      </div>`;
  }

  function compShort(c) {
    if (!c) return "—";
    if (c.texto !== undefined) return c.texto || "—";
    const arr = [];
    if (c.verbal) arr.push("V");
    if (c.somatico) arr.push("S");
    if (c.material) arr.push("M");
    return arr.join(",") + (c.materiales_descripcion ? ` (${c.materiales_descripcion})` : "");
  }
  function formatSnippet(txt, maxLen) {
    const clean = (txt || "").replace(/\n\n+/g, "\n");
    const cut = clean.length > maxLen ? clean.slice(0, maxLen) + "..." : clean;
    return cut.split("\n").map(p => `<p style="margin:0 0 6px;">${esc(p)}</p>`).join("");
  }
  function inlineRich(str, isBullet) {
    let s = esc(str);
    // Negritas / cursivas estilo Markdown (**texto** / *texto*) si aparecen en Homebrew o RO
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/(^|[\s(])\*([^*\s][^*]*?[^*\s]|[^*\s])\*(?=[\s.,;:!?)]|$)/g, "$1<em>$2</em>");
    // Etiqueta inicial tipo "Nombre: descripción" o en viñetas "Nombre. descripción"
    if (!/^<strong>/.test(s)) {
      const mCol = s.match(/^([A-ZÁÉÍÓÚÑ0-9][^:<]{1,50}:)(\s+[\s\S]*)$/);
      if (mCol && mCol[1].split(" ").length <= 7) {
        s = `<strong>${mCol[1]}</strong>${mCol[2]}`;
      } else if (isBullet) {
        const mDot = s.match(/^([A-ZÁÉÍÓÚÑ][^.<:]{1,42}\.)(\s+[\s\S]*)$/);
        if (mDot && mDot[1].split(" ").length <= 6) {
          s = `<strong>${mDot[1]}</strong>${mDot[2]}`;
        }
      }
    }
    // Resaltado mecánico (dados, CD, salvaciones, acciones, descansos, pies) sin romper etiquetas HTML
    s = s.split(/(<[^>]+>)/g).map((seg, i) => (i % 2 === 1 ? seg : boldMech(seg))).join("");
    return s;
  }

  function isSubheadLine(line) {
    if (!line || line.length > 80) return false;
    if (/^#{1,4}\s+/.test(line)) return true;
    if (/^(Rasgo de Nivel\s+\d+|Nivel\s+\d+\s*(?:—|:|-)|Subrazas?|Rasgos?|Elementos?|Opciones|Variantes?\s+de|Lista Base de Conjuros|Tabla\s+de|Acciones|Reacciones|Puntos de Golpe|Competencias|Equipo|Multiclase|Creación Rápida|Conjuros de )/i.test(line) && !/[.!?]$/.test(line)) return true;
    return false;
  }

  function formatFullProse(txt) {
    if (!txt) return "";
    const normalized = String(txt).replace(/\r\n?/g, "\n").trim();
    if (!normalized) return "";
    const blocks = normalized.split(/\n{2,}/);
    let html = "";
    let inList = false;
    const closeList = () => { if (inList) { html += "</ul>"; inList = false; } };

    blocks.forEach(block => {
      // Expandir líneas y separar viñetas " • " que a veces vienen en la misma línea
      const rawLines = [];
      block.split("\n").forEach(ln => {
        const t = ln.trim();
        if (!t) return;
        if (t.includes(" • ")) {
          t.split(/\s+(?=•\s*)/).forEach(part => { if (part.trim()) rawLines.push(part.trim()); });
        } else {
          rawLines.push(t);
        }
      });

      let pBuf = [];
      const flushP = () => {
        if (!pBuf.length) return;
        html += `<p>${pBuf.map(l => inlineRich(l, false)).join("<br>")}</p>`;
        pBuf = [];
      };

      rawLines.forEach(line => {
        const mBullet = line.match(/^(?:[•▪–]|[-*]\s+)\s*([\s\S]+)$/);
        if (mBullet) {
          flushP();
          if (!inList) { html += "<ul>"; inList = true; }
          html += `<li>${inlineRich(mBullet[1].trim(), true)}</li>`;
        } else if (isSubheadLine(line)) {
          flushP();
          closeList();
          const cleanH = line.replace(/^#{1,4}\s+/, "");
          html += `<div class="prose-subhead">${esc(cleanH)}</div>`;
        } else {
          closeList();
          pBuf.push(line);
        }
      });
      flushP();
    });
    closeList();
    return `<div class="prose-rich">${html}</div>`;
  }

  function formatClassFeaturesModal(text, clName, subName) {
    if (!text) return "";
    const raw = String(text).replace(/\r\n?/g, "\n");
    const cutIdx = raw.indexOf("Lista Base de Conjuros");
    const mainTxt = cutIdx >= 0 ? raw.slice(0, cutIdx) : raw;
    const tailTxt = cutIdx >= 0 ? raw.slice(cutIdx) : "";

    // 1. Formato Homebrew / Novice ("Nivel X: Título" o "Nivel X — Título")
    const hbRe = /^Nivel\s+(\d+)\s*(?:—|:)\s*([^\n]+)$/gm;
    const hm = []; let hx;
    while ((hx = hbRe.exec(mainTxt))) {
      const rest = hx[2].trim();
      let title = rest, inlineBody = "";
      const colonIdx = rest.indexOf(": ");
      if (colonIdx > 0 && colonIdx < 80) { title = rest.slice(0, colonIdx).trim(); inlineBody = rest.slice(colonIdx + 2).trim(); }
      else title = rest.replace(/:$/, "").trim();
      hm.push({ t: title, l: +hx[1], a: hx.index, b: hbRe.lastIndex, inlineBody });
    }
    if (hm.length) {
      let out = "";
      const intro = mainTxt.slice(0, hm[0].a).trim();
      if (intro) out += formatFullProse(intro);
      hm.forEach((h, i) => {
        const chunk = mainTxt.slice(h.b, i + 1 < hm.length ? hm[i + 1].a : mainTxt.length).trim();
        const body = [h.inlineBody, chunk].filter(Boolean).join("\n\n").trim();
        const disp = fixName(h.t, clName, h.l, subName || null);
        out += `<div class="prose-feat-card"><div class="prose-feat-head"><span class="prose-feat-title">${esc(disp)}</span><span class="prose-feat-lvl">Nivel ${h.l}</span></div>${formatFullProse(body)}</div>`;
      });
      if (tailTxt.trim()) out += `<hr>${formatFullProse(tailTxt)}`;
      return out;
    }

    // 2. Formato oficial ("Título\n\nRasgo de Nivel X...\n")
    const re = /([^\n]{2,220})\n\nRasgo de Nivel (\d+)[^\n]*\n/g;
    const m = []; let x;
    while ((x = re.exec(mainTxt))) {
      let t = x[1].trim(), carry = "";
      if (t.length > 46 || /^[^A-ZÁÉÍÓÚÑ]/.test(t)) {
        const mm = t.match(TITLE_TAIL);
        if (mm) { carry = t.slice(0, mm.index).trim(); t = mm[1]; }
      }
      m.push({ t, l: +x[2], a: x.index, b: re.lastIndex, carry });
    }
    if (m.length) {
      let out = "";
      const intro = (mainTxt.slice(0, m[0].a) + (m[0].carry ? " " + m[0].carry : "")).trim();
      if (intro) out += formatFullProse(intro);
      m.forEach((h, i) => {
        let body = mainTxt.slice(h.b, i + 1 < m.length ? m[i + 1].a : mainTxt.length).trim();
        if (i + 1 < m.length && m[i + 1].carry) body += " " + m[i + 1].carry;
        const disp = fixName(h.t, clName, h.l, subName || null);
        out += `<div class="prose-feat-card"><div class="prose-feat-head"><span class="prose-feat-title">${esc(disp)}</span><span class="prose-feat-lvl">Nivel ${h.l}</span></div>${formatFullProse(body)}</div>`;
      });
      if (tailTxt.trim()) out += `<hr>${formatFullProse(tailTxt)}`;
      return out;
    }

    return formatFullProse(raw);
  }

  // =========================================================================
  // ACCIONES GLOBALES
  // =========================================================================
  function syncNameDisplays(val) {
    const hdrEl = document.getElementById("hdrName");
    if (hdrEl && document.activeElement !== hdrEl) hdrEl.value = val;
    const bioEl = document.getElementById("bioNameInput");
    if (bioEl && document.activeElement !== bioEl) bioEl.value = val;
    const sel = document.getElementById("rosterSelect");
    if (sel) {
      const opt = [...sel.options].find(o => o.value === roster.activeId);
      if (opt) {
        const lv = (char.clases || []).reduce((a, c) => a + (Number(c.nivel) || 1), 0) || 1;
        const c0 = char.clases && char.clases[0] ? getClassById(char.clases[0].classId) : null;
        opt.textContent = `${val || "Sin nombre"} — ${c0 ? c0.nombre : "Sin clase"} Nv.${lv}`;
      }
      const rbar = document.getElementById("rosterBar");
      if (rbar) rbar.dataset.sig = "";
    }
  }
  window.charSet = function(key, val) { char[key] = val; saveChar(); render(); };
  window.charSetQuiet = function(key, val) {
    const prev = char[key];
    char[key] = val;
    saveChar();
    if (key === "nombre") {
      syncNameDisplays(val);
    } else if (key === "competenciasExtra") {
      if (norm(prev).includes("ladron") !== norm(val).includes("ladron")) render();
    }
  };
  window.UI_set = function(key, val, noRender) { UI[key] = val; if (!noRender) render(); };

  window.setStatMethod = function(m) {
    char.statMethod = m;
    if (m === "pointbuy") {
      STATS.forEach(s => { char.baseStats[s.key] = Math.min(15, Math.max(8, Number(char.baseStats[s.key]) || 8)); });
    }
    saveChar(); render();
  };
  window.resetPointBuy = function() { STATS.forEach(s => { char.baseStats[s.key] = 8; }); saveChar(); render(); };
  window.applyStandardArray = function() {
    STATS.forEach((s, i) => { char.baseStats[s.key] = STANDARD_ARRAY[i]; });
    toast("Arreglo estándar restablecido (15, 14, 13, 12, 10, 8)");
    saveChar(); render();
  };
  window.roll4d6Stats = function() {
    const pool = [];
    for (let i = 0; i < 6; i++) {
      const dice = [1,2,3,4].map(() => Math.floor(Math.random() * 6) + 1).sort((a, b) => b - a);
      pool.push({ total: dice[0] + dice[1] + dice[2], dice });
    }
    pool.sort((a, b) => b.total - a.total);
    char.rolledPool = pool;
    autoAssignRolled();
  };
  window.autoAssignRolled = function() {
    if (!char.rolledPool || char.rolledPool.length < 6) return;
    const fc = char.clases && char.clases[0] ? getClassById(char.clases[0].classId) : null;
    const prioMap = {
      "Artificiero": ["INT","CON","DES","SAB","CAR","FUE"],
      "Bárbaro":     ["FUE","CON","DES","SAB","CAR","INT"],
      "Bardo":       ["CAR","DES","CON","SAB","INT","FUE"],
      "Brujo":       ["CAR","CON","DES","SAB","INT","FUE"],
      "Clérigo":     ["SAB","CON","FUE","DES","CAR","INT"],
      "Druida":      ["SAB","CON","DES","INT","CAR","FUE"],
      "Explorador":  ["DES","SAB","CON","FUE","INT","CAR"],
      "Guerrero":    ["FUE","CON","DES","SAB","CAR","INT"],
      "Hechicero":   ["CAR","CON","DES","SAB","INT","FUE"],
      "Mago":        ["INT","CON","DES","SAB","CAR","FUE"],
      "Monje":       ["DES","SAB","CON","FUE","INT","CAR"],
      "Paladín":     ["FUE","CAR","CON","SAB","DES","INT"],
      "Pícaro":             ["DES","CON","INT","SAB","CAR","FUE"],
      "Samurái (Homebrew)": ["FUE","DES","CON","SAB","CAR","INT"],
      "Defensor":           ["FUE","CON","SAB","DES","CAR","INT"],
      "El Luchador":        ["FUE","CON","CAR","DES","SAB","INT"],
      "Hoja Espiritual":    ["FUE","SAB","CON","DES","CAR","INT"],
      "Vexilario":          ["CAR","FUE","CON","SAB","DES","INT"],
      "Novice":             ["INT","DES","CON","SAB","FUE","CAR"]
    };
    const order = (fc && prioMap[fc.nombre]) || ["FUE","DES","CON","INT","SAB","CAR"];
    order.forEach((st, i) => { char.baseStats[st] = char.rolledPool[i].total; });
    toast("Tiradas 4d6 asignadas");
    saveChar(); render();
  };
  window.stepStat = function(key, delta) {
    const nxt = (Number(char.baseStats[key]) || 8) + delta;
    if (char.statMethod === "pointbuy" ? (nxt < 8 || nxt > 15) : (nxt < 3 || nxt > 20)) return;
    char.baseStats[key] = nxt;
    saveChar(); render();
  };
  window.setBaseStat = function(key, val) {
    char.baseStats[key] = Math.min(20, Math.max(3, parseInt(val, 10) || 10));
    saveChar(); render();
  };
  window.setHpMethod = function(m) { char.hpMethod = m; saveChar(); render(); };

  window.selectRace = function(id) { char.razaId = id ? Number(id) : null; char.subrazaIdx = 0; saveChar(); render(); };
  window.pickRaceResult = function(raceId, subIdx) {
    char.razaId = Number(raceId);
    char.subrazaIdx = Number(subIdx) || 0;
    UI.raceSearch = "";
    saveChar(); render();
    const r = getRace(), sr = getSubrace(r);
    if (r) toast("Raza seleccionada: " + fixName(r.nombre) + (sr ? " — " + fixName(sr.nombre) : ""));
  };
  window.clearRaceSearch = function() { UI.raceSearch = ""; render(); };
  window.setFlexPick = function(idx, statKey) {
    if (!Array.isArray(char.flexPicks)) char.flexPicks = ["FUE", "CON", "DES"];
    char.flexPicks[idx] = statKey;
    saveChar(); render();
  };

  window.changeClass = function(idx, classId) {
    if (!classId) {
      if (idx === 0) {
        char.clases = [{ classId: null, nivel: 1, subclaseId: null }];
        saveChar(); render();
      }
      return;
    }
    const why = classLockReason(idx, classId, computeCharacter());
    if (why) { toast("No disponible: " + why); render(); return; }
    char.clases[idx].classId = Number(classId);
    char.clases[idx].subclaseId = null;
    saveChar(); render();
  };
  window.stepClassLevel = function(idx, delta) {
    const total = char.clases.reduce((a, c) => a + Number(c.nivel), 0);
    const nxt = Number(char.clases[idx].nivel) + delta;
    if (nxt < 1 || (delta > 0 && total >= 20)) return;
    char.clases[idx].nivel = nxt;
    const cl = getClassById(char.clases[idx].classId);
    if (cl && cl.nombre === "Novice" && nxt >= 3 && !char.clases[idx].subclaseId && cl.subclases && cl.subclases[0]) {
      char.clases[idx].subclaseId = cl.subclases[0].id;
    }
    saveChar(); render();
  };
  window.setNoviceField = function(field, val) {
    char.novice = char.novice || createDefaultChar().novice;
    char.novice[field] = val;
    saveChar(); render();
  };
  window.toggleNoviceCatA = function(pkg) {
    char.novice = char.novice || createDefaultChar().novice;
    const arr = char.novice.catA || [];
    const i = arr.indexOf(pkg);
    if (i >= 0) arr.splice(i, 1);
    else arr.push(pkg);
    char.novice.catA = arr;
    saveChar(); render();
  };
  window.stepNoviceCatA = function(pkg, delta) {
    char.novice = char.novice || createDefaultChar().novice;
    const arr = char.novice.catA || [];
    if (delta > 0) arr.push(pkg);
    else { const i = arr.lastIndexOf(pkg); if (i >= 0) arr.splice(i, 1); }
    char.novice.catA = arr;
    saveChar(); render();
  };
  window.setNoviceOficiosMode = function(idx, val) {
    char.novice = char.novice || createDefaultChar().novice;
    if (!Array.isArray(char.novice.oficiosMode)) char.novice.oficiosMode = ["2hab", "2hab"];
    char.novice.oficiosMode[idx] = val;
    saveChar(); render();
  };
  window.toggleNoviceBD = function(key) {
    char.novice = char.novice || createDefaultChar().novice;
    const arr = char.novice.catBD || [];
    const i = arr.indexOf(key);
    if (i >= 0) arr.splice(i, 1);
    else arr.push(key);
    char.novice.catBD = arr;
    saveChar(); render();
  };
  window.changeSubclass = function(idx, subId) {
    char.clases[idx].subclaseId = subId ? Number(subId) : null;
    saveChar(); render();
  };
  window.addMulticlass = function() {
    const total = char.clases.reduce((a, c) => a + Number(c.nivel), 0);
    if (total >= 20) return;
    const nextCl = firstEligibleClass(computeCharacter());
    if (!nextCl) { toast("Ninguna clase disponible cumple sus requisitos de característica"); return; }
    char.clases.push({ classId: nextCl.id, nivel: 1, subclaseId: null });
    toast("Multiclase añadida: " + nextCl.nombre);
    saveChar(); render();
  };
  window.removeMulticlass = function(idx) {
    if (idx === 0 || char.clases.length <= 1) return;
    char.clases.splice(idx, 1);
    saveChar(); render();
  };

  window.selectBackground = function(id) { char.trasfondoId = id ? Number(id) : null; saveChar(); render(); };
  window.toggleSkill = function(name) {
    const comp = computeCharacter();
    const st = comp.skillMap[name];
    if (!st || st.isFixed) return;
    const arr = char.pickedSkills || [];
    const i = arr.indexOf(name);
    if (i >= 0) {
      arr.splice(i, 1);
      const ei = (char.pickedExpertise || []).indexOf(name);
      if (ei >= 0) char.pickedExpertise.splice(ei, 1);
    } else {
      if (!st.canSelectNow) {
        toast("Límite de habilidades alcanzado o habilidad no disponible");
        return;
      }
      arr.push(name);
    }
    char.pickedSkills = arr;
    saveChar(); render();
  };
  window.toggleExp = function(name) {
    const comp = computeCharacter();
    const st = comp.skillMap[name];
    if (!st || st.expFixed) return;
    const arr = char.pickedExpertise || [];
    const i = arr.indexOf(name);
    if (i >= 0) {
      arr.splice(i, 1);
    } else {
      if (!st.canSelectExpNow) {
        toast("Límite de Pericia alcanzado");
        return;
      }
      arr.push(name);
    }
    char.pickedExpertise = arr;
    saveChar(); render();
  };
  window.copyBgEquipment = function() {
    const bg = getBackground();
    if (!bg || !bg.equipo) return;
    if (isBgEquipmentPresent(bg)) { toast("El equipo de trasfondo ya está en tu inventario"); return; }
    char.inventory = char.inventory || [];
    char.inventory.push(`${bg.nombre}: ${bg.equipo}`);
    toast("Equipo de trasfondo añadido al inventario");
    saveChar(); render();
  };

  window.addStartingChoice = function(slotIdx, choiceIdx) {
    const comp = computeCharacter();
    const fcName = comp.firstClass ? comp.firstClass.cl.nombre : "";
    const se = STARTING_EQUIPMENT[fcName];
    if (!se || !se.slots || !se.slots[slotIdx]) return;
    const ch = se.slots[slotIdx][choiceIdx];
    if (!ch || !ch.grants || !ch.grants.length) return;
    if (!ch.grants.every(g => isGrantAllowedByProf(g, comp))) {
      toast("No tienes competencia con parte de esta opción");
      return;
    }

    // Reutilizar el rastreo de índices para no duplicar partes que ya estén en el equipo
    const usedW = new Set(), usedI = new Set();
    const prevSlots = evalStartingSlots(se.slots.slice(0, slotIdx), comp);
    // Marcar ya usados por ranuras anteriores ya resueltas
    prevSlots.forEach(ps => {
      if (ps.chosenChoice) {
        ps.chosenChoice.grants.forEach(g => {
          const hit = findGrantMatchIndex(g, usedW, usedI);
          if (hit && hit.kind === "w") usedW.add(hit.idx);
          if (hit && hit.kind === "i") usedI.add(hit.idx);
        });
      }
    });

    char.weapons = char.weapons || [];
    char.inventory = char.inventory || [];

    const addWeaponObj = w => {
      const isRange = (w.categoria || "").toLowerCase().includes("distancia");
      const isFinesse = (w.propiedades || "").toLowerCase().includes("sutil");
      const wNorm = norm(w.nombre);
      const stat = wNorm.includes("libro avanzado") ? "INT"
        : wNorm.includes("instrumento-arma") ? "CAR"
        : (isRange ? "DES" : (isFinesse && comp.mods.DES > comp.mods.FUE ? "DES" : "FUE"));
      char.weapons.push({ name: w.nombre, stat, prof: true, magic: 0, atkExtra: 0, dmgExtra: 0, damage: w.dano, props: w.propiedades || "" });
      usedW.add(char.weapons.length - 1);
    };

    ch.grants.forEach(g => {
      const existing = findGrantMatchIndex(g, usedW, usedI);
      if (existing) {
        if (existing.kind === "w") usedW.add(existing.idx);
        if (existing.kind === "i") usedI.add(existing.idx);
        return;
      }
      if (g.type === "armor") {
        const arm = findCatArmor(g);
        if (arm) char.armorMode = "eq:" + arm.id;
      } else if (g.type === "shield") {
        char.useShield = true;
      } else if (g.type === "weapon") {
        const w = findCatWeapon(g);
        if (w) addWeaponObj(w);
      } else if (g.type === "customWeapon") {
        char.weapons.push({ name: g.name, stat: "FUE", prof: true, magic: 0, atkExtra: 0, dmgExtra: 0, damage: g.damage || "1d6 contundente", props: "" });
        usedW.add(char.weapons.length - 1);
      } else if (g.type === "kit") {
        const kit = ((DATA.equipo && DATA.equipo.kits_inicio) || []).find(k => k.id === g.id);
        const label = kit ? `${kit.nombre} (${kit.contenido})` : ch.label;
        char.inventory.push(label);
        usedI.add(char.inventory.length - 1);
      } else if (g.type === "tool") {
        const t = ((DATA.equipo && DATA.equipo.herramientas) || []).find(x => matchAliases(norm(x.nombre), g.match, g.exclude));
        char.inventory.push(t ? `${t.nombre} [${t.coste}]` : g.text);
        usedI.add(char.inventory.length - 1);
      } else if (g.type === "adv") {
        const list = (DATA.equipo && DATA.equipo.objetos_aventurero) || [];
        const obj = list.find(x => matchAliases(norm(x.nombre), g.match, g.exclude))
          || (g.subMatch ? list.find(x => norm(x.subcategoria).includes(g.subMatch)) : null);
        char.inventory.push(obj ? `${obj.nombre} [${obj.coste}]` : g.text);
        usedI.add(char.inventory.length - 1);
      } else if (g.type === "inv") {
        char.inventory.push(g.text);
        usedI.add(char.inventory.length - 1);
      }
    });

    toast("Añadido al equipo: " + ch.label);
    saveChar(); render();
  };

  window.stepExtraFeat = function(delta) {
    char.extraFeatCount = Math.max(0, (Number(char.extraFeatCount) || 0) + delta);
    saveChar(); render();
  };
  window.setAsiField = function(idx, field, val) {
    char.asiChoices[idx][field] = val;
    if (field === "doteId") char.asiChoices[idx].doteStat = null;
    saveChar(); render();
  };

  window.addCatalogWeapon = function() {
    const comp = computeCharacter();
    const w = ((DATA.equipo && DATA.equipo.armas) || []).find(x => x.id === Number(UI.weaponSelectId));
    if (!w || !comp.isWeaponAllowed(w)) {
      toast("No tienes competencia con esa arma");
      return;
    }
    const isRange = w.categoria.includes("distancia");
    const isFinesse = (w.propiedades || "").toLowerCase().includes("sutil");
    const wNorm = norm(w.nombre);
    const stat = wNorm.includes("libro avanzado") ? "INT"
      : wNorm.includes("instrumento-arma") ? "CAR"
      : (isRange ? "DES" : (isFinesse && comp.mods.DES > comp.mods.FUE ? "DES" : "FUE"));
    char.weapons.push({ name: w.nombre, stat, prof: true, magic: 0, atkExtra: 0, dmgExtra: 0, damage: w.dano, props: w.propiedades });
    toast("Arma equipada: " + w.nombre);
    saveChar(); render();
  };
  window.addCustomWeapon = function() {
    char.weapons.push({ name: "Ataque sin armas / natural", stat: "FUE", prof: true, magic: 0, atkExtra: 0, dmgExtra: 0, damage: "1d4 contundente", props: "" });
    saveChar(); render();
  };
  window.dupWeapon = function(idx) {
    const src = char.weapons && char.weapons[idx];
    if (!src) return;
    const copy = Object.assign({ atkExtra: 0, dmgExtra: 0 }, src, { name: src.name + " (Alt.)" });
    char.weapons.splice(idx + 1, 0, copy);
    saveChar(); render();
    toast("Arma duplicada — ajusta Atq± y Daño± si necesitas un ayuda memoria");
  };
  window.setWeaponField = function(idx, field, val) {
    const w = char.weapons && char.weapons[idx];
    if (!w) return;
    const prevComp = computeCharacter();
    const prevProfLegal = calcWeaponBonuses(w, prevComp).isProfLegal;
    w[field] = val;
    saveChar();
    const comp = computeCharacter();
    const wm = calcWeaponBonuses(w, comp);
    const readout = document.querySelector(`[data-weapon-readout="${idx}"]`);
    const status = document.querySelector(`[data-weapon-status="${idx}"]`);
    if (readout) {
      readout.innerHTML = `Ataque: <strong style="color:var(--accent);">${fmtMod(wm.atkMod)}</strong> &bull; Daño: <strong style="color:var(--ink);">${esc(w.damage)} ${wm.dmgMod ? fmtMod(wm.dmgMod) : ""}</strong>${wm.styleNote ? ` <span class="tag tag-ok">${esc(wm.styleNote)}</span>` : ""}`;
    }
    if (status) {
      status.innerHTML = !wm.isProfLegal ? '<strong style="color:var(--err);">Sin competencia con tu clase/raza actual</strong>' : esc(w.props || "");
    }
    if (field === "name" && prevProfLegal !== wm.isProfLegal) {
      render();
    }
  };
  window.removeWeapon = function(idx) { char.weapons.splice(idx, 1); saveChar(); render(); };
  window.setCoin = function(k, val) { char.coins[k] = Math.max(0, val || 0); saveChar(); };
  window.setEquipCat = function(cat) {
    UI.itemSelectCat = cat;
    UI.itemSelectId = 0;
    render();
  };
  window.addCatalogItem = function() {
    const comp = computeCharacter();
    const list = (DATA.equipo && DATA.equipo[UI.itemSelectCat]) || [];
    const it = list.find(x => x.id === Number(UI.itemSelectId));
    if (!it) return;
    if (UI.itemSelectCat === "kits_inicio" && !comp.perms.kits.has(it.id)) return;
    if (UI.itemSelectCat === "herramientas" && !comp.isToolAllowed(it)) return;
    if (UI.itemSelectCat === "objetos_aventurero" && !comp.isAdvObjectAllowed(it)) return;
    const label = it.contenido ? `${it.nombre} (${it.contenido})` : `${it.nombre} [${it.coste}]`;
    char.inventory.push(label);
    toast("Añadido: " + it.nombre);
    saveChar(); render();
  };
  window.addCustomInvItem = function() {
    const inp = document.getElementById("customInvInput");
    if (!inp || !inp.value.trim()) return;
    char.inventory.push(inp.value.trim());
    saveChar(); render();
  };
  window.removeInvItem = function(idx) { char.inventory.splice(idx, 1); saveChar(); render(); };

  window.toggleCharSpell = function(id) {
    if (typeof id === "string") { char.customSpells = (char.customSpells || []).filter(x => "c" + x.cid !== id); saveChar(); render(); return; }
    const arr = char.spells || [];
    const i = arr.findIndex(x => x.id === id);
    if (i >= 0) arr.splice(i, 1);
    else {
      const comp0 = computeCharacter(), sp0 = (DATA.hechizos || []).find(x => x.id === id);
      const lk = sp0 ? spellLock(sp0, comp0) : { ok: false, why: "Hechizo desconocido" };
      if (!lk.ok) { toast("Bloqueado: " + lk.why); return; }
      arr.push({ id, prepared: true });
      char.spells = arr;
      const me = currentSpellList(); spellAssign(computeCharacter(), me);
      const mine = me.find(x => x.id === id);
      if (mine && mine.owner && mine.owner.prep && mine.owner.uP > mine.owner.cap) {
        arr[arr.length - 1].prepared = false;
        toast(`Añadido a tu lista (límite de preparados lleno: ${mine.owner.cap}/${mine.owner.cap})`);
      }
    }
    char.spells = arr;
    saveChar(); render();
  };
  window.toggleSpellPrepared = function(id) {
    if (typeof id === "string") {
      const c = (char.customSpells || []).find(x => "c" + x.cid === id); if (!c) return;
      if (!c.prepared && preparedLocked(id, computeCharacter())) { toast("Ya alcanzaste el máximo de conjuros preparados"); return; }
      c.prepared = !c.prepared; saveChar(); render(); return;
    }
    const item = (char.spells || []).find(x => x.id === id);
    if (item && !item.prepared && preparedLocked(id, computeCharacter())) { toast("Ya alcanzaste el máximo de conjuros preparados"); return; }
    if (item) item.prepared = !item.prepared;
    saveChar(); render();
  };

  window.toggleClassOpt = function(field, id) {
    char[field] = Array.isArray(char[field]) ? char[field] : [];
    const i = char[field].indexOf(id);
    if (i >= 0) char[field].splice(i, 1);
    else char[field].push(id);
    saveChar(); render();
  };
  window.toggleExtraSpell = function(id) {
    char.extraSpells = char.extraSpells || [];
    const i = char.extraSpells.findIndex(x => x.id === id);
    if (i >= 0) char.extraSpells.splice(i, 1);
    else char.extraSpells.push({ id, source: UI.extraSpellSource || "Adicional", prepared: true });
    saveChar(); render();
  };
  window.toggleExtraSpellPrepared = function(id) {
    const it = (char.extraSpells || []).find(x => x.id === id);
    if (it) { it.prepared = !it.prepared; saveChar(); render(); }
  };
  window.setExtraSpellSource = function(id, val) {
    const it = (char.extraSpells || []).find(x => x.id === id);
    if (it) { it.source = val; saveChar(); }
  };
  window.toggleHideAutoSpell = function(id) {
    const numId = Number(id);
    char.hiddenAutoSpells = (char.hiddenAutoSpells || []).map(Number);
    const i = char.hiddenAutoSpells.indexOf(numId);
    if (i >= 0) {
      char.hiddenAutoSpells.splice(i, 1);
      toast("Conjuro automático restaurado");
    } else {
      char.hiddenAutoSpells.push(numId);
      toast("Conjuro automático ocultado");
    }
    saveChar(); render();
  };
  window.restoreAllAutoSpells = function() {
    char.hiddenAutoSpells = [];
    toast("Todos los conjuros automáticos restaurados");
    saveChar(); render();
  };
  window.clearExtraSpells = function() {
    if (!confirm("¿Vaciar todos los hechizos adicionales manuales?")) return;
    char.extraSpells = [];
    saveChar(); render();
  };
  window.addAllSubclassSpells = function() {
    const comp = computeCharacter();
    char.extraSpells = char.extraSpells || [];
    const picked = new Set([...(char.extraSpells || []).map(x => x.id), ...(char.spells || []).map(x => x.id)]);
    let added = 0;
    comp.casters.forEach(c => {
      (c.freeSpellIds || []).forEach(sid => {
        if (!picked.has(sid)) {
          char.extraSpells.push({ id: sid, source: "Subclase", prepared: true });
          picked.add(sid);
          added++;
        }
      });
    });
    saveChar(); render();
    toast(added ? `Se añadieron ${added} conjuro(s) de subclase a Hechizos Adicionales` : "Todos los conjuros de subclase ya estaban en tu grimorio");
  };

  window.clearSpells = function() {
    if (!confirm("¿Vaciar todos los hechizos de clase y personalizados?")) return;
    char.spells = []; char.customSpells = [];
    saveChar(); render();
  };

  // Modales
  window.openModal = function(title, html) {
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalBody").innerHTML = html;
    document.getElementById("modalBg").classList.add("open");
  };
  window.closeModal = function() { document.getElementById("modalBg").classList.remove("open"); };
  window.openDataWarningsModal = function() {
    if (!DATA_WARNINGS.length) { toast("Sin avisos de integridad de datos"); return; }
    openModal(`Validador de Datos (${DATA_WARNINGS.length} aviso${DATA_WARNINGS.length === 1 ? "" : "s"})`, `
      <div class="callout callout-warn" style="margin-top:0;">
        Se detectaron posibles colisiones de ID o referencias rotas al cargar los archivos de <code>datos/</code>. Revísalos si agregaste o editaste hechizos, armas o subclases recientemente:
      </div>
      <ul style="margin:8px 0 0 18px;font-size:12.5px;line-height:1.5;">
        ${DATA_WARNINGS.map(w => `<li style="margin-bottom:4px;">${esc(w)}</li>`).join("")}
      </ul>
    `);
  };
  window.openRaceDetail = function() { const r = getRace(); if (r) openModal(`${r.nombre} [${r.categoria}]`, formatFullProse(r.descripcion)); };
  window.openBgDetail = function() { const bg = getBackground(); if (bg) openModal(`Trasfondo: ${bg.nombre}`, formatFullProse(bg.descripcion)); };
  window.openClassDetail = function(classId, section) {
    const c = getClassById(classId); if (!c) return;
    if (section === "extras") {
      openModal(`${c.nombre} — Extras`, (c.extras || []).map(ex => `<h3 style="color:var(--accent);margin-top:0;">${esc(ex.titulo)}</h3>${formatFullProse(ex.contenido)}`).join("<hr>"));
    } else {
      const baseHtml = formatClassFeaturesModal(c.rasgos_base, c.nombre, null);
      const tashaHtml = c.opciones_tasha ? `<hr><h3 style="color:var(--accent);">Opciones de Tasha</h3>${formatClassFeaturesModal(c.opciones_tasha, c.nombre, null)}` : "";
      openModal(`${c.nombre} — Rasgos Base`, baseHtml + tashaHtml);
    }
  };
  window.openSubclassDetail = function(classId, subId) {
    const c = getClassById(classId), s = getSubclass(c, subId);
    if (!s) return;
    let html = "";
    if (s.descripcion) html += formatClassFeaturesModal(s.descripcion, c.nombre, s.nombre);
    // Conjuros de subclase (RO o Homebrew)
    if (s.conjuros_subclase && Array.isArray(s.conjuros_subclase.lista)) {
      html += `<div class="callout callout-accent" style="margin:10px 0;"><strong>Conjuros de Subclase:</strong><table class="stat-table" style="margin-top:6px;"><thead><tr><th>Nv.</th><th>Conjuros</th></tr></thead><tbody>` +
        s.conjuros_subclase.lista.map(row => `<tr><td><strong>${row.nivel_clase}</strong></td><td style="text-align:left;">${(row.hechizos || []).map(h => esc(fixName(h.nombre))).join(", ")}</td></tr>`).join("") +
        `</tbody></table></div>`;
    } else if (Array.isArray(s.conjuros_vinculo) && s.conjuros_vinculo.length) {
      const byLvl = {};
      s.conjuros_vinculo.forEach(v => { (byLvl[v.nivel_clase] = byLvl[v.nivel_clase] || []).push(v.nombre || (findAnySpell(v.hechizo_id) || {}).nombre || ""); });
      html += `<div class="callout callout-accent" style="margin:10px 0;"><strong>Conjuros del Vínculo:</strong><table class="stat-table" style="margin-top:6px;"><thead><tr><th>Nv.</th><th>Conjuros</th></tr></thead><tbody>` +
        Object.keys(byLvl).sort((a, b) => a - b).map(lv => `<tr><td><strong>${lv}</strong></td><td style="text-align:left;">${byLvl[lv].map(n => esc(fixName(n))).join(", ")}</td></tr>`).join("") +
        `</tbody></table></div>`;
    }
    // Rasgos estructurados por nivel (subclases RO / Homebrew)
    const subArr = Array.isArray(s.rasgos_por_nivel) ? s.rasgos_por_nivel : (Array.isArray(s.rasgos) ? s.rasgos : null);
    if (subArr && subArr.length) {
      html += subArr.map(r => {
        const disp = fixName(r.nombre || r.titulo, c.nombre, r.nivel, s.nombre);
        return `<div class="prose-feat-card"><div class="prose-feat-head"><span class="prose-feat-title">${esc(disp)}</span>${r.nivel ? `<span class="prose-feat-lvl">Nivel ${r.nivel}</span>` : ""}</div>${formatFullProse(r.descripcion || r.texto || "")}</div>`;
      }).join("");
    }
    // Catálogos Super Novice
    if (s.catalogos) {
      const cat = s.catalogos;
      if (cat.catalogo_a_competencias) {
        html += `<div class="prose-subhead">Catálogo A — Competencias</div><table class="stat-table"><thead><tr><th>Paquete</th><th>Competencias</th></tr></thead><tbody>` +
          cat.catalogo_a_competencias.map(x => `<tr><td style="text-align:left;"><strong>${esc(x.paquete)}</strong></td><td style="text-align:left;">${esc(x.competencias)}</td></tr>`).join("") + `</tbody></table>`;
      }
      [["catalogo_b_pasivos", "Catálogo B — Rasgos Pasivos"], ["catalogo_c_activos", "Catálogo C — Rasgos Activos"], ["catalogo_d_magicos", "Catálogo D — Rasgos Mágicos"]].forEach(([k, title]) => {
        if (cat[k] && cat[k].length) {
          html += `<div class="prose-subhead">${esc(title)}</div>` +
            cat[k].map(x => `<p style="margin:0 0 6px;"><strong>${esc(x.rasgo)}</strong> <span class="tag">${esc(x.origen)}</span>: ${inlineRich(x.funcionamiento, false)}</p>`).join("");
        }
      });
    }
    openModal(`${c.nombre} — ${fixName(s.nombre)}`, html || "<p>Sin descripción disponible.</p>");
  };
  window.openFeatDetail = function(id) {
    const f = getFeatById(id);
    if (f) openModal(`Dote: ${f.nombre}`, (f.requisito ? `<div class="callout callout-warn" style="margin-top:0;"><strong>Requisito:</strong> ${esc(f.requisito)}</div>` : "") + formatFullProse(f.descripcion));
  };
  window.openSpellDetail = function(id) {
    const sp = findAnySpell(id);
    if (!sp) return;
    openModal(sp.nombre, `
      <div class="callout" style="margin-top:0;margin-bottom:10px;">
        <strong>${sp.nivel===0?"Truco":"Nivel "+sp.nivel} &bull; ${esc(sp.escuela)}</strong>${sp.ritual?" (Ritual)":""}<br>
        <strong>Tiempo:</strong> ${esc(sp.tiempo_lanzamiento)} &bull; <strong>Alcance:</strong> ${esc(sp.alcance)}<br>
        <strong>Componentes:</strong> ${esc(compShort(sp.componentes))} &bull; <strong>Duración:</strong> ${esc(sp.duracion)}<br>
        <strong>Clases:</strong> ${esc((sp.clases||[]).join(", "))}
      </div>
      ${formatFullProse(sp.descripcion)}
      ${sp.en_niveles_superiores ? `<div class="callout callout-accent"><strong>En niveles superiores:</strong> ${esc(sp.en_niveles_superiores)}</div>` : ""}
    `);
  };

  window.exportChar = function() {
    const blob = new Blob([JSON.stringify(char, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    const safeName = (char.nombre || "personaje_dnd5e").replace(/[^a-zA-Z0-9áéíóúñÁÉÍÓÚÑ_\- ]/g, "").trim().replace(/\s+/g, "_");
    a.href = URL.createObjectURL(blob);
    a.download = `${safeName || "personaje"}${EXPORT_SUFFIX}`;
    a.click();
    URL.revokeObjectURL(a.href);
    toast("Personaje guardado en .json");
  };
  window.importChar = function(ev) {
    const file = ev.target.files && ev.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        char = sanitizeCharClasses(Object.assign(createDefaultChar(), JSON.parse(reader.result)));
        const slot = roster.list.find(x => x.id === roster.activeId);
        if (slot) slot.data = char;
        saveChar(); render(); toast("Personaje cargado");
      } catch { alert("El archivo no es un JSON válido de personaje."); }
    };
    reader.readAsText(file);
    ev.target.value = "";
  };
  window.resetChar = function() {
    if (!confirm("¿Reiniciar el creador para crear un personaje nuevo?")) return;
    char = sanitizeCharClasses(createDefaultChar());
    saveChar(); render(); toast("Personaje reiniciado");
  };
  window.toggleTheme = function() {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    document.getElementById("themeBtn").textContent = next === "dark" ? "Modo Pergamino" : "Modo Oscuro";
    try { localStorage.setItem("dnd5e_ed_theme", next); } catch {}
  };
  (function initTheme() {
    try {
      if (localStorage.getItem("dnd5e_ed_theme") === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
        document.getElementById("themeBtn").textContent = "Modo Pergamino";
      }
    } catch {}
  })();

  // =========================================================================
  // RENDERIZADO Y EVENTOS
  // =========================================================================
  let lastRenderedTab = null;

  function bindLiveInputs() {
    const bindSearch = (id, uiKey) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener("input", () => {
        const pos = el.selectionStart;
        UI[uiKey] = el.value;
        render();
        const again = document.getElementById(id);
        if (again) {
          try { again.focus({ preventScroll: true }); } catch { again.focus(); }
          try { again.setSelectionRange(pos, pos); } catch {}
        }
      });
    };
    bindSearch("raceSearch", "raceSearch");
    const rInp = document.getElementById("raceSearch");
    if (rInp) {
      rInp.addEventListener("keydown", e => {
        if (e.key === "Enter") {
          const firstBtn = document.querySelector('[data-race-hit="0"]');
          if (firstBtn) {
            e.preventDefault();
            pickRaceResult(Number(firstBtn.dataset.raceId), Number(firstBtn.dataset.subIdx));
          }
        } else if (e.key === "Escape" && UI.raceSearch) {
          e.preventDefault();
          clearRaceSearch();
        }
      });
    }
    bindSearch("spellSearch", "spellSearch");
    bindSearch("extraSpellSearch", "extraSpellSearch");
  }

  function render() {
    const app = document.getElementById("app");
    if (!DATA.clases || !DATA.clases.length || !DATA.razas || !DATA.hechizos) {
      const hint = IS_HB
        ? "Coloca los archivos en la raíz junto a <code>datos/</code> y verifica que exista <code>datos/homebrew/</code> (o <code>datos/hombrew/</code>)."
        : IS_RO
          ? "Coloca los archivos en la raíz junto a <code>datos/</code> y verifica que exista <code>datos/ro/</code> (con <code>clases_ro.js</code>, <code>subclases_ro.js</code>, <code>hechizos_ro.js</code>, <code>equipo_ro.js</code> y <code>reglas_ro.js</code>)."
          : "Coloca este archivo en la raíz junto a las carpetas <code>app/</code> y <code>datos/</code>.";
      app.innerHTML = `<div class="panel"><div class="panel-head"><h2>No se encontraron los archivos de datos</h2></div><div class="panel-body">${hint}</div></div>`;
      return;
    }

    const sameTab = lastRenderedTab === UI.tab;
    const winX = Math.max(window.scrollX || 0, document.documentElement.scrollLeft || 0, document.body.scrollLeft || 0);
    const winY = Math.max(window.scrollY || 0, document.documentElement.scrollTop || 0, document.body.scrollTop || 0);
    const prevHeight = sameTab ? app.offsetHeight : 0;
    const innerScrolls = {};
    if (sameTab) {
      app.querySelectorAll("[data-scroll-key]").forEach(el => {
        innerScrolls[el.dataset.scrollKey] = el.scrollTop;
      });
      if (prevHeight > 0) app.style.minHeight = prevHeight + "px";
      if (document.activeElement && app.contains(document.activeElement)) {
        try { document.activeElement.blur(); } catch {}
      }
    }

    const comp = computeCharacter();
    updateHeader(comp);

    if (UI.tab === "atributos") app.innerHTML = renderAtributosTab(comp);
    else if (UI.tab === "clases") app.innerHTML = renderClasesTab(comp);
    else if (UI.tab === "habilidades") app.innerHTML = renderHabilidadesTab(comp);
    else if (UI.tab === "dotes") app.innerHTML = renderDotesTab(comp);
    else if (UI.tab === "equipo") app.innerHTML = renderEquipoTab(comp);
    else if (UI.tab === "grimorio") app.innerHTML = renderGrimorioTab(comp);
    else if (UI.tab === "bio") app.innerHTML = renderBioTab();
    else if (UI.tab === "hoja") app.innerHTML = renderHojaTab(comp);

    lastRenderedTab = UI.tab;
    bindLiveInputs();

    if (sameTab) {
      const restore = () => {
        app.querySelectorAll("[data-scroll-key]").forEach(el => {
          const saved = innerScrolls[el.dataset.scrollKey];
          if (saved !== undefined) el.scrollTop = saved;
        });
        window.scrollTo(winX, winY);
      };
      restore();
      requestAnimationFrame(() => {
        restore();
        requestAnimationFrame(() => {
          app.style.minHeight = "";
          restore();
        });
      });
    } else {
      app.style.minHeight = "";
      window.scrollTo(0, 0);
    }

    if (UI.tab === "hoja") requestAnimationFrame(fitSheets);
  }

  document.getElementById("hdrName").addEventListener("input", e => {
    char.nombre = e.target.value;
    saveChar();
    syncNameDisplays(char.nombre);
    if (UI.tab === "hoja") render();
  });

  document.querySelectorAll("#mainNav .tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      UI.tab = btn.dataset.tab;
      document.querySelectorAll("#mainNav .tab-btn").forEach(b => b.classList.toggle("active", b === btn));
      render();
    });
  });

  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

  // Respaldos automáticos de rutas alternativas para Homebrew (datos/hombrew/) y RO (Datos_RO_Completo/)
  function loadFallbackScripts(list) {
    let pending = list.length;
    const done = () => {
      if (--pending === 0) {
        _compatCollisions = [];
        compat();
        validateDataIntegrity();
        char = sanitizeCharClasses(char);
        render();
      }
    };
    list.forEach(src => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = done;
      s.onerror = done;
      document.body.appendChild(s);
    });
  }

  if (IS_HB && (!DATA.clases || !DATA.clases.length) && DATA.razas && DATA.hechizos) {
    loadFallbackScripts([
      "datos/hombrew/clases_homebrew.js",
      "datos/hombrew/multiclase_homebrew.js",
      "datos/hombrew/equipo_homebrew.js",
      "datos/hombrew/hechizos_hoja_espiritual.js"
    ]);
  } else if (IS_RO && (!DATA.clases || !DATA.clases.length) && DATA._rawClases && DATA.razas && DATA.hechizos) {
    loadFallbackScripts([
      "Datos_RO_Completo/clases_ro.js",
      "Datos_RO_Completo/subclases_ro.js",
      "Datos_RO_Completo/hechizos_ro.js",
      "Datos_RO_Completo/equipo_ro.js",
      "Datos_RO_Completo/reglas_ro.js"
    ]);
  } else {
    render();
  }
})();
