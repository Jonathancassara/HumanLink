import type { SupportedLocale } from "./locale";
import type { ConversationAnalysis } from "./schemas";

type PatternSet = {
  high: RegExp[];
  direct: RegExp[];
};

const patternSets: Record<SupportedLocale, PatternSet> = {
  en: {
    high: [
      /\bnever\b/i,
      /\balways\b/i,
      /i['’]m (?:so )?(?:tired|sick) of/i,
      /you (?:never|don['’]t) listen/i,
      /it['’]s your fault/i,
      /whatever/i,
      /ridiculous/i
    ],
    direct: [/^you\b/i, /\byou need to\b/i, /\byou have to\b/i]
  },
  fr: {
    high: [
      /\bjamais\b/i,
      /\btoujours\b/i,
      /j['’]en ai marre/i,
      /tu ne m['’]écoutes/i,
      /c['’]est ta faute/i,
      /n['’]importe quoi/i,
      /ridicule/i
    ],
    direct: [/^tu\b/i, /\btu dois\b/i, /\bil faut que tu\b/i]
  },
  es: {
    high: [
      /\bnunca\b/i,
      /\bsiempre\b/i,
      /estoy (?:cansad[oa]|hart[oa])/i,
      /no me escuchas/i,
      /es tu culpa/i,
      /da igual/i,
      /ridícul[oa]/i
    ],
    direct: [/^tú\b/i, /^tu\b/i, /\btienes que\b/i, /\bdebes\b/i]
  },
  de: {
    high: [
      /\bnie\b/i,
      /\bimmer\b/i,
      /ich habe es satt/i,
      /du hörst mir (?:nie|nicht) zu/i,
      /deine schuld/i,
      /egal/i,
      /lächerlich/i
    ],
    direct: [/^du\b/i, /\bdu musst\b/i, /\bdu sollst\b/i]
  },
  uk: {
    high: [
      /ніколи/i,
      /завжди/i,
      /мені набридло/i,
      /ти мене (?:ніколи )?не слухаєш/i,
      /це твоя провина/i,
      /байдуже/i,
      /безглуздо/i
    ],
    direct: [/^ти\b/i, /\bти мусиш\b/i, /\bтобі потрібно\b/i]
  }
};

const analysisCopy: Record<SupportedLocale, Omit<ConversationAnalysis, "tensionLevel">> = {
  en: {
    detectedTone: ["Frustration", "Discouragement"],
    possibleMisunderstandings: [
      "Absolute words such as “never” can sound accusatory.",
      "The other person may hear a rejection of the conversation rather than a request to be heard."
    ],
    inferredIntent: "Express feeling unheard and ask for a more attentive conversation.",
    suggestedMessages: [
      {
        label: "Calmer",
        text: "I feel unheard, and that is frustrating for me. I would like us to talk about it calmly."
      },
      {
        label: "More empathetic",
        text: "I know this may not be your intention, but I do not feel heard right now. Could we take a moment to talk about it?"
      },
      {
        label: "Direct and respectful",
        text: "I need you to listen until I finish. Could we come back to this conversation in a few minutes, more calmly?"
      }
    ]
  },
  fr: {
    detectedTone: ["Frustration", "Découragement"],
    possibleMisunderstandings: [
      "Les mots absolus comme « jamais » peuvent être perçus comme une accusation.",
      "L’autre personne pourrait entendre un rejet de la conversation plutôt qu’une demande d’écoute."
    ],
    inferredIntent: "Exprimer le sentiment de ne pas être entendu et demander une conversation plus attentive.",
    suggestedMessages: [
      {
        label: "Plus calme",
        text: "J’ai l’impression de ne pas être entendu et cela me frustre. J’aimerais que nous puissions en parler calmement."
      },
      {
        label: "Plus empathique",
        text: "Je sais que ce n’est peut-être pas ton intention, mais je ne me sens pas écouté en ce moment. Pourrions-nous prendre un moment pour en parler ?"
      },
      {
        label: "Direct et respectueux",
        text: "J’ai besoin que tu m’écoutes jusqu’au bout. Pourrions-nous reprendre cette conversation dans quelques minutes, plus calmement ?"
      }
    ]
  },
  es: {
    detectedTone: ["Frustración", "Desánimo"],
    possibleMisunderstandings: [
      "Las palabras absolutas como «nunca» pueden sonar acusatorias.",
      "La otra persona podría percibir un rechazo de la conversación en vez de una petición de ser escuchada."
    ],
    inferredIntent: "Expresar que no se siente escuchado y pedir una conversación más atenta.",
    suggestedMessages: [
      {
        label: "Más tranquilo",
        text: "Siento que no me escuchas y eso me frustra. Me gustaría que pudiéramos hablarlo con calma."
      },
      {
        label: "Más empático",
        text: "Sé que quizá no sea tu intención, pero ahora mismo no me siento escuchado. ¿Podríamos dedicar un momento a hablarlo?"
      },
      {
        label: "Directo y respetuoso",
        text: "Necesito que me escuches hasta que termine. ¿Podemos retomar esta conversación dentro de unos minutos, con más calma?"
      }
    ]
  },
  de: {
    detectedTone: ["Frustration", "Entmutigung"],
    possibleMisunderstandings: [
      "Absolute Wörter wie „nie“ können wie ein Vorwurf wirken.",
      "Die andere Person könnte eine Ablehnung des Gesprächs hören statt den Wunsch, gehört zu werden."
    ],
    inferredIntent: "Ausdrücken, dass man sich nicht gehört fühlt, und um ein aufmerksameres Gespräch bitten.",
    suggestedMessages: [
      {
        label: "Ruhiger",
        text: "Ich fühle mich nicht gehört, und das frustriert mich. Ich würde gerne ruhig darüber sprechen."
      },
      {
        label: "Einfühlsamer",
        text: "Ich weiß, dass das vielleicht nicht deine Absicht ist, aber ich fühle mich gerade nicht gehört. Können wir uns einen Moment nehmen, um darüber zu sprechen?"
      },
      {
        label: "Direkt und respektvoll",
        text: "Ich brauche, dass du mir bis zum Ende zuhörst. Können wir dieses Gespräch in ein paar Minuten ruhiger fortsetzen?"
      }
    ]
  },
  uk: {
    detectedTone: ["Розчарування", "Зневіра"],
    possibleMisunderstandings: [
      "Категоричні слова на кшталт «ніколи» можуть звучати як звинувачення.",
      "Інша людина може почути відмову від розмови замість прохання бути почутою."
    ],
    inferredIntent: "Висловити відчуття, що вас не чують, і попросити про уважнішу розмову.",
    suggestedMessages: [
      {
        label: "Спокійніше",
        text: "Я відчуваю, що мене не чують, і це мене засмучує. Мені хотілося б спокійно про це поговорити."
      },
      {
        label: "Більш співчутливо",
        text: "Я розумію, що це, можливо, не твій намір, але зараз я не відчуваю, що мене чують. Чи можемо ми трохи поговорити про це?"
      },
      {
        label: "Прямо й з повагою",
        text: "Мені потрібно, щоб ти вислухав мене до кінця. Чи можемо ми повернутися до цієї розмови за кілька хвилин і говорити спокійніше?"
      }
    ]
  }
};

const moderateTones: Record<SupportedLocale, string[]> = {
  en: ["Tension", "Need to feel heard"],
  fr: ["Tension", "Besoin d’être entendu"],
  es: ["Tensión", "Necesidad de sentirse escuchado"],
  de: ["Anspannung", "Bedürfnis, gehört zu werden"],
  uk: ["Напруження", "Потреба бути почутим"]
};

const lowTones: Record<SupportedLocale, string[]> = {
  en: ["Direct", "Concern"],
  fr: ["Direct", "Préoccupation"],
  es: ["Directo", "Preocupación"],
  de: ["Direkt", "Sorge"],
  uk: ["Прямий тон", "Занепокоєння"]
};

const lowRiskCopy: Record<SupportedLocale, string> = {
  en: "The direct wording may sound harsher than the underlying intention.",
  fr: "La formulation directe peut sembler plus dure que l’intention réelle.",
  es: "La formulación directa puede sonar más dura que la intención real.",
  de: "Die direkte Formulierung kann härter klingen als die eigentliche Absicht.",
  uk: "Пряме формулювання може звучати різкіше, ніж справжній намір."
};

export function analyzeConversationMock(
  message: string,
  locale: SupportedLocale = "en"
): ConversationAnalysis {
  const normalized = message.trim();
  const patterns = patternSets[locale];
  const highMatches = patterns.high.filter((pattern) => pattern.test(normalized)).length;
  const directMatches = patterns.direct.filter((pattern) => pattern.test(normalized)).length;
  const exclamations = Math.min((normalized.match(/!/g) ?? []).length, 3);
  const tensionLevel = Math.min(95, 24 + highMatches * 19 + directMatches * 8 + exclamations * 5);
  const copy = analysisCopy[locale];

  return {
    ...copy,
    detectedTone:
      tensionLevel >= 65
        ? copy.detectedTone
        : tensionLevel >= 40
          ? moderateTones[locale]
          : lowTones[locale],
    possibleMisunderstandings:
      highMatches > 0 ? copy.possibleMisunderstandings : [lowRiskCopy[locale]],
    tensionLevel
  };
}
