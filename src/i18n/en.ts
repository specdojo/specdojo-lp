import type { Dictionary } from "./index";

// 英語の辞書。日本語の辞書（ja.ts）と同じキーをすべて持つ。
// 英語の文書を公開するまで、文書へのリンクは日本語の文書へ向け、"(Japanese)" と添える。
export const en: Dictionary = {
  meta: {
    title:
      "SpecDojo — Humanity's greatest debt: comprehension debt. Record, give it form, and keep sharpening it.",
    description:
      "SpecDojo is a dojo for Continuous Specification Engineering (CSpE). By recording decisions and their reasons, giving them form as deliverables for needs, specifications, and designs, and continuing to sharpen them as things change, it supports development that does not increase comprehension debt.",
  },
  header: {
    docs: "Docs (Japanese)",
    switchLanguage: "Japanese",
  },
  footer: {
    docs: "Documentation site (Japanese)",
  },
  hero: {
    eyebrow: "Begin your Spec-Dō (the way of specification)",
    titleLead: "Humanity's greatest debt:",
    titleSeparator: " ",
    titleMain: "comprehension debt",
    question:
      "AI has changed how fast we build. Can we keep understanding what we build?",
    background:
      "People keep building, deciding, and changing things. But what something was built for, why a choice was made, and what assumptions lay behind it are lost over time. The faster we build deliverables with AI, the more important it becomes to understand, explain, and hand over the background behind them.",
    introduction:
      "SpecDojo is a dojo for Continuous Specification Engineering (CSpE). Spec-Dō (the way of specification) is the nickname for this field. Through the practice of this field, which continuously maintains specifications, SpecDojo supports development that does not increase comprehension debt.",
    signature: "Record, give it form, and keep sharpening it.",
    startAction: "Start in 5 steps",
    runAction: "Run the cycle in 4 steps",
    quickStartAction: "Read the Quick Start (Japanese)",
    metaphorNote:
      "“Humanity's greatest debt” is a metaphor to convey the size of the problem. It is not a claim based on an empirical comparison of the amounts of debts or the like.",
    mascotAlt:
      "Three panels of an otter in a dojo uniform writing with a brush, carving out a SPEC board, and polishing it",
  },
  problems: {
    debt: {
      heading: "What is comprehension debt?",
      definition:
        "Comprehension debt is the state in which future understanding, change, and handover take extra effort because the background, intent, and assumptions behind what was built or decided have not been fully shared, recorded, and updated.",
      symptoms: [
        {
          title: "You can't tell why it was decided",
          body: "The options and the reasons for decisions are buried in meetings and chats.",
        },
        {
          title: "You can't tell which specification is correct",
          body: "Documents, implementation, and operations are gradually drifting apart.",
        },
        {
          title: "Work doesn't move forward without a certain person",
          body: "Knowledge is concentrated in one person, and things are investigated all over again at every handover.",
        },
        {
          title: "You can't explain what AI built",
          body: "Deliverables increase, but you can't trace what was checked and what was adopted.",
        },
      ],
      summary:
        "Comprehension debt is not simply a lack of documents. The problem is that the connection between how decisions were made and the deliverables is lost.",
    },
    speed: {
      heading: "Building fast is not enough to last",
      need: "Ask AI, and both code and documents take shape faster than before. But building fast and keeping things understandable are two different matters. What is needed is not more documents, but the ability to trace afterward what you aimed for, why you decided, what you built, and how you checked it.",
      approach:
        "SpecDojo lets you record the insights and decisions that arise in conversations, connect them to deliverables and execution, and update them even when changes occur.",
    },
    answer: {
      eyebrow: "SpecDojo's answer",
      heading: "Record, give it form, and keep sharpening it.",
      steps: [
        {
          verb: "Record",
          title: "Keep decisions for the future",
          body: "Record insights, questions, problems, options, decisions, and work in the register, one item at a time. Keep not only what to do, but also why you do it and what counts as done.",
        },
        {
          verb: "Give it form",
          title: "Connect intent to deliverables",
          body: "Connect the items you registered to deliverables such as needs, requirements, specifications, designs, and implementations. When you entrust work to AI, too, hand over the purpose and done criteria, and make the plan, execution, and results traceable.",
        },
        {
          verb: "Keep sharpening",
          title: "Don't lose understanding, even as things change",
          body: "Check deliverables, record decisions and results, and connect improvements to the next work. Don't stop at writing a specification once; grow it as things change.",
        },
      ],
      closing:
        "From one-off documentation to understanding that is kept up continuously.",
    },
  },
};
