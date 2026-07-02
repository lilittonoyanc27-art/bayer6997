export interface Sentence {
  id: number;
  arm: string;
  esp: string;
  category: 'daily' | 'leisure' | 'travel' | 'hotel_food' | 'general';
  categoryLabel: string;
  notes?: string;
}

export interface VocabularyWord {
  id: number;
  arm: string;
  esp: string;
  category: string;
}

export const SENTENCES: Sentence[] = [
  {
    id: 1,
    arm: "Ես ամեն առավոտ արթնանում եմ ժամը յոթին և նախաճաշում եմ ընտանիքիս հետ։",
    esp: "Me despierto todos los días a las siete y desayuno con mi familia.",
    category: "daily",
    categoryLabel: "Առօրյա / Daily",
    notes: "Me despierto = ես արթնանում եմ (despertarse), desayuno = ես նախաճաշում եմ (desayunar), con mi familia = ընտանիքիս հետ:"
  },
  {
    id: 2,
    arm: "Շաբաթ օրը ես սիրում եմ զբոսնել քաղաքում և սուրճ խմել ընկերներիս հետ։",
    esp: "El sábado me gusta pasear por la ciudad y tomar un café con mis amigos.",
    category: "leisure",
    categoryLabel: "Հանգիստ / Leisure",
    notes: "El sábado = շաբաթ օրը, me gusta pasear = ես սիրում եմ զբոսնել, tomar un café = սուրճ խմել:"
  },
  {
    id: 3,
    arm: "Ամռանը մենք ուզում ենք գնալ Իսպանիա և տեսնել գեղեցիկ լողափերը։",
    esp: "En verano queremos ir a España y ver las playas bonitas.",
    category: "travel",
    categoryLabel: "Ճանապարհորդություն / Travel",
    notes: "En verano = ամռանը, queremos ir = մենք ուզում ենք գնալ, las playas bonitas = գեղեցիկ լողափերը:"
  },
  {
    id: 4,
    arm: "Ճանապարհորդության ժամանակ ինձ պետք են անձնագիր, ճամպրուկ և հարմար հագուստ։",
    esp: "Durante el viaje necesito mi pasaporte, una maleta y ropa cómoda.",
    category: "travel",
    categoryLabel: "Ճանապարհորդություն / Travel",
    notes: "Durante el viaje = ճանապարհորդության ժամանակ, necesito = ինձ պետք է (necesitar), ropa cómoda = հարմար հագուստ:"
  },
  {
    id: 5,
    arm: "Հյուրանոցում ես ուզում եմ սենյակ երկու հոգու համար և նախաճաշ ներառված։",
    esp: "En el hotel quiero una habitación para dos personas con desayuno incluido.",
    category: "hotel_food",
    categoryLabel: "Սնունդ և Հյուրանոց / Food & Hotel",
    notes: "Habitación = սենյակ, para dos personas = երկու հոգու համար, desayuno incluido = նախաճաշը ներառված:"
  },
  {
    id: 6,
    arm: "Ռեստորանում ես ուզում եմ ուտեստ առանց մսի և մի շիշ ջուր։",
    esp: "En el restaurante quiero un plato sin carne y una botella de agua.",
    category: "hotel_food",
    categoryLabel: "Սնունդ և Հյուրանոց / Food & Hotel",
    notes: "Un plato = ուտեստ, sin carne = առանց մսի, una botella de agua = մի շիշ ջուր:"
  },
  {
    id: 7,
    arm: "Եթե ես չեմ հասկանում, խնդրում եմ, որ մարդը ավելի դանդաղ խոսի։",
    esp: "Si no entiendo, pido que la persona hable más despacio.",
    category: "general",
    categoryLabel: "Ընդհանուր / General",
    notes: "Si no entiendo = եթե չեմ հասկանում, más despacio = ավելի դանդաղ, hable = խոսի:"
  },
  {
    id: 8,
    arm: "Իմ ընկերուհին սիրում է սովորել լեզուներ, որովհետև ուզում է շատ ճանապարհորդել։",
    esp: "A mi amiga le gusta estudiar idiomas porque quiere viajar mucho.",
    category: "leisure",
    categoryLabel: "Հանգիստ / Leisure",
    notes: "A mi amiga le gusta = իմ ընկերուհուն դուր է գալիս, estudiar idiomas = լեզուներ սովորել:"
  },
  {
    id: 9,
    arm: "Լողափում պետք է խմել շատ ջուր և չմնալ երկար արևի տակ։",
    esp: "En la playa hay que beber mucha agua y no quedarse mucho tiempo al sol.",
    category: "travel",
    categoryLabel: "Ճանապարհորդություն / Travel",
    notes: "Hay que beber = պետք է խմել, quedarse = մնալ, al sol = արևի տակ:"
  },
  {
    id: 10,
    arm: "Եթե կարմիր դրոշ կա, չի կարելի լողալ, որովհետև դա վտանգավոր է։",
    esp: "Si hay bandera roja, no se puede nadar porque es peligroso.",
    category: "travel",
    categoryLabel: "Ճանապարհորդություն / Travel",
    notes: "Bandera roja = կարմիր դրոշ, no se puede nadar = չի կարելի լողալ, peligroso = վտանգավոր:"
  },
  {
    id: 11,
    arm: "Ես ուզում եմ գնել փոքր նվեր իմ ընտանիքի համար։",
    esp: "Quiero comprar un pequeño regalo para mi familia.",
    category: "daily",
    categoryLabel: "Առօրյա / Daily",
    notes: "Quiero comprar = ուզում եմ գնել, un pequeño regalo = փոքր նվեր:"
  },
  {
    id: 12,
    arm: "Մետրոյում ես հարցնում եմ՝ այս գնացքը գնում է դեպի կենտրոն, թե ոչ։",
    esp: "En el metro pregunto si este tren va al centro o no.",
    category: "travel",
    categoryLabel: "Ճանապարհորդություն / Travel",
    notes: "Este tren = այս գնացքը, al centro = դեպի կենտրոն, pregunto = հարցնում եմ:"
  },
  {
    id: 13,
    arm: "Իմ սենյակում կա մահճակալ, սեղան, աթոռ և մեծ պատուհան։",
    esp: "En mi habitación hay una cama, una mesa, una silla y una ventana grande.",
    category: "leisure",
    categoryLabel: "Հանգիստ / Leisure",
    notes: "Hay = կա, una cama = մահճակալ, una mesa = սեղան, una silla = աթոռ, una ventana grande = մեծ պատուհան:"
  },
  {
    id: 14,
    arm: "Երեկոյան ես սովորաբար լսում եմ երաժշտություն և կարդում եմ գիրք։",
    esp: "Por la noche normalmente escucho música y leo un libro.",
    category: "daily",
    categoryLabel: "Առօրյա / Daily",
    notes: "Por la noche = երեկոյան/գիշերը, normalmente = սովորաբար, escucho música = երաժշտություն եմ լսում, leo un libro = գիրք եմ կարդում:"
  },
  {
    id: 15,
    arm: "Իմ եղբայրը շատ է սիրում ֆուտբոլ խաղալ իր ընկերների հետ։",
    esp: "A mi hermano le gusta mucho jugar al fútbol con sus amigos.",
    category: "leisure",
    categoryLabel: "Հանգիստ / Leisure",
    notes: "A mi hermano le gusta mucho = իմ եղբորը շատ է դուր գալիս, jugar al fútbol = ֆուտբոլ խաղալ, con sus amigos = իր ընկերների հետ:"
  },
  {
    id: 16,
    arm: "Ես հոգնած եմ, բայց պետք է պատրաստվեմ վաղվա դասին։",
    esp: "Estoy cansada, pero tengo que prepararme para la clase de mañana.",
    category: "daily",
    categoryLabel: "Առօրյա / Daily",
    notes: "Estoy cansada = ես հոգնած եմ (իգական), tengo que prepararme = պետք է պատրաստվեմ, para la clase de mañana = վաղվա դասին:"
  },
  {
    id: 17,
    arm: "Իսպանիայում ես ուզում եմ փորձել տեղական ուտեստներ և այցելել թանգարաններ։",
    esp: "En España quiero probar platos locales y visitar museos.",
    category: "travel",
    categoryLabel: "Ճանապարհորդություն / Travel",
    notes: "Quiero probar = ուզում եմ փորձել, platos locales = տեղական ուտեստներ, visitar museos = այցելել թանգարաններ:"
  },
  {
    id: 18,
    arm: "Եթե ես կորցնում եմ ճանապարհը, հարցնում եմ՝ ինչպես կարող եմ հասնել կենտրոն։",
    esp: "Si me pierdo, pregunto cómo puedo llegar al centro.",
    category: "travel",
    categoryLabel: "Ճանապարհորդություն / Travel",
    notes: "Si me pierdo = եթե կորչում եմ (perderse), pregunto = հարցնում եմ, cómo puedo llegar = ինչպես կարող եմ հասնել:"
  },
  {
    id: 19,
    arm: "Ամեն կիրակի ես մնում եմ տանը, հանգստանում եմ և պատրաստում եմ իմ իրերը երկուշաբթիի համար։",
    esp: "Cada domingo me quedo en casa, descanso y preparo mis cosas para el lunes.",
    category: "daily",
    categoryLabel: "Առօրյա / Daily",
    notes: "Cada domingo = ամեն կիրակի, me quedo en casa = մնում եմ տանը, descanso = հանգստանում եմ (descansar), preparo mis cosas = պատրաստում եմ իրերս:"
  },
  {
    id: 20,
    arm: "Ես մի քիչ իսպաներեն եմ խոսում, բայց ուզում եմ ավելի լավ խոսել։",
    esp: "Hablo un poco de español, pero quiero hablar mejor.",
    category: "general",
    categoryLabel: "Ընդհանուր / General",
    notes: "Hablo un poco = խոսում եմ մի քիչ (hablar), de español = իսպաներեն, quiero hablar mejor = ուզում եմ խոսել ավելի լավ:"
  }
];

export const VOCABULARY: VocabularyWord[] = [
  { id: 1, arm: "Արթնանալ", esp: "Despertarse", category: "Առօրյա / Daily" },
  { id: 2, arm: "Ընտանիք", esp: "Familia", category: "Առօրյա / Daily" },
  { id: 3, arm: "Նախաճաշ", esp: "Desayuno", category: "Սնունդ / Food" },
  { id: 4, arm: "Շաբաթ (օր)", esp: "Sábado", category: "Ժամանակ / Time" },
  { id: 5, arm: "Զբոսնել", esp: "Pasear", category: "Հանգիստ / Leisure" },
  { id: 6, arm: "Քաղաք", esp: "Ciudad", category: "Ճանապարհորդություն / Travel" },
  { id: 7, arm: "Սուրճ", esp: "Café", category: "Սնունդ / Food" },
  { id: 8, arm: "Ընկերներ", esp: "Amigos", category: "Հանգիստ / Leisure" },
  { id: 9, arm: "Ամառ", esp: "Verano", category: "Ժամանակ / Time" },
  { id: 10, arm: "Լողափ", esp: "Playa", category: "Ճանապարհորդություն / Travel" },
  { id: 11, arm: "Գեղեցիկ", esp: "Bonito", category: "Ածականներ / Adjectives" },
  { id: 12, arm: "Ճանապարհորդություն", esp: "Viaje", category: "Ճանապարհորդություն / Travel" },
  { id: 13, arm: "Անձնագիր", esp: "Pasaporte", category: "Ճանապարհորդություն / Travel" },
  { id: 14, arm: "Ճամպրուկ", esp: "Maleta", category: "Ճանապարհորդություն / Travel" },
  { id: 15, arm: "Հարմարավետ / Հարմար", esp: "Cómodo", category: "Ածականներ / Adjectives" },
  { id: 16, arm: "Հյուրանոց", esp: "Hotel", category: "Հյուրանոց / Hotel" },
  { id: 17, arm: "Սենյակ", esp: "Habitación", category: "Հյուրանոց / Hotel" },
  { id: 18, arm: "Ռեստորան", esp: "Restaurante", category: "Սնունդ / Food" },
  { id: 19, arm: "Ուտեստ / Ափսե", esp: "Plato", category: "Սնունդ / Food" },
  { id: 20, arm: "Միս", esp: "Carne", category: "Սնունդ / Food" },
  { id: 21, arm: "Շիշ", esp: "Botella", category: "Սնունդ / Food" },
  { id: 22, arm: "Ջուր", esp: "Agua", category: "Սնունդ / Food" },
  { id: 23, arm: "Հասկանալ", esp: "Entender", category: "Բայեր / Verbs" },
  { id: 24, arm: "Խնդրել / Պատվիրել", esp: "Pedir", category: "Բայեր / Verbs" },
  { id: 25, arm: "Մարդ / Անձ", esp: "Persona", category: "Ընդհանուր / General" },
  { id: 26, arm: "Դանդաղ", esp: "Despacio", category: "Ընդհանուր / General" },
  { id: 27, arm: "Խոսել", esp: "Hablar", category: "Բայեր / Verbs" },
  { id: 28, arm: "Ընկերուհի", esp: "Amiga", category: "Հանգիստ / Leisure" },
  { id: 29, arm: "Սովորել", esp: "Estudiar", category: "Բայեր / Verbs" },
  { id: 30, arm: "Լեզու", esp: "Idioma", category: "Ընդհանուր / General" },
  { id: 31, arm: "Խմել", esp: "Beber", category: "Բայեր / Verbs" },
  { id: 32, arm: "Արև", esp: "Sol", category: "Բնություն / Nature" },
  { id: 33, arm: "Դրոշ", esp: "Bandera", category: "Ընդհանուր / General" },
  { id: 34, arm: "Կարմիր", esp: "Rojo", category: "Ածականներ / Adjectives" },
  { id: 35, arm: "Լողալ", esp: "Nadar", category: "Հանգիստ / Leisure" },
  { id: 36, arm: "Վտանգավոր", esp: "Peligroso", category: "Ածականներ / Adjectives" },
  { id: 37, arm: "Գնել", esp: "Comprar", category: "Բայեր / Verbs" },
  { id: 38, arm: "Նվեր", esp: "Regalo", category: "Ընդհանուր / General" },
  { id: 39, arm: "Փոքր", esp: "Pequeño", category: "Ածականներ / Adjectives" },
  { id: 40, arm: "Մետրո", esp: "Metro", category: "Ճանապարհորդություն / Travel" },
  { id: 41, arm: "Գնացք", esp: "Tren", category: "Ճանապարհորդություն / Travel" },
  { id: 42, arm: "Կենտրոն", esp: "Centro", category: "Ճանապարհորդություն / Travel" },
  { id: 43, arm: "Մահճակալ", esp: "Cama", category: "Կահույք / Furniture" },
  { id: 44, arm: "Սեղան", esp: "Mesa", category: "Կահույք / Furniture" },
  { id: 45, arm: "Աթոռ", esp: "Silla", category: "Կահույք / Furniture" },
  { id: 46, arm: "Պատուհան", esp: "Ventana", category: "Կահույք / Furniture" },
  { id: 47, arm: "Մեծ", esp: "Grande", category: "Ածականներ / Adjectives" },
  { id: 48, arm: "Երեկո / Գիշեր", esp: "Noche", category: "Ժամանակ / Time" },
  { id: 49, arm: "Երաժշտություն", esp: "Música", category: "Հանգիստ / Leisure" },
  { id: 50, arm: "Լսել", esp: "Escuchar", category: "Բայեր / Verbs" },
  { id: 51, arm: "Կարդալ", esp: "Leer", category: "Բայեր / Verbs" },
  { id: 52, arm: "Գիրք", esp: "Libro", category: "Հանգիստ / Leisure" },
  { id: 53, arm: "Եղբայր", esp: "Hermano", category: "Ընդհանուր / General" },
  { id: 54, arm: "Խաղալ", esp: "Jugar", category: "Բայեր / Verbs" },
  { id: 55, arm: "Ֆուտբոլ", esp: "Fútbol", category: "Հանգիստ / Leisure" },
  { id: 56, arm: "Հոգնած", esp: "Cansado", category: "Ածականներ / Adjectives" },
  { id: 57, arm: "Դաս", esp: "Clase", category: "Ընդհանուր / General" },
  { id: 58, arm: "Վաղը", esp: "Mañana", category: "Ժամանակ / Time" },
  { id: 59, arm: "Թանգարան", esp: "Museo", category: "Ճանապարհորդություն / Travel" },
  { id: 60, arm: "Կորչել / Կորցնել", esp: "Perder", category: "Բայեր / Verbs" },
  { id: 61, arm: "Հասնել", esp: "Llegar", category: "Բայեր / Verbs" },
  { id: 62, arm: "Կիրակի", esp: "Domingo", category: "Ժամանակ / Time" },
  { id: 63, arm: "Տուն", esp: "Casa", category: "Ընդհանուր / General" },
  { id: 64, arm: "Հանգստանալ", esp: "Descansar", category: "Բայեր / Verbs" },
  { id: 65, arm: "Երկուշաբթի", esp: "Lunes", category: "Ժամանակ / Time" },
  { id: 66, arm: "Մի քիչ", esp: "Un poco", category: "Ընդհանուր / General" },
  { id: 67, arm: "Իսպաներեն", esp: "Español", category: "Ընդհանուր / General" },
  { id: 68, arm: "Ավելի լավ", esp: "Mejor", category: "Ածականներ / Adjectives" }
];
