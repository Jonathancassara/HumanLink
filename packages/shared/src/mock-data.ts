import type { SupportedLocale } from "./locale";
import type { HumanImpactEvent, MatchProposal, UserProfile } from "./schemas";

type LocalizedDemo = {
  profiles: UserProfile[];
  match: Omit<MatchProposal, "status">;
  sampleConflictMessage: string;
};

const localizedDemoData: Record<SupportedLocale, LocalizedDemo> = {
  en: {
    profiles: [
      {
        id: "marie",
        displayName: "Marie",
        ageRange: "70–79 years old",
        approximateLocation: { city: "Lyon", district: "Croix-Rousse" },
        languages: ["French"],
        interests: ["Cooking", "Walking", "Family"],
        skillsOffered: ["French conversation", "Traditional recipes"],
        helpRequested: ["Learn to make video calls"],
        availability: ["Saturday afternoon"],
        safetyPreferences: ["Public place", "Daytime meeting", "Notify someone I trust"]
      },
      {
        id: "adam",
        displayName: "Adam",
        ageRange: "20–29 years old",
        approximateLocation: { city: "Lyon", district: "Pentes" },
        languages: ["English", "Intermediate French"],
        interests: ["Technology", "Walking", "Photography"],
        skillsOffered: ["Smartphones", "Video calls", "Computer help"],
        helpRequested: ["Practice French", "Meet people in the neighborhood"],
        availability: ["Saturday afternoon"],
        safetyPreferences: ["Public place", "No exact address"]
      }
    ],
    match: {
      id: "marie-adam",
      firstUserId: "marie",
      secondUserId: "adam",
      compatibilityScore: 92,
      commonInterests: ["Walking", "Neighborhood life"],
      complementaryNeeds: [
        "Marie can help Adam practice French",
        "Adam can help Marie use video calls"
      ],
      explanation:
        "Marie can help Adam practice French. Adam can help Marie learn to make video calls. You are both available on Saturday afternoon and live less than two kilometers apart.",
      suggestedPublicPlace: "Croix-Rousse Library · Saturday at 3:00 PM"
    },
    sampleConflictMessage: "You never listen to me. I'm tired of trying to talk to you."
  },
  fr: {
    profiles: [
      {
        id: "marie",
        displayName: "Marie",
        ageRange: "70–79 ans",
        approximateLocation: { city: "Lyon", district: "Croix-Rousse" },
        languages: ["Français"],
        interests: ["Cuisine", "Promenades", "Famille"],
        skillsOffered: ["Conversation en français", "Recettes traditionnelles"],
        helpRequested: ["Apprendre à passer des appels vidéo"],
        availability: ["Samedi après-midi"],
        safetyPreferences: ["Lieu public", "Rencontre en journée", "Prévenir une personne de confiance"]
      },
      {
        id: "adam",
        displayName: "Adam",
        ageRange: "20–29 ans",
        approximateLocation: { city: "Lyon", district: "Pentes" },
        languages: ["Anglais", "Français intermédiaire"],
        interests: ["Technologie", "Promenades", "Photographie"],
        skillsOffered: ["Smartphones", "Appels vidéo", "Aide informatique"],
        helpRequested: ["Pratiquer le français", "Rencontrer des personnes du quartier"],
        availability: ["Samedi après-midi"],
        safetyPreferences: ["Lieu public", "Pas d’adresse exacte"]
      }
    ],
    match: {
      id: "marie-adam",
      firstUserId: "marie",
      secondUserId: "adam",
      compatibilityScore: 92,
      commonInterests: ["Promenades", "Vie de quartier"],
      complementaryNeeds: [
        "Marie peut aider Adam à pratiquer le français",
        "Adam peut aider Marie à utiliser les appels vidéo"
      ],
      explanation:
        "Marie peut aider Adam à pratiquer le français. Adam peut aider Marie à utiliser les appels vidéo. Vous êtes tous les deux disponibles samedi après-midi et habitez à moins de deux kilomètres.",
      suggestedPublicPlace: "Bibliothèque de la Croix-Rousse · samedi à 15 h"
    },
    sampleConflictMessage: "Tu ne m’écoutes jamais. J’en ai marre d’essayer de te parler."
  },
  es: {
    profiles: [
      {
        id: "marie",
        displayName: "Marie",
        ageRange: "70–79 años",
        approximateLocation: { city: "Lyon", district: "Croix-Rousse" },
        languages: ["Francés"],
        interests: ["Cocina", "Paseos", "Familia"],
        skillsOffered: ["Conversación en francés", "Recetas tradicionales"],
        helpRequested: ["Aprender a hacer videollamadas"],
        availability: ["Sábado por la tarde"],
        safetyPreferences: ["Lugar público", "Encuentro de día", "Avisar a una persona de confianza"]
      },
      {
        id: "adam",
        displayName: "Adam",
        ageRange: "20–29 años",
        approximateLocation: { city: "Lyon", district: "Pentes" },
        languages: ["Inglés", "Francés intermedio"],
        interests: ["Tecnología", "Paseos", "Fotografía"],
        skillsOffered: ["Smartphones", "Videollamadas", "Ayuda informática"],
        helpRequested: ["Practicar francés", "Conocer gente del barrio"],
        availability: ["Sábado por la tarde"],
        safetyPreferences: ["Lugar público", "Sin dirección exacta"]
      }
    ],
    match: {
      id: "marie-adam",
      firstUserId: "marie",
      secondUserId: "adam",
      compatibilityScore: 92,
      commonInterests: ["Paseos", "Vida de barrio"],
      complementaryNeeds: [
        "Marie puede ayudar a Adam a practicar francés",
        "Adam puede ayudar a Marie con las videollamadas"
      ],
      explanation:
        "Marie puede ayudar a Adam a practicar francés. Adam puede ayudar a Marie a aprender a hacer videollamadas. Ambos están disponibles el sábado por la tarde y viven a menos de dos kilómetros.",
      suggestedPublicPlace: "Biblioteca de Croix-Rousse · sábado a las 15:00"
    },
    sampleConflictMessage: "Nunca me escuchas. Estoy cansado de intentar hablar contigo."
  },
  de: {
    profiles: [
      {
        id: "marie",
        displayName: "Marie",
        ageRange: "70–79 Jahre",
        approximateLocation: { city: "Lyon", district: "Croix-Rousse" },
        languages: ["Französisch"],
        interests: ["Kochen", "Spaziergänge", "Familie"],
        skillsOffered: ["Französische Konversation", "Traditionelle Rezepte"],
        helpRequested: ["Videoanrufe lernen"],
        availability: ["Samstagnachmittag"],
        safetyPreferences: ["Öffentlicher Ort", "Treffen tagsüber", "Vertrauensperson informieren"]
      },
      {
        id: "adam",
        displayName: "Adam",
        ageRange: "20–29 Jahre",
        approximateLocation: { city: "Lyon", district: "Pentes" },
        languages: ["Englisch", "Französisch – Mittelstufe"],
        interests: ["Technologie", "Spaziergänge", "Fotografie"],
        skillsOffered: ["Smartphones", "Videoanrufe", "Computerhilfe"],
        helpRequested: ["Französisch üben", "Menschen in der Nachbarschaft kennenlernen"],
        availability: ["Samstagnachmittag"],
        safetyPreferences: ["Öffentlicher Ort", "Keine genaue Adresse"]
      }
    ],
    match: {
      id: "marie-adam",
      firstUserId: "marie",
      secondUserId: "adam",
      compatibilityScore: 92,
      commonInterests: ["Spaziergänge", "Nachbarschaft"],
      complementaryNeeds: [
        "Marie kann Adam beim Französischüben helfen",
        "Adam kann Marie bei Videoanrufen helfen"
      ],
      explanation:
        "Marie kann Adam helfen, Französisch zu üben. Adam kann Marie zeigen, wie Videoanrufe funktionieren. Beide haben am Samstagnachmittag Zeit und wohnen weniger als zwei Kilometer voneinander entfernt.",
      suggestedPublicPlace: "Bibliothek Croix-Rousse · Samstag um 15:00 Uhr"
    },
    sampleConflictMessage: "Du hörst mir nie zu. Ich habe es satt, mit dir reden zu wollen."
  },
  uk: {
    profiles: [
      {
        id: "marie",
        displayName: "Марі",
        ageRange: "70–79 років",
        approximateLocation: { city: "Ліон", district: "Круа-Русс" },
        languages: ["Французька"],
        interests: ["Кулінарія", "Прогулянки", "Родина"],
        skillsOffered: ["Розмовна французька", "Традиційні рецепти"],
        helpRequested: ["Навчитися користуватися відеодзвінками"],
        availability: ["Субота після обіду"],
        safetyPreferences: ["Громадське місце", "Зустріч удень", "Повідомити довірену людину"]
      },
      {
        id: "adam",
        displayName: "Адам",
        ageRange: "20–29 років",
        approximateLocation: { city: "Ліон", district: "Пант" },
        languages: ["Англійська", "Французька — середній рівень"],
        interests: ["Технології", "Прогулянки", "Фотографія"],
        skillsOffered: ["Смартфони", "Відеодзвінки", "Допомога з комп’ютером"],
        helpRequested: ["Практикувати французьку", "Познайомитися з людьми в районі"],
        availability: ["Субота після обіду"],
        safetyPreferences: ["Громадське місце", "Без точної адреси"]
      }
    ],
    match: {
      id: "marie-adam",
      firstUserId: "marie",
      secondUserId: "adam",
      compatibilityScore: 92,
      commonInterests: ["Прогулянки", "Життя району"],
      complementaryNeeds: [
        "Марі може допомогти Адаму практикувати французьку",
        "Адам може допомогти Марі з відеодзвінками"
      ],
      explanation:
        "Марі може допомогти Адаму практикувати французьку. Адам може навчити Марі користуватися відеодзвінками. Обоє вільні в суботу після обіду й живуть менш ніж за два кілометри одне від одного.",
      suggestedPublicPlace: "Бібліотека Круа-Русс · субота о 15:00"
    },
    sampleConflictMessage: "Ти мене ніколи не слухаєш. Мені набридло намагатися з тобою говорити."
  }
};

export function getDemoProfiles(locale: SupportedLocale): UserProfile[] {
  return localizedDemoData[locale].profiles;
}

export function getDemoMatch(locale: SupportedLocale): MatchProposal {
  return { ...localizedDemoData[locale].match, status: "pending" };
}

export function getSampleConflictMessage(locale: SupportedLocale): string {
  return localizedDemoData[locale].sampleConflictMessage;
}

export const demoProfiles = getDemoProfiles("en");
export const demoMatch = getDemoMatch("en");
export const sampleConflictMessage = getSampleConflictMessage("en");

export const baselineImpactEvents: HumanImpactEvent[] = [
  {
    id: "impact-conversations",
    type: "conversation_improved",
    humanMinutesCreated: 3480,
    createdAt: "2026-07-18T08:00:00.000Z"
  },
  {
    id: "impact-meetings",
    type: "meeting_created",
    humanMinutesCreated: 2880,
    createdAt: "2026-07-18T09:00:00.000Z"
  },
  {
    id: "impact-volunteering",
    type: "volunteering",
    humanMinutesCreated: 1320,
    createdAt: "2026-07-18T10:00:00.000Z"
  }
];
