// ===== Parámetros editables =====
const CONFIG = {
  iva: 0.21,
  honorarios: {                     // venta o alquiler, € sin IVA, en Valencia o Teruel ciudad
    piso:        { pequeno: 90,  medio: 120, amplio: 150 },
    unifamiliar: { pequeno: 200, medio: 200, amplio: 200 }
  },
  recargoIRPF: 50,                  // segundo certificado, € sin IVA
  ayudas: { ciudad: 450, fuera: 500 }, // expediente completo, € sin IVA
  ciudadKm: 10,                     // hasta aquí se considera ciudad (sin desplazamiento)
  tasa: { cv: 10.19, aragon: 0 },   // por certificado, sin IVA (CV a confirmar)
  tasaSegunda: 0.5,                 // el segundo certificado paga esta fracción de la tasa
  desplazamiento: [                 // hasta X km → suplemento en € sin IVA
    { hasta: 20,  importe: 0 },
    { hasta: 50,  importe: 10 },
    { hasta: 100, importe: 20 },
    { hasta: 150, importe: 30 },
    { hasta: 200, importe: 40 }
  ],
  alicanteMaxKm: 150
};

const ZONAS = [
  { grupo: 'Provincia de Valencia', region: 'cv', items: [
    ['valencia', 'Valencia ciudad', 'Valencia', 0],
    ['horta', "L'Horta (área metropolitana)", 'Valencia', 12],
    ['morvedre', 'Camp de Morvedre (Sagunto)', 'Valencia', 35],
    ['riberabaixa', 'Ribera Baixa (Sueca)', 'Valencia', 40],
    ['campturia', 'Camp de Túria (Llíria)', 'Valencia', 45],
    ['riberaalta', 'Ribera Alta (Alzira)', 'Valencia', 45],
    ['bunol', 'Hoya de Buñol (Buñol)', 'Valencia', 45],
    ['navarres', 'La Canal de Navarrés (Navarrés)', 'Valencia', 65],
    ['costera', 'La Costera (Xàtiva)', 'Valencia', 70],
    ['safor', 'La Safor (Gandia)', 'Valencia', 75],
    ['serranos', 'Los Serranos (Chelva)', 'Valencia', 80],
    ['requena', 'Utiel-Requena (Requena)', 'Valencia', 80],
    ['albaida', "La Vall d'Albaida (Ontinyent)", 'Valencia', 95],
    ['cofrentes', 'Valle de Cofrentes-Ayora (Ayora)', 'Valencia', 95],
    ['ademuz', 'Rincón de Ademuz (Ademuz)', 'Teruel', 45]
  ]},
  { grupo: 'Provincia de Castellón', region: 'cv', items: [
    ['palancia', 'Alto Palancia (Segorbe)', 'Valencia', 55],
    ['planabaixa', 'Plana Baixa (Vila-real)', 'Valencia', 75],
    ['mijares', 'Alto Mijares (Montanejos)', 'Teruel', 75],
    ['planaalta', 'Plana Alta (Castellón de la Plana)', 'Valencia', 85],
    ['alcalaten', "L'Alcalatén (L'Alcora)", 'Valencia', 90],
    ['ports', 'Els Ports (Morella)', 'Teruel', 120],
    ['altmaestrat', 'Alt Maestrat (Albocàsser)', 'Teruel', 125],
    ['baixmaestrat', 'Baix Maestrat (Vinaròs)', 'Valencia', 175]
  ]},
  { grupo: 'Norte de Alicante', region: 'cv', items: [
    ['marinaalta', 'Marina Alta (Dénia)', 'Valencia', 90],
    ['comtat', 'El Comtat (Cocentaina)', 'Valencia', 105],
    ['alcoia', "L'Alcoià (Alcoy)", 'Valencia', 110],
    ['marinabaixa', 'Marina Baixa (Benidorm)', 'Valencia', 140]
  ]},
  { grupo: 'Provincia de Teruel', region: 'aragon', items: [
    ['teruel', 'Teruel ciudad', 'Teruel', 0],
    ['comteruel', 'Comunidad de Teruel (pueblos)', 'Teruel', 25],
    ['albarracin', 'Sierra de Albarracín (Albarracín)', 'Teruel', 40],
    ['gudar', 'Gúdar-Javalambre (Mora de Rubielos)', 'Teruel', 40],
    ['mineras', 'Cuencas Mineras (Utrillas)', 'Teruel', 75],
    ['maestrazgo', 'Maestrazgo (Cantavieja)', 'Teruel', 75],
    ['jiloca', 'Jiloca (Calamocha)', 'Teruel', 85],
    ['andorra', 'Andorra-Sierra de Arcos (Andorra)', 'Teruel', 115],
    ['bajomartin', 'Bajo Martín (Híjar)', 'Teruel', 140],
    ['bajoaragon', 'Bajo Aragón (Alcañiz)', 'Teruel', 145],
    ['matarrana', 'Matarraña (Valderrobres)', 'Teruel', 160]
  ]}
];
// ===== Fin de parámetros =====

// Código postal → [municipio, km aproximados, base (V = Valencia, T = Teruel)]
const CP = {"03001":["Alicante",165,"V"],"03002":["Alicante",165,"V"],"03003":["Alicante",165,"V"],"03004":["Alicante",160,"V"],"03005":["Alicante",160,"V"],"03006":["Alicante",165,"V"],"03007":["Alicante",165,"V"],"03008":["Alicante",165,"V"],"03009":["Alicante",160,"V"],"03010":["Alicante",160,"V"],"03011":["Alicante",160,"V"],"03012":["Alicante",160,"V"],"03013":["Alicante",160,"V"],"03014":["Alicante",160,"V"],"03015":["Alicante",160,"V"],"03016":["Alicante",160,"V"],"03070":["Alicante",165,"V"],"03071":["Alicante",165,"V"],"03080":["Alicante",165,"V"],"03100":["Abio",135,"V"],"03108":["Torre De Les Maçanes, La",125,"V"],"03109":["Tibi",135,"V"],"03110":["Mutxamel",155,"V"],"03111":["Busot",145,"V"],"03112":["Alicante",155,"V"],"03113":["Foncalent",165,"V"],"03114":["Alicante",165,"V"],"03115":["Monnegre",145,"V"],"03130":["Santa Pola",185,"V"],"03138":["Tabarca",180,"V"],"03139":["Barrio Alto",180,"V"],"03140":["Guardamar del Segura",200,"V"],"03149":["Moncayo",205,"V"],"03150":["Dolores",195,"V"],"03158":["Catral",195,"V"],"03159":["Daya Nueva",200,"V"],"03160":["Almoradí",200,"V"],"03169":["Algorfa",200,"V"],"03170":["Rojales",205,"V"],"03176":["Montebello",205,"V"],"03177":["Daya Vieja",200,"V"],"03178":["Benijófar",205,"V"],"03179":["Formentera Del Segura",205,"V"],"03180":["Torrevieja",220,"V"],"03181":["Torrevieja",220,"V"],"03182":["Torrevieja",220,"V"],"03183":["Torrevieja",215,"V"],"03184":["Torrevieja",215,"V"],"03185":["Torrevieja",220,"V"],"03186":["Torrevieja",220,"V"],"03187":["Los Montesinos",215,"V"],"03188":["Torrevieja",215,"V"],"03189":["Orihuela",225,"V"],"03190":["Pilar de la Horadada",235,"V"],"03191":["Pinar De Campoverde",235,"V"],"03193":["San Miguel de Salinas",220,"V"],"03194":["La Marina Del Pinet",210,"V"],"03195":["Los Arenales Del Sol",175,"V"],"03200":["Elx",180,"V"],"03201":["Elx",180,"V"],"03202":["Elx",180,"V"],"03203":["Elx",180,"V"],"03204":["Elx",180,"V"],"03205":["Elx",180,"V"],"03206":["Elx",180,"V"],"03207":["Elx",180,"V"],"03208":["Elx",180,"V"],"03290":["Elx",180,"V"],"03291":["Elx",180,"V"],"03292":["Elx",180,"V"],"03293":["Elx",180,"V"],"03294":["Elx",180,"V"],"03295":["Elx",180,"V"],"03296":["Elx",180,"V"],"03300":["Orihuela",210,"V"],"03310":["Jacarilla",210,"V"],"03311":["Camino De En Medio",215,"V"],"03312":["Los Desamparados",215,"V"],"03313":["Torremendo",215,"V"],"03314":["San Bartolome",205,"V"],"03315":["Los Riquelmes",200,"V"],"03316":["Benferri",205,"V"],"03317":["La Naya",205,"V"],"03318":["Lo Rocamora",200,"V"],"03319":["Entrenaranjos",205,"V"],"03320":["Torrellano",170,"V"],"03321":["Correntias Medias",205,"V"],"03322":["Molins",205,"V"],"03325":["La Campaneta",210,"V"],"03330":["Crevillent",185,"V"],"03339":["El Realengo",185,"V"],"03340":["Albatera",195,"V"],"03348":["Granja de Rocamora",200,"V"],"03349":["San Isidro",195,"V"],"03350":["Cox",195,"V"],"03360":["Callosa de Segura",200,"V"],"03369":["Rafal",200,"V"],"03370":["Redován",205,"V"],"03380":["Bigastro",210,"V"],"03390":["Benejúzar",210,"V"],"03400":["Villena",135,"V"],"03408":["Zafra, La (Nucleo)",130,"V"],"03409":["Cañada",130,"V"],"03410":["Biar",130,"V"],"03420":["Castalla",130,"V"],"03430":["Onil",125,"V"],"03440":["Ibi",125,"V"],"03450":["Banyeres de Mariola",115,"V"],"03459":["Casas De Maestre",115,"V"],"03460":["Beneixama",120,"V"],"03469":["El Salse",120,"V"],"03500":["Benidorm",135,"V"],"03501":["Benidorm",140,"V"],"03502":["Benidorm",135,"V"],"03503":["Benidorm",135,"V"],"03508":["Benidorm",135,"V"],"03509":["Finestrat",130,"V"],"03510":["Callosa d'En Sarrià",120,"V"],"03516":["Benimantell",115,"V"],"03517":["Confrides",115,"V"],"03518":["Bolulla",115,"V"],"03519":["Chines",115,"V"],"03520":["Cotelles",125,"V"],"03530":["La Nucia",125,"V"],"03540":["Alicante",140,"V"],"03550":["Sant Joan d'Alacant",130,"V"],"03559":["Alicante",130,"V"],"03560":["El Campello",150,"V"],"03569":["Aigües",140,"V"],"03570":["Era Soler",140,"V"],"03578":["Relleu",130,"V"],"03579":["Sella",130,"V"],"03580":["Devesa",110,"V"],"03581":["Alfas Del Pi, L'-Playa",110,"V"],"03589":["Santa Fe (Urbanizacion)",110,"V"],"03590":["Altea",130,"V"],"03599":["Altea",125,"V"],"03600":["Elda",160,"V"],"03610":["Petrer",145,"V"],"03630":["Sax",145,"V"],"03638":["Salinas",150,"V"],"03639":["La Colonia De Santa Eulalia",145,"V"],"03640":["Monover",160,"V"],"03649":["Cañada Roja",160,"V"],"03650":["Pinoso",170,"V"],"03657":["Raspay",170,"V"],"03658":["Rodriguillo",170,"V"],"03659":["La Caballusa",170,"V"],"03660":["Novelda",165,"V"],"03668":["Algueña",180,"V"],"03669":["Los Palaos",170,"V"],"03670":["Monforte del Cid",160,"V"],"03679":["Pozoblanco",160,"V"],"03680":["Aspe",170,"V"],"03688":["Fondó de les Neus, el",180,"V"],"03689":["Casas De Galiana",185,"V"],"03690":["Sant Vicent Del Raspeig",155,"V"],"03698":["Agost",150,"V"],"03699":["La Cañada",155,"V"],"03700":["Dénia",90,"V"],"03709":["Planes De Elias (Partida)",90,"V"],"03710":["Calp",130,"V"],"03720":["Benissa",125,"V"],"03723":["Llosa De Camacho",110,"V"],"03724":["Moravit",125,"V"],"03725":["Teulada",120,"V"],"03726":["Benitachell",120,"V"],"03727":["Xaló",115,"V"],"03728":["Alcalalí",110,"V"],"03729":["Senija",115,"V"],"03730":["Xabia",110,"V"],"03737":["Montgo-Toscamar",110,"V"],"03738":["Cap Marti",110,"V"],"03739":["Los Cerezos",110,"V"],"03740":["Gata de Gorgos",115,"V"],"03749":["Foyes Blanques",120,"V"],"03750":["Pedreguer",110,"V"],"03759":["Benidoleig",105,"V"],"03760":["Ondara",105,"V"],"03769":["Benimeli",100,"V"],"03770":["El Verger",100,"V"],"03778":["Beniarbeig",100,"V"],"03779":["Playa Santa Ana",100,"V"],"03780":["Pego",95,"V"],"03786":["Adsubia",95,"V"],"03788":["Vall de Gallinera",95,"V"],"03789":["La Vall D' Ebo",95,"V"],"03790":["Orba",105,"V"],"03791":["La Vall de Laguar",105,"V"],"03792":["Murla",110,"V"],"03793":["Castell de Castells",110,"V"],"03794":["Benigembla",110,"V"],"03795":["Tormos",100,"V"],"03800":["Alcoi",110,"V"],"03801":["Alcoi",110,"V"],"03802":["Alcoi",110,"V"],"03803":["Alcoi",110,"V"],"03804":["Alcoi",110,"V"],"03810":["Benilloba",110,"V"],"03811":["Gorga",110,"V"],"03812":["Millena",105,"V"],"03813":["Famorca",105,"V"],"03814":["Alcoleja",115,"V"],"03815":["Penàguila",115,"V"],"03816":["Benifallim",115,"V"],"03819":["La Canaleta",120,"V"],"03820":["Cocentaina",105,"V"],"03827":["Almudaina",105,"V"],"03828":["Planes",100,"V"],"03829":["Alqueria D'Asnar, L'",100,"V"],"03830":["Muro de Alcoy",100,"V"],"03837":["Agres",100,"V"],"03838":["Alfafara",105,"V"],"03839":["Turballos",100,"V"],"03840":["Gaianes",95,"V"],"03841":["Alcocer de Planes",100,"V"],"03850":["Beniarrés",95,"V"],"03860":["Lorcha",90,"V"],"03870":["Penella",110,"V"],"12001":["Castellón de la Plana",85,"V"],"12002":["Castellón de la Plana",85,"V"],"12003":["Castellón de la Plana",85,"V"],"12004":["Castellón de la Plana",85,"V"],"12005":["Castellón de la Plana",85,"V"],"12006":["Castellón de la Plana",85,"V"],"12070":["Castellón de la Plana",85,"V"],"12071":["Castellón de la Plana",85,"V"],"12080":["Castellón de la Plana",85,"V"],"12100":["Castellón de la Plana",75,"V"],"12110":["Alcora, l'",90,"V"],"12118":["Useres, Les",100,"V"],"12119":["Masdavall",95,"V"],"12120":["Lucena del Cid",95,"T"],"12121":["La Foya",85,"T"],"12122":["Figueroles",95,"V"],"12123":["Ludiente",85,"T"],"12124":["Villahermosa del Río",80,"T"],"12125":["Zucaina",80,"T"],"12126":["San Vicente De Cortes",75,"T"],"12127":["Cortes de Arenoso",65,"T"],"12130":["Sant Joan de Moró",90,"V"],"12131":["Las Crevadas",100,"T"],"12132":["Atzeneta del Maestrat",100,"T"],"12133":["Meanes",100,"T"],"12134":["Benafigos",95,"T"],"12135":["Vistabella Del Maestrazgo",90,"T"],"12140":["Albocàsser",125,"T"],"12150":["Villafranca del Cid",95,"T"],"12159":["Castellfort",105,"T"],"12160":["Fuentes En Segures",105,"T"],"12161":["La Torre D'En Besora",110,"T"],"12162":["Vilar de Canes",115,"T"],"12163":["Culla",105,"T"],"12164":["Los Rosildos",110,"T"],"12165":["Ares del Maestrat",110,"T"],"12166":["Los Ibarzos",110,"T"],"12170":["Sant Mateu",145,"T"],"12179":["Tírig",130,"T"],"12180":["Cabanes",110,"V"],"12181":["Benlloch",115,"V"],"12182":["Sierra Engarcerán",120,"T"],"12183":["Vilanova d'Alcolea",120,"V"],"12184":["Sarratella",125,"V"],"12185":["Coves de Vinromà, les",135,"T"],"12186":["la Salzadella",140,"T"],"12190":["Borriol",90,"V"],"12191":["La Pobla Tornesa",105,"V"],"12192":["Vilafamés",100,"V"],"12193":["La Baseta",105,"V"],"12194":["Vall d'Alba",110,"V"],"12200":["Onda",75,"V"],"12210":["Ribesalbes",80,"V"],"12220":["Artesa",70,"V"],"12221":["Tales",70,"V"],"12222":["Aín",65,"V"],"12223":["Sueras",70,"V"],"12224":["Villamalur",75,"V"],"12225":["Fuentes de Ayódar",80,"V"],"12230":["Espadilla",80,"V"],"12231":["Cirat",85,"T"],"12232":["Torrechiva",85,"T"],"12300":["Morella",120,"T"],"12310":["Forcall",110,"T"],"12311":["Palanques",115,"T"],"12312":["Olocau Del Rey",100,"T"],"12313":["La Pobla D'Alcolea",115,"T"],"12314":["Xiva De Morella",115,"T"],"12315":["Vallibona",130,"T"],"12316":["Hostal Nou",120,"T"],"12317":["Herbés",135,"T"],"12318":["Portell de Morella",100,"T"],"12319":["Castell de Cabres",130,"T"],"12320":["Sant Jordi",160,"T"],"12330":["Traiguera",155,"T"],"12340":["la Jana",120,"T"],"12350":["Canet lo Roig",150,"T"],"12360":["Xert",140,"T"],"12370":["Anroig",135,"T"],"12400":["Segorbe",55,"V"],"12410":["Altura",55,"V"],"12412":["Geldo",55,"V"],"12413":["Almedíjar",55,"V"],"12414":["Vall de Almonacid",65,"V"],"12415":["Gaibiel",70,"V"],"12420":["Barracas",65,"T"],"12428":["Fuente la Reina",65,"T"],"12429":["Pina De Montalgrao",65,"T"],"12430":["Bejís",70,"V"],"12431":["Torás",75,"V"],"12440":["Caudiel",70,"V"],"12447":["Montán",75,"T"],"12448":["Montanejos",75,"T"],"12449":["Pavías",75,"V"],"12450":["Jérica",65,"V"],"12460":["Viver",70,"V"],"12469":["Teresa",70,"V"],"12470":["Navajas",60,"V"],"12480":["Soneja",50,"V"],"12489":["Sot de Ferrer",50,"V"],"12490":["Azuébar",55,"V"],"12499":["Chóvar",55,"V"],"12500":["Vinaròs",175,"V"],"12510":["San Rafael Del Rio",165,"T"],"12511":["Rossell",150,"T"],"12512":["Bel",145,"T"],"12513":["Catí",125,"T"],"12520":["Nules",60,"V"],"12526":["La Vilavella",60,"V"],"12527":["Artana",60,"V"],"12528":["Eslida",60,"V"],"12529":["Mascarell",60,"V"],"12530":["Alquerias De Santa Barbara",70,"V"],"12539":["Alquerías del Niño Perdido",65,"V"],"12540":["Vila-real",75,"V"],"12549":["Betxí",70,"V"],"12550":["Almazora",80,"V"],"12560":["Benicasim",95,"V"],"12570":["Alcalà de Xivert",140,"V"],"12578":["Cervera del Maestre",155,"T"],"12579":["Alcossebre",135,"V"],"12580":["Benicarló",165,"V"],"12589":["Càlig",160,"T"],"12590":["Almenara",45,"V"],"12591":["La Llosa",45,"V"],"12592":["Chilches",50,"V"],"12593":["Moncofa",55,"V"],"12594":["Oropesa",110,"V"],"12595":["Torre De La Sal",115,"V"],"12596":["Torreblanca",125,"V"],"12597":["Santa Magdalena de Pulpis",150,"V"],"12598":["Peníscola",155,"V"],"12599":["Ballestar",145,"T"],"12600":["la Vall d'Uixó",55,"V"],"12609":["Alfondeguilla",55,"V"],"44001":["Teruel",1,"T"],"44002":["Teruel",2,"T"],"44003":["Teruel",0,"T"],"44070":["Teruel",0,"T"],"44071":["Teruel",0,"T"],"44080":["Teruel",0,"T"],"44100":["Albarracín",40,"T"],"44110":["Gea de Albarracín",30,"T"],"44111":["Torres de Albarracín",50,"T"],"44112":["Tramacastilla",55,"T"],"44113":["Noguera de Albarracín",55,"T"],"44114":["Villar del Cobo",65,"T"],"44115":["Guadalaviar",70,"T"],"44120":["Terriente",45,"T"],"44121":["Bezas",20,"T"],"44122":["Jabaloyas",35,"T"],"44123":["Toril Y Masegoso",50,"T"],"44124":["Moscardón",45,"T"],"44125":["Royuela",45,"T"],"44126":["Frías de Albarracín",55,"T"],"44130":["Villastar",11,"T"],"44131":["Villel",20,"T"],"44132":["Libros",30,"T"],"44133":["Riodeva",30,"T"],"44134":["Tormón",35,"T"],"44140":["Cantavieja",75,"T"],"44141":["Tronchon",90,"T"],"44142":["La Iglesuela del Cid",90,"T"],"44143":["Fortanete",70,"T"],"44144":["Villarroya de los Pinares",55,"T"],"44145":["Allepuz",45,"T"],"44146":["Monteagudo del Castillo",35,"T"],"44147":["Cedrillas",30,"T"],"44150":["Aliaga",65,"T"],"44155":["Ababuj",45,"T"],"44156":["Jorcas",50,"T"],"44157":["Cobatillas",60,"T"],"44158":["La Cañadilla",75,"T"],"44159":["Miravete de la Sierra",55,"T"],"44160":["Alfambra",30,"T"],"44161":["Orrios",40,"T"],"44162":["Cuevas Labradas",14,"T"],"44163":["Perales De Alfambra",45,"T"],"44164":["Visiedo",50,"T"],"44165":["Argente",50,"T"],"44166":["Rubielos de la Cérida",65,"T"],"44167":["Camañas",45,"T"],"44168":["Cañada Vellida",55,"T"],"44169":["Cuevas de Almudén",60,"T"],"44190":["Villaspesa",7,"T"],"44191":["Valacloche",20,"T"],"44192":["Aldehuela",9,"T"],"44193":["Valdecebro",11,"T"],"44194":["Celadas",20,"T"],"44195":["Teruel",8,"T"],"44200":["Calamocha",85,"T"],"44210":["Cutanda",85,"T"],"44211":["Valverde",95,"T"],"44212":["Anadón",95,"T"],"44213":["Huesa del Común",100,"T"],"44220":["Barrachina",80,"T"],"44221":["Godos",80,"T"],"44222":["Torrecilla del Rebollar",80,"T"],"44223":["Villanueva Del Rebollar",80,"T"],"44230":["Tornos",95,"T"],"44231":["Castejón de Tornos",100,"T"],"44232":["Bello",95,"T"],"44233":["Odón",95,"T"],"44300":["Monreal del Campo",70,"T"],"44310":["Ródenas",60,"T"],"44311":["Villar del Salz",65,"T"],"44313":["Ojos Negros",70,"T"],"44314":["Blancas",80,"T"],"44315":["Pozuel del Campo",75,"T"],"44320":["Báguena",105,"T"],"44330":["Burbáguena",100,"T"],"44340":["Fuentes Claras",80,"T"],"44350":["Caminreal",75,"T"],"44357":["Bañon",70,"T"],"44358":["Cosa",70,"T"],"44359":["Villalba De Los Morales",85,"T"],"44360":["Santa Eulalia",40,"T"],"44366":["Orihuela del Tremedal",65,"T"],"44367":["Bronchales",60,"T"],"44368":["Monterde de Albarracín",50,"T"],"44369":["Peracense",55,"T"],"44370":["Cella",25,"T"],"44380":["Villarquemado",30,"T"],"44381":["Torremocha de Jiloca",40,"T"],"44382":["Aguatón",50,"T"],"44390":["San Martín del Río",110,"T"],"44391":["Luco De Jiloca",95,"T"],"44392":["El Poyo",80,"T"],"44393":["Torrijo del Campo",75,"T"],"44394":["Bueña",55,"T"],"44395":["Alba",45,"T"],"44396":["Caude",13,"T"],"44397":["Concud",7,"T"],"44400":["Mora de Rubielos",40,"T"],"44409":["El Castellar",30,"T"],"44410":["Mosqueruela",75,"T"],"44411":["Puertomingalvo",70,"T"],"44412":["Linares de Mora",60,"T"],"44413":["Valdelinares",55,"T"],"44414":["Nogueruelas",55,"T"],"44415":["Fuentes de Rubielos",55,"T"],"44420":["Manzanera",50,"T"],"44421":["Arcos de las Salinas",50,"T"],"44422":["Abejuela",55,"T"],"44423":["Los Olmos De Manzanera",45,"T"],"44424":["La Escaleruela",45,"T"],"44430":["Valbona",35,"T"],"44431":["Virgen De La Vega",45,"T"],"44432":["Alcalá de la Selva",45,"T"],"44433":["Gúdar",45,"T"],"44440":["Formiche Alto",25,"T"],"44441":["Formiche Bajo",25,"T"],"44450":["La Puebla De Valverde",25,"T"],"44459":["Camarena de la Sierra",30,"T"],"44460":["Sarrión",45,"T"],"44470":["Rubielos De Mora (Estacion)",60,"T"],"44477":["Albentosa",50,"T"],"44478":["Los Pertegaces",60,"T"],"44479":["Olba",60,"T"],"44480":["San Agustín",65,"T"],"44490":["Ferreruela de Huerva",105,"T"],"44491":["Bádenas",110,"T"],"44492":["Fonfría",95,"T"],"44493":["Loscos",105,"T"],"44494":["Villahermosa del Campo",110,"T"],"44495":["Lechago",95,"T"],"44496":["Navarrete Del Rio",85,"T"],"44497":["Santa Cruz de Nogueras",115,"T"],"44500":["Andorra",115,"T"],"44509":["Alloza",110,"T"],"44510":["La Puebla De Hijar",145,"T"],"44520":["Samper de Calanda",145,"T"],"44530":["Híjar",140,"T"],"44540":["Albalate del Arzobispo",130,"T"],"44547":["Ariño",115,"T"],"44548":["Oliete",105,"T"],"44549":["Alacón",110,"T"],"44550":["Alcorisa",110,"T"],"44555":["Pitarque",70,"T"],"44556":["Berge",100,"T"],"44557":["Crivillén",100,"T"],"44558":["Estercuel",90,"T"],"44559":["Ejulve",80,"T"],"44560":["Castellote",110,"T"],"44561":["Seno",110,"T"],"44562":["Ladruñan",100,"T"],"44563":["Luco De Bordon",100,"T"],"44564":["Mas de las Matas",120,"T"],"44565":["Abenfigo",115,"T"],"44566":["Aguaviva",115,"T"],"44570":["Calanda",130,"T"],"44579":["Foz Calanda",125,"T"],"44580":["Valderrobres",160,"T"],"44586":["Peñarroya de Tastavins",140,"T"],"44587":["Fuentespalda",145,"T"],"44588":["Beceite",160,"T"],"44589":["La Portellada",145,"T"],"44590":["Azaila",150,"T"],"44591":["Almochuel",145,"T"],"44592":["Castelnou",150,"T"],"44593":["Urrea de Gaén",135,"T"],"44594":["Valdealgorfa",150,"T"],"44595":["Valjunquera",150,"T"],"44596":["La Fresneda",155,"T"],"44597":["Torre del Compte",160,"T"],"44600":["Alcañiz",145,"T"],"44610":["Calaceite",170,"T"],"44620":["Valdeltormo",160,"T"],"44621":["Mazaleón",165,"T"],"44622":["Arens De Lledo",180,"T"],"44623":["Cretas",165,"T"],"44624":["Lledó",175,"T"],"44630":["Castelserás",140,"T"],"44640":["Torrecilla De Alcañiz",140,"T"],"44641":["Torrevelilla",135,"T"],"44642":["Belmonte De San Jose",140,"T"],"44643":["La Cañada De Verich",130,"T"],"44650":["Fórnoles",145,"T"],"44651":["La Cerollera",135,"T"],"44652":["Monroyo",135,"T"],"44653":["Torre de Arcas",130,"T"],"44660":["Puigmoreno",145,"T"],"44661":["Valmuel",150,"T"],"44700":["Montalbán",80,"T"],"44706":["Castel de Cabra",80,"T"],"44707":["Cañizar del Olivar",85,"T"],"44708":["Palomar de Arroyos",75,"T"],"44709":["Torre De Las Arcas",85,"T"],"44710":["Rillo",55,"T"],"44711":["Fuentes Calientes",55,"T"],"44712":["Son Del Puerto",60,"T"],"44720":["Pancrudo",60,"T"],"44721":["Alpeñes",65,"T"],"44730":["Cuevas De Portalrubio",70,"T"],"44740":["Vivel Del Rio",80,"T"],"44741":["Fuenferrada",75,"T"],"44742":["Armillas",85,"T"],"44750":["Martín del Río",75,"T"],"44760":["Utrillas",75,"T"],"44769":["Las Parras De Martin",70,"T"],"44770":["Escucha",75,"T"],"44779":["Valdeconejos",70,"T"],"44780":["Muniesa",105,"T"],"44790":["Blesa",105,"T"],"44791":["Cortes de Aragón",95,"T"],"44792":["Alcaine",95,"T"],"44793":["Salcedillo",90,"T"],"46001":["Valencia",0,"V"],"46002":["Valencia",0,"V"],"46003":["Valencia",0,"V"],"46004":["Valencia",0,"V"],"46005":["Valencia",0,"V"],"46006":["Valencia",0,"V"],"46007":["Valencia",0,"V"],"46008":["Valencia",0,"V"],"46009":["Valencia",0,"V"],"46010":["Valencia",0,"V"],"46011":["Valencia",0,"V"],"46012":["Valencia",0,"V"],"46013":["Valencia",0,"V"],"46014":["Valencia",0,"V"],"46015":["Valencia",0,"V"],"46016":["Valencia",0,"V"],"46017":["Valencia",0,"V"],"46018":["Valencia",0,"V"],"46019":["Valencia",0,"V"],"46020":["Valencia",0,"V"],"46021":["Valencia",0,"V"],"46022":["Valencia",0,"V"],"46023":["Valencia",0,"V"],"46024":["Valencia",0,"V"],"46025":["Valencia",0,"V"],"46026":["Valencia",0,"V"],"46035":["Valencia",6,"V"],"46070":["Valencia",0,"V"],"46071":["Valencia",0,"V"],"46080":["Valencia",0,"V"],"46100":["Burjassot",7,"V"],"46110":["Godella",9,"V"],"46111":["Rocafort",11,"V"],"46112":["Masarrochos",10,"V"],"46113":["Moncada",11,"V"],"46114":["Vinalesa",10,"V"],"46115":["Alfara del Patriarca",12,"V"],"46116":["San Isidro De Benageber",15,"V"],"46117":["Bétera",20,"V"],"46118":["Serra",30,"V"],"46119":["Náquera",25,"V"],"46120":["Alboraya",5,"V"],"46127":["Campamento Militar De Betera",5,"V"],"46130":["Massamagrell",15,"V"],"46131":["Casas De Barcena",7,"V"],"46132":["Almàssera",7,"V"],"46133":["Meliana",9,"V"],"46134":["Foios",10,"V"],"46135":["Emperador",11,"V"],"46136":["Museros",14,"V"],"46137":["Puebla De Farnals (Playa)",11,"V"],"46138":["Rafelbuñol",11,"V"],"46139":["la Pobla de Farnals",11,"V"],"46140":["Ademuz",45,"T"],"46141":["Castielfabib",35,"T"],"46142":["Los Santos",40,"T"],"46143":["Torrebaja",40,"T"],"46144":["Torrealta",35,"T"],"46145":["Vallanca",50,"T"],"46146":["Casas Bajas",50,"T"],"46147":["Casas Altas",45,"T"],"46148":["Algimia de Alfara",40,"V"],"46149":["Gilet",30,"V"],"46150":["Campamento De Marines",55,"V"],"46160":["Llíria",45,"V"],"46162":["Higueruelas",70,"V"],"46163":["Marines",40,"V"],"46164":["Pedralba",45,"V"],"46165":["Bugarra",50,"V"],"46166":["Gestalgar",55,"V"],"46167":["Chulilla",65,"V"],"46168":["Sot de Chera",65,"V"],"46169":["Gátova",40,"V"],"46170":["Villar del Arzobispo",60,"V"],"46171":["Casinos",50,"V"],"46172":["Alcublas",60,"V"],"46173":["Benageber",90,"V"],"46174":["Domeño",45,"V"],"46175":["Calles",75,"V"],"46176":["Chelva",80,"V"],"46177":["Tuéjar",85,"T"],"46178":["La Yesa",65,"T"],"46179":["Aras de los Olmos",60,"T"],"46180":["Benaguasil",30,"V"],"46181":["Benisanó",30,"V"],"46182":["La Cañada",15,"V"],"46183":["Eliana, l'",20,"V"],"46184":["San Antonio de Benagéber",25,"V"],"46185":["La Pobla De Vallbona",25,"V"],"46190":["Riba-roja de Túria",15,"V"],"46191":["Vilamarxant",30,"V"],"46192":["Monserrat",30,"V"],"46193":["Montroy",35,"V"],"46194":["Real",30,"V"],"46195":["Llombai",35,"V"],"46196":["Catadau",35,"V"],"46197":["Alfarp",35,"V"],"46198":["Dos Aguas",55,"V"],"46199":["Cortes De Pallas",70,"V"],"46200":["Paiporta",8,"V"],"46210":["Picanya",8,"V"],"46220":["Picassent",20,"V"],"46225":["Centro Penitenciario Picassent",20,"V"],"46229":["Fuente Del Omet",20,"V"],"46230":["Alginet",30,"V"],"46240":["Carlet",40,"V"],"46249":["Villarrubia De Carlet",40,"V"],"46250":["Alcudia, L'",45,"V"],"46260":["Alberic",55,"V"],"46266":["Antella",60,"V"],"46267":["Gavarda",60,"V"],"46268":["La Garrofera De Alzira",55,"V"],"46269":["Tous",55,"V"],"46270":["Villanueva de Castellón",60,"V"],"46290":["Alcàsser",15,"V"],"46291":["Benimodo",40,"V"],"46292":["Massalavés",50,"V"],"46293":["Alcàntera de Xúquer",60,"V"],"46294":["Càrcer",60,"V"],"46295":["Sumacàrcer",65,"V"],"46300":["Utiel",95,"V"],"46310":["Venta del Moro",110,"V"],"46311":["Jaraguas",110,"V"],"46312":["Casas De Medina",105,"V"],"46313":["Las Casas",100,"V"],"46314":["Fuenterrobles",110,"V"],"46315":["Caudete de las Fuentes",100,"V"],"46317":["Villargordo del Cabriel",120,"V"],"46320":["Sinarcas",90,"T"],"46321":["Torre, Aldea De La",90,"T"],"46330":["Camporrobles",105,"T"],"46339":["La Loberuela",100,"T"],"46340":["Requena",80,"V"],"46350":["Chera",70,"V"],"46351":["Las Nogueras",80,"V"],"46352":["Casas De Eufemia",90,"V"],"46353":["Los Ruices",100,"V"],"46354":["Los Cojos",105,"V"],"46355":["Casas De Juan Vich",80,"V"],"46356":["Casas Del Rio",90,"V"],"46357":["El Ponton",80,"V"],"46360":["Buñol",45,"V"],"46367":["Yátova",50,"V"],"46368":["Macastre",50,"V"],"46369":["Alborache",45,"V"],"46370":["Chiva",40,"V"],"46380":["Cheste",35,"V"],"46388":["Godelleta",35,"V"],"46389":["Turís",40,"V"],"46390":["Chicanos",90,"V"],"46391":["El Rebollar",70,"V"],"46392":["Siete Aguas",60,"V"],"46393":["Loriguilla",20,"V"],"46394":["Ventas De Poyo",20,"V"],"46400":["Cullera",45,"V"],"46408":["Mareny De San Lorenzo",45,"V"],"46409":["El Marenyet",50,"V"],"46410":["Sueca",40,"V"],"46417":["Riola",40,"V"],"46418":["Fortaleny",40,"V"],"46419":["Mareny De Les Barraquetes",40,"V"],"46420":["El Perello",30,"V"],"46430":["Sollana",30,"V"],"46439":["Romani",25,"V"],"46440":["Almussafes",25,"V"],"46450":["Benifaio",25,"V"],"46460":["Silla",15,"V"],"46469":["Beniparrell",13,"V"],"46470":["Catarroja",10,"V"],"46500":["Sagunt",35,"V"],"46501":["Petrés",30,"V"],"46510":["Quartell",40,"V"],"46511":["Benifairó de les Valls",40,"V"],"46512":["Faura",40,"V"],"46513":["Estacion De Los Valles",40,"V"],"46514":["Benavites",40,"V"],"46515":["Quart de les Valls",40,"V"],"46520":["Puerto De Sagunto",35,"V"],"46529":["Canet d'En Berenguer",35,"V"],"46530":["Puçol",25,"V"],"46540":["El Puig",20,"V"],"46550":["Albuixech",12,"V"],"46560":["Massalfassar",14,"V"],"46590":["Estivella",35,"V"],"46591":["Albalat Dels Taronchers",35,"V"],"46592":["Segart",30,"V"],"46593":["Algar de Palancia",45,"V"],"46594":["Alfara de la Baronia",40,"V"],"46595":["Torres-Torres",40,"V"],"46600":["Alzira",45,"V"],"46610":["Guadassuar",45,"V"],"46611":["Benimuslem",50,"V"],"46612":["Corbera",45,"V"],"46613":["Llaurí",45,"V"],"46614":["Favara",50,"V"],"46620":["Ayora",95,"V"],"46621":["Zarra",105,"V"],"46622":["Teresa de Cofrentes",90,"V"],"46623":["Jarafuel",90,"V"],"46624":["Jalance",90,"V"],"46625":["Cofrentes",85,"V"],"46630":["La Font De La Figuera",110,"V"],"46635":["Fontanars dels Alforins",110,"V"],"46640":["Mogente",95,"V"],"46650":["Canals",75,"V"],"46659":["Ayacor",75,"V"],"46660":["Manuel",60,"V"],"46666":["Rafelguaraf",60,"V"],"46667":["Barxeta",65,"V"],"46668":["Llocnou d'En Fenollet",65,"V"],"46669":["Senyera",60,"V"],"46670":["La Pobla Llarga",55,"V"],"46680":["Algemesí",40,"V"],"46687":["Albalat de la Ribera",40,"V"],"46688":["Polinyà de Xúquer",40,"V"],"46689":["Benicull de Xúquer",40,"V"],"46690":["Alcúdia de Crespins, l'",75,"V"],"46691":["Vallada",90,"V"],"46692":["Montesa",80,"V"],"46700":["Gandia",75,"V"],"46701":["Gandia",75,"V"],"46702":["Gandia",75,"V"],"46703":["Gandia",75,"V"],"46710":["Daimús",75,"V"],"46711":["Miramar",80,"V"],"46712":["Piles",85,"V"],"46713":["Bellreguard",80,"V"],"46714":["Palmera",80,"V"],"46715":["Alqueria de la Comtessa, l'",80,"V"],"46716":["Rafelcofer",80,"V"],"46717":["La Font D'En Carros",80,"V"],"46720":["Villalonga",85,"V"],"46721":["Potríes",85,"V"],"46722":["Beniflá",80,"V"],"46723":["Almoines",80,"V"],"46724":["Palma de Gandía",80,"V"],"46725":["Alfauir",80,"V"],"46726":["Castellonet de la Conquesta",80,"V"],"46727":["Real de Gandía",80,"V"],"46728":["Gandia",75,"V"],"46729":["Ador",100,"V"],"46730":["Gandia",75,"V"],"46740":["Carcaixent",50,"V"],"46749":["Cogullada",55,"V"],"46750":["Simat de la Valldigna",65,"V"],"46758":["Barx",65,"V"],"46759":["Corrales De Valldigna",65,"V"],"46760":["Tavernes de la Valldigna",60,"V"],"46770":["Xeraco",65,"V"],"46780":["Oliva",85,"V"],"46790":["Xeresa",70,"V"],"46791":["Benifairó de la Valldigna",60,"V"],"46792":["Barraca D'Aigues Vives",65,"V"],"46800":["Xàtiva",70,"V"],"46810":["Enguera",80,"V"],"46811":["Navalon De Abajo",95,"V"],"46812":["Aielo de Malferit",90,"V"],"46813":["Cerda",75,"V"],"46814":["Llanera De Ranes",75,"V"],"46815":["La Llosa De Ranes",80,"V"],"46816":["Rotglà i Corberà",70,"V"],"46817":["Estubeny",70,"V"],"46818":["Vallés",70,"V"],"46819":["Novelé",80,"V"],"46820":["Anna",70,"V"],"46821":["Chella",70,"V"],"46822":["Bolbaite",70,"V"],"46823":["Navarrés",65,"V"],"46824":["Quesa",65,"V"],"46825":["Bicorp",65,"V"],"46830":["Benigànim",75,"V"],"46837":["Quatretonda",75,"V"],"46838":["Benicolet",75,"V"],"46839":["Benisuera",80,"V"],"46840":["La Pobla Del Duc",85,"V"],"46841":["Castelló de Rugat",85,"V"],"46842":["Aielo de Rugat",85,"V"],"46843":["Salem",90,"V"],"46844":["Beniatjar",90,"V"],"46850":["Olleria, l'",80,"V"],"46860":["Albaida",90,"V"],"46868":["Bèlgida",90,"V"],"46869":["Atzeneta d'Albaida",95,"V"],"46870":["Ontinyent",95,"V"],"46880":["Bocairent",105,"V"],"46890":["Agullent",95,"V"],"46891":["Bufali",90,"V"],"46892":["Montaverner",85,"V"],"46893":["Alfarrasí",85,"V"],"46894":["Genovés",70,"V"],"46900":["Torrent",11,"V"],"46901":["El Vedat De Torrente",14,"V"],"46909":["Juez, Del (Masia)",15,"V"],"46910":["Alfafar",7,"V"],"46920":["Mislata",4,"V"],"46930":["Quart de Poblet",7,"V"],"46940":["Manises",14,"V"],"46950":["Xirivella",6,"V"],"46960":["Aldaia",10,"V"],"46970":["Alaquàs",10,"V"],"46980":["Paterna",8,"V"],"46988":["Poligono Fuente Del Jarro",8,"V"],"46989":["Terramelar",8,"V"]};

const eur = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' });
const $ = id => document.getElementById(id);
const r2 = n => Math.round(n * 100) / 100;
const PROV = { '46': ['cv', 'Valencia'], '12': ['cv', 'Castellón'], '03': ['cv', 'Alicante'], '44': ['aragon', 'Teruel'] };
const BASE = { V: 'Valencia', T: 'Teruel' };

const zonaPorId = {};
ZONAS.forEach(g => g.items.forEach(([id, nombre, base, km]) => { zonaPorId[id] = { nombre, base, km, region: g.region, dentro: true }; }));

const TXT = {
  uso: { venta: 'venta o alquiler', irpf: 'deducción en el IRPF', ayudas: 'ayudas a la rehabilitación' },
  tipo: { piso: 'Piso', unifamiliar: 'Casa unifamiliar', local: 'Local u oficina' },
  sup: { pequeno: 'de menos de 70 m²', medio: 'de 70 a 120 m²', amplio: 'de 120 a 250 m²', grande: 'de más de 250 m²' }
};

function banda(km) { return CONFIG.desplazamiento.find(b => km <= b.hasta) || null; }

function zonaActual() {
  const v = $('cp').value.trim();
  const hint = $('cp-hint');
  const sel = $('zona');
  hint.className = 'hint';
  if (/^\d{5}$/.test(v)) {
    const prov = PROV[v.slice(0, 2)];
    const d = CP[v];
    if (prov && d) {
      const [nombre, km, b] = d;
      const dentro = !!banda(km) && !(v.startsWith('03') && km > CONFIG.alicanteMaxKm);
      sel.disabled = true;
      hint.className = dentro ? 'hint ok' : 'hint warn';
      hint.textContent = `${nombre} (${prov[1]}) · unos ${km} km desde ${BASE[b]}` + (dentro ? '' : ' · fuera de nuestra zona habitual');
      return { nombre: `${nombre} (${v})`, base: BASE[b], km, region: prov[0], dentro };
    }
    if (!prov) {
      sel.disabled = true;
      hint.className = 'hint warn';
      hint.textContent = 'Ese código postal está fuera de nuestra zona habitual.';
      return { nombre: `el código postal ${v}`, base: '', km: 999, region: 'cv', dentro: false };
    }
    hint.className = 'hint warn';
    hint.textContent = 'No encontramos ese código postal. Elige la comarca abajo.';
  } else if (v) {
    hint.textContent = 'Faltan dígitos: el código postal tiene cinco.';
  } else {
    hint.textContent = 'Escribe los cinco dígitos y calculamos el desplazamiento.';
  }
  sel.disabled = false;
  return zonaPorId[sel.value];
}

function calcular(s, z) {
  let motivo = null;
  if (!z.dentro) motivo = 'Está fuera de nuestra zona habitual. Escríbenos y te decimos el desplazamiento.';
  else if (s.tipo === 'local') motivo = 'Los locales y oficinas se presupuestan según la superficie y las instalaciones.';
  else if (s.sup === 'grande') motivo = 'Para más de 250 m² preparamos un presupuesto a medida.';
  if (motivo) return { motivo };
  const certs = s.uso === 'venta' ? 1 : 2;
  const lineas = [];
  if (s.uso === 'ayudas') {
    const ciudad = z.km <= CONFIG.ciudadKm;
    lineas.push(['Expediente completo de ayudas', ciudad ? 'Dos certificados y memorias' : 'Dos certificados, memorias y desplazamiento', ciudad ? CONFIG.ayudas.ciudad : CONFIG.ayudas.fuera]);
  } else {
    const b = banda(z.km);
    lineas.push(['Honorarios', s.uso === 'irpf' ? 'Certificado antes de la obra' : 'Visita, cálculo y certificado', CONFIG.honorarios[s.tipo][s.sup]]);
    if (s.uso === 'irpf') lineas.push(['Segundo certificado', 'Después de la obra', CONFIG.recargoIRPF]);
    lineas.push(['Desplazamiento', z.km > CONFIG.ciudadKm ? `Unos ${z.km} km desde ${z.base}` : 'Sin suplemento', b.importe]);
  }
  const base = lineas.reduce((a, l) => a + l[2], 0);
  const iva = r2(base * CONFIG.iva);
  const tasa = r2(CONFIG.tasa[z.region] * (1 + (certs - 1) * CONFIG.tasaSegunda));
  return { lineas, base, iva, tasa, certs, total: r2(base + iva + tasa) };
}

function estado() {
  const f = $('cfg');
  return { uso: f.uso.value, tipo: f.tipo.value, sup: f.sup.value };
}

function row(label, sub, value) {
  return `<div class="row"><dt>${label}${sub ? `<small>${sub}</small>` : ''}</dt><dd>${value}</dd></div>`;
}

function pintar() {
  const s = estado();
  const z = zonaActual();
  const sz = zonaPorId[$('zona').value];
  const sb = banda(sz.km);
  $('zona-hint').textContent = $('zona').disabled ? 'Usamos el código postal.' :
    (sz.km === 0 ? `Sin desplazamiento desde ${sz.base}.` : `Unos ${sz.km} km desde ${sz.base}` + (sb && sb.importe ? ` · desplazamiento ${eur.format(sb.importe)} + IVA` : ' · sin suplemento'));

  const resumen = `${TXT.tipo[s.tipo]} ${TXT.sup[s.sup]} en ${z.nombre}, para ${TXT.uso[s.uso]}.`;
  $('summary').textContent = resumen;

  const reg = z.region === 'cv' ? 'el IVACE' : 'el Gobierno de Aragón';
  const incluye = {
    venta: ['Visita al inmueble y toma de datos', 'Cálculo y certificado firmado por arquitecto', `Registro en ${reg} y etiqueta energética`, 'Desplazamiento'],
    irpf: ['Visita y certificado antes de la obra', 'Certificado después de la obra, para justificar la mejora', `Registro de los dos certificados en ${reg}`, 'Desplazamiento'],
    ayudas: ['Certificados antes y después de la obra', 'Todas las memorias y la documentación técnica que pide la convocatoria (Programa 4 Next Generation, Renhata…)', `Registro de los dos certificados en ${reg}`, 'Desplazamiento']
  }[s.uso];
  $('incluye').innerHTML = incluye.map(t => `<li>${t}</li>`).join('');

  const docs = ['Referencia catastral o un recibo del IBI', 'DNI del titular'];
  if (s.uso !== 'venta') docs.push('Presupuesto de la obra prevista (ventanas, aislamiento, caldera…)');
  if (z.region === 'cv') docs.push('Firma de la autorización para registrar (te la enviamos nosotros)');
  $('docs').innerHTML = docs.map(d => `<li>${d}</li>`).join('');

  const r = calcular(s, z);
  let waText;
  if (r.motivo) {
    $('priced').hidden = true;
    $('quote').hidden = false;
    $('quote-why').textContent = r.motivo;
    $('pay').hidden = true;
    $('paynote').hidden = true;
    waText = `Hola, quiero presupuesto de certificado energético: ${resumen}`;
  } else {
    $('priced').hidden = false;
    $('quote').hidden = true;
    $('pay').hidden = false;
    const tasaSub = z.region === 'cv' ? (r.certs > 1 ? 'Dos certificados, el segundo a mitad · sin IVA' : 'Generalitat Valenciana, sin IVA') : 'Aragón no cobra tasa';
    $('rows').innerHTML =
      r.lineas.map(l => row(l[0], l[1], eur.format(l[2]))).join('') +
      row(`IVA (${Math.round(CONFIG.iva * 100)} %)`, `Sobre ${eur.format(r.base)}`, eur.format(r.iva)) +
      row(r.certs > 1 ? 'Tasas de registro' : 'Tasa de registro', tasaSub, eur.format(r.tasa));
    $('total').textContent = eur.format(r.total);
    waText = `Hola, quiero un certificado energético: ${resumen} Precio orientativo: ${eur.format(r.total)}.`;
  }
  $('wa').href = 'https://wa.me/34978617910?text=' + encodeURIComponent(waText);
}

function montar() {
  const sel = $('zona');
  sel.innerHTML = ZONAS.map(g =>
    `<optgroup label="${g.grupo}">` + g.items.map(([id, nombre]) => `<option value="${id}">${nombre}</option>`).join('') + '</optgroup>'
  ).join('');
  sel.value = 'valencia';

  let prev = 0;
  $('t-bandas').querySelector('tbody').innerHTML = CONFIG.desplazamiento.map(b => {
    const t = `<tr><td>${prev === 0 ? 'Hasta' : `De ${prev + 1} a`} ${b.hasta} km</td><td class="num">${eur.format(b.importe)}</td></tr>`;
    prev = b.hasta; return t;
  }).join('') + `<tr><td>Más de ${prev} km</td><td class="num">Presupuesto</td></tr>`;

  $('t-zonas').querySelector('tbody').innerHTML = ZONAS.map(g => g.items.map(([id, nombre, base, km]) => {
    const b = banda(km);
    return `<tr><td>${nombre}</td><td>${base}</td><td class="num">${km}</td><td class="num">${b ? eur.format(b.importe) : 'Presupuesto'}</td></tr>`;
  }).join('')).join('');

  $('cfg').addEventListener('change', pintar);
  $('cp').addEventListener('input', e => { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 5); pintar(); });
  $('cfg').addEventListener('submit', e => e.preventDefault());
  $('pay').addEventListener('click', () => { $('paynote').hidden = !$('paynote').hidden; });
  pintar();
}
montar();
