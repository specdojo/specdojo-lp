import type { Dictionary } from "./index";

// 初期設定の手順の説明で、会話とコマンドの両方の最後に添える。
const docsLintNote =
  "If you only use the register and AI execution, you don't need docs-lint or docs-site. Add them with the optional commands below only when you need document checks or a documentation site. For details on the check settings, see the Documentation Editing Guide.";

// 英語の辞書。日本語の辞書（ja.ts）と同じキーをすべて持つ。
export const en: Dictionary = {
  meta: {
    title:
      "SpecDojo — Humanity's greatest debt: comprehension debt. Record, give it form, and keep sharpening it.",
    description:
      "SpecDojo is a dojo for Continuous Specification Engineering (CSpE). By recording decisions and their reasons, giving them form as deliverables for needs, specifications, and designs, and continuing to sharpen them in step with changes, it supports development that does not increase comprehension debt.",
  },
  header: {
    docs: "Docs",
    switchLanguage: "Japanese",
  },
  footer: {
    docs: "Documentation site",
  },
  hero: {
    eyebrow: "Begin your Spec-Dō (the way of specification)",
    titleLead: "Humanity's greatest debt:",
    titleSeparator: " ",
    titleMain: "comprehension debt",
    question:
      "AI has changed how fast we build. Can we keep understanding what we build?",
    background:
      "People keep building, deciding, and changing things. But what something was built for, why a choice was made, and what premises lay behind it are lost over time. The faster we build deliverables with AI, the more important it becomes to understand, explain, and hand over the background behind them.",
    introduction:
      "SpecDojo is a dojo for Continuous Specification Engineering (CSpE). Spec-Dō (the way of specification) is the nickname for this field. Through the practice of this field, which continuously maintains specifications, SpecDojo supports development that does not increase comprehension debt.",
    signature: "Record, give it form, and keep sharpening it.",
    startAction: "Start in 5 steps",
    runAction: "Run the cycle in 4 steps",
    quickStartAction: "Read the Quick Start",
    metaphorNote:
      "“Humanity's greatest debt” is a metaphor to convey the size of the problem. It is not a claim based on an empirical comparison of debt amounts or the like.",
    mascotAlt:
      "Three panels of an otter in a dojo uniform writing with a brush, carving out a SPEC board, and polishing it",
  },
  problems: {
    debt: {
      heading: "What is comprehension debt?",
      definition:
        "Comprehension debt is the state in which future understanding, change, and handoff take extra effort because the background, intent, and premises behind what was built or decided have not been fully shared, recorded, and updated.",
      symptoms: [
        {
          title: "You can't tell why it was decided",
          body: "The options and the reasons for decisions are buried in meetings and chats.",
        },
        {
          title: "You can't tell which specification is correct",
          body: "Documents, implementation, and operations are slightly out of sync with one another.",
        },
        {
          title: "Work doesn't move forward without a certain person",
          body: "Knowledge is concentrated in one person, and things are investigated all over again at every handoff.",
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
      heading: "Building fast alone leaves nothing for the future",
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
          body: "Check deliverables, record decisions and results, and connect improvements to the next piece of work. Don't stop at writing a specification once; grow it as things change.",
        },
      ],
      closing:
        "From one-off documentation to understanding that is kept up continuously.",
    },
  },
  registerTypes: {
    eyebrow: "How to think about the register",
    heading: "You can start with a small record",
    lead: "You don't need to write a large set of specifications from the beginning. Start by recording the one item in front of you.",
    introduction:
      "The register is a ledger that collects records by filing what happens in the project, one item at a time. There are 9 types. Start with todo, and once you are used to it, use decision and issue.",
    cycleLabel: "One cycle of the register",
    cycle: "Record (P) → Give it form (D) → Keep sharpening (C, A)",
    types: {
      todo: {
        title: "Things to do",
        body: "Record work that has been decided on, together with its done criteria and the results. Start here.",
      },
      decision: {
        title: "Decide on a course from the options",
        body: "Record the options you considered, what you decided, and the reasons for the decision and its impact.",
      },
      issue: {
        title: "Problems to solve",
        body: "Record problems that have already occurred, through to how they were solved and the results of checking.",
      },
      epic: {
        title: "Group the work of each track",
        body: "Split the concrete work into child todos; the epic itself is not executed. A person checks the child items and the schedule, and judges whether it is done.",
      },
      question: {
        title: "Put off a decision and decide later",
        body: "Keep what needs an answer or confirmation, and record the answer when it comes.",
      },
      risk: {
        title: "Future uncertainty",
        body: "Track concerns that have not materialized yet until they disappear or have been dealt with.",
      },
      "change-request": {
        title: "Requests to change the agreed scope",
        body: "Track requests for changes to deliverables, specifications, and plans until they are applied and checked.",
      },
      note: {
        title: "Keep as a record",
        body: "Keep observations and analyses. You can add new facts while it stays open. When you have finished using it, you can write a conclusion and close it (done), and reopen it if necessary.",
      },
      handoff: {
        title: "Handoff when switching sessions or LLMs",
        body: "When you switch sessions or LLMs, keep what is in progress and the points to watch. Close it when the next session has read and received it.",
      },
    },
    ticketNotes: [
      "Filing creates a register ticket (Markdown) for each item. The register ticket is the authoritative record.",
      "The list is generated from the register tickets. Connect todos that have to go in order with depends_on (--depends-on in the CLI), and execution of the later items is held until the preceding items are done / decided.",
      "Register tickets are plain Markdown, so you can read them without SpecDojo and trace their history with Git.",
    ],
    closing: "Conversations move on. Decisions can stay.",
  },
  faq: {
    heading: "FAQ",
    linkSeparator: " ",
    detailsLink: "Details",
    items: {
      planMode: {
        question: "How is it different from plan mode in Claude Code or Codex?",
        answer:
          "A plan in plan mode is a draft of the steps at hand; it has no management of types or states, and by default it may disappear after a certain period. The register is a ledger that has permanent IDs, 9 types, and state transitions and stays in the repository; the two complement each other.",
      },
      githubIssues: {
        question: "How is it different from GitHub Issues?",
        answer:
          "GitHub Issues is suited to team discussion, notifications, and reports from people other than developers. Use the register at the point where you turn what was discussed there into a todo with done criteria and hand it to an agent, and connect the two by writing the issue URL in the register ticket.",
      },
      specTools: {
        question:
          "How is it different from Spec Kit, OpenSpec, Kiro, and others?",
        answer:
          "These are tools for quickly building one feature from specification to implementation, and you use them together with SpecDojo. SpecDojo is upstream of them: it prepares the needs, specifications, and designs that SDD takes as input, and also covers recording decisions and maintenance during operation.",
      },
      existingProject: {
        question: "Can I add it later to a project already under development?",
        answer:
          "Yes, you can. In the getting-started example, you create a repository for records, separate from the repository of a landing page already under development, install SpecDojo there, and connect the landing page repository through repos in the settings.",
      },
      withoutAgent: {
        question: "Can I use it without an AI agent?",
        answer:
          "Yes, you can. You can file items and build lists by running the CLI directly. Claude Code or a similar tool is needed when you work through conversation and when you have AI execute work.",
      },
    },
  },
  collaboration: {
    heading: "People understand, AI executes",
    introduction:
      "In SpecDojo, you use AI not as a mere code generator but as a collaborator that supports recording, execution, and checking. Entrusting work to AI is not the same as people letting go of understanding.",
    steps: [
      {
        title: "A person conveys the purpose",
        body: "Talk about what you want to achieve and what you are having trouble with.",
      },
      {
        title: "Organize it with AI",
        body: "Keep questions, decisions, and work in the register.",
      },
      {
        title: "AI carries the work forward",
        body: "It updates deliverables in line with the done criteria, and records the plan and results.",
      },
      {
        title: "A person checks it",
        body: "Verify the results and, if necessary, turn the improvements into the next register items.",
      },
    ],
    summary:
      "AI builds. People understand. Decisions and results carry forward.",
    note: "The specific features for execution, verification, and approval, and the scope of automation, vary depending on the version and settings you use.",
  },
  getStarted: {
    eyebrow: "Let's get started",
    lead: "Take the first step toward reducing comprehension debt, starting from one small item.",
    firstItem:
      "First, record one todo. From there, add decisions and issues, and connect them to execution and checking by AI when you need to.",
    heading: "Start in 5 steps, then run the cycle in 4 steps",
    introduction:
      "Once you have installed it, all you have to do is say what you want to do in conversation. Using a landing page under development as an example, try the steps in order from the top: file what you want to add, have AI execute it, check it, and record the next improvement.",
    approvalNote:
      "The orchestrator executes operations that change state only after obtaining approval. It pushes only to a defined set of branches, and does not push to main or perform destructive operations.",
    prerequisites: {
      heading: "What to prepare before you start",
      items: [
        {
          title: "Node.js 22.17 or later",
          body: "You install the SpecDojo CLI with npm. Have Git ready to use as well.",
        },
        {
          title: "Claude Code, installed and logged in",
          body: "You need it when you work through conversation and when you have AI execute work. npm run orch:opus launches claude via specdojo orchestrator launch --provider claude. If you choose another provider, prepare its CLI.",
        },
        {
          title:
            "To start with a Dev Container: Docker and the Dev Container CLI",
          body: "Start Docker, and install the Dev Container CLI with npm install -g @devcontainers/cli. On Windows, use a WSL 2 terminal. Claude Code is also installed in the container, and you log in there.",
        },
      ],
    },
    layout: {
      caption: "Layout when using SpecDojo in a separate repository",
      productComment: "Landing page under development (product)",
      recordsComment: "SpecDojo records",
      worktreesComment: "exec work areas",
      registerOnlyBefore:
        "If you only use the register, you can start with just ",
      registerOnlyAfter: ".",
      worktrees:
        "Worktrees are created when exec isolates the work of each task.",
      referenceBefore:
        "For the thinking behind the layout and the detailed structure, see the ",
      referenceLink: "Directory Layout Reference",
      referenceAfter: ".",
    },
    tabs: {
      label: "How to start",
      conversation: "Start with a conversation",
      command: "Start with commands (reference)",
    },
    environments: {
      label: "Working environment",
      local: {
        tab: "Your own terminal",
        body: "Run it as is in the terminal you are using now.",
      },
      devcontainer: {
        tab: "Dev Container (recommended)",
        body: "Create a container with the tools you need, and work in tmux inside it. If there is no container yet, the second command creates one before entering tmux. The first time takes a while. From the next step on, run everything in this tmux session.",
        hostComment: "Run in your own terminal",
        loginComment: "First time only: launch Claude Code in tmux and log in",
        notes: [
          "If your Git name and email address are not set, set them inside the container.",
          "Your work continues even if you close the terminal. The same bash command takes you back to where you were.",
          "If you also use slides, a local LLM, or scheduled runs, add --devcontainer-preset full to init, and run npm install before you create the container.",
        ],
        guideBefore: "For preparation and troubleshooting, see the ",
        guideLink: "Environment Setup Guide",
        guideAfter: ".",
      },
    },
    startGroup: "Start in 5 steps",
    runGroup: "Run the cycle in 4 steps",
    speakers: {
      you: "You",
      orchestrator: "Orchestrator",
    },
    examples: {
      projectName: "Landing page improvements",
      faqTitle:
        "Add a frequently asked questions (FAQ) section to the landing page",
      ogpTitle: "No image (OGP) to display when shared on social media",
      mobileFaqTitle: "Make the FAQ answers easier to read on smartphones",
      faqConclusion:
        "Added an FAQ section and answered 5 questions that come up often in inquiries",
      commitMessage: "chore: install SpecDojo",
      docsLintComment: "Optional: to add checks for SpecDojo documents",
      docsSiteComment: "Optional: to build a documentation site",
      reposComment:
        "Add to projects.prj-0001 in .specdojo/specdojo.config.json",
    },
    providers: {
      providerHeader: "provider",
      launchHeader: "Launch",
      rows: [
        {
          provider: "claude (Claude Code)",
          script: "npm run orch:opus (orch:sonnet is also added)",
        },
        { provider: "opencode", script: "npm run orch:opencode" },
        {
          provider: "codex",
          script: "npm run orch:sol (orch:luna is also added)",
        },
        {
          provider: "antigravity",
          script: "npm run orch:agy (orch:agy-neon is also added)",
        },
        { provider: "copilot", script: "npm run orch:copilot" },
      ],
    },
    install: {
      title: "Install SpecDojo",
      body: "Here, we use an example of adding SpecDojo later to landing-page, the repository of a landing page already under development. We assume that landing-page is developed with npm, and that you can check how it looks with npm run dev and build it with npm run build. Separately from landing-page, create a project repository to hold the records, and install SpecDojo as a development dependency.",
    },
    conversation: {
      init: {
        title: "Do the initial setup",
        body: `The interactive init asks only three questions: language, provider (the AI you use), and nickname. The language you choose is used from then on for the screens, the kata, and the text the CLI writes. The orchestrator's instructions, skills, and launch scripts are created, along with an empty projects entry. The nickname is saved in your local settings, outside Git management. You create the project (its ID is prj-0001), the register, and the human member roster through conversation, after launching the orchestrator in the next step. You can add the AI execution settings (exec) and Git hooks when you need them. Choose one of the working environments below. You can also add a Dev Container later. ${docsLintNote}`,
      },
      launch: {
        title: "Launch the orchestrator",
        body: "SpecDojo includes an interactive orchestrator that turns conversation into CLI operations. Launch it with the script added in the initial setup, and create the project in the conversation after launch. If you chose another provider, launch it with the following script.",
        dialog: [
          {
            you: "I want to start the Landing page improvements project in this repository. Create the project.",
          },
          {
            orchestrator: `I'll create the project.
- Details: I'll run config init --project prj-0001 --name "Landing page improvements" to create the project settings, the register, and the human member roster.
- Impact: This creates new settings files and register files. Nothing is committed at this point.
May I proceed?`,
          },
          { you: "Yes, please." },
        ],
      },
      fileTodo: {
        title: "File what you want to add to the landing page (Plan)",
        body: "Say what you want to do, just as it is. The orchestrator turns it into commands, and shows you the details and asks for confirmation before executing them.",
        dialog: [
          {
            you: "We keep getting the same questions in inquiries. I want to add a frequently asked questions section to the landing page, so file it as a todo.",
          },
          {
            orchestrator: `I'll file 1 todo.
- Details: The type is todo, and the title is “Add a frequently asked questions (FAQ) section to the landing page”.
- Impact: This creates a register ticket and an event in the project's register. Nothing is committed at this point.
May I proceed?`,
          },
          { you: "Yes, please." },
        ],
      },
      fileIssue: {
        title: "Record what you notice, too, and build the list",
        body: "Not only work, but also problems you notice (issue) and things you want to decide (decision) can be filed when they come to mind. The items you file are saved as register tickets (Markdown) and gathered into a list. If you ask “What's the current status?”, you can also check the status.",
        dialog: [
          {
            you: "Come to think of it, there's no image for when it's shared on social media, either. Record it as an issue, and build the list.",
          },
          {
            orchestrator: `I'll file 1 issue and build the register list.
- Details: The type is issue, and the title is “No image (OGP) to display when shared on social media”.
- Impact: This creates a register ticket and an event in the project's register, and updates the list and logs. Nothing is committed at this point.
May I proceed?`,
          },
          { you: "Yes, please." },
        ],
      },
      connectRepo: {
        title: "Connect the landing page repository",
        body: "Declare the landing page under development (landing-page) in repos in the settings. AI can read and write only the repositories you have declared. After adding it, relaunch the orchestrator. AI works in a work area created from committed content, so commit the settings and register tickets you have made so far.",
        dialog: [
          {
            you: "Connect the landing page repository ../landing-page to this project.",
          },
          {
            orchestrator: `I'll connect the landing page repository to the project.
- Details: I'll add it to repos in specdojo.config.json with the name landing-page, the path ../landing-page, and main as the integration branch.
- Impact: This updates the project's settings file, and commits the settings and register tickets made so far to the project repository. The landing page repository itself is not changed.
May I proceed?`,
          },
          { you: "Yes, please." },
        ],
      },
      execute: {
        title: "Write the done criteria and have AI execute it (Do)",
        body: "The done criteria become the instructions to AI just as they are. The work is done in a work area for each task (git worktree), so even if it fails, your local landing page stays clean. An AI other than the one that did the implementation puts together a report from the verification results. On success, the FAQ changes are committed and integrated into landing-page, and the plan, report, and state records into the project repository.",
        dialog: [
          { you: "Add the settings for having AI execute work." },
          {
            orchestrator: `I'll add the AI execution settings.
- Details: I'll run npx specdojo init --exec --provider claude --project prj-0001 to add the agent roster (.specdojo/agent-members.yaml) and .specdojo/exec-defaults.yaml.
- Impact: The existing project and register are kept, and this only adds settings files. I'll commit the added settings.
May I proceed?`,
          },
          { you: "Yes, please." },
          {
            you: "The done criteria for the FAQ are that it answers 5 questions that come up often in inquiries, such as pricing, setup time, and support; that you can go to the FAQ from the menu at the top of the page; and that npm run build passes. Once you've written them, have AI execute it.",
          },
          {
            orchestrator: `I'll write the done criteria in the FAQ todo and have AI execute it.
- Details: The done criteria will be answers to the 5 questions, navigation from the menu to the FAQ, and npm run build succeeding, and I'll execute PJR-XXXX with claude-executor and claude-reporter.
- Impact: This updates the project's register ticket and execution records and the deliverables in landing-page, and commits them to their respective integration branches. On success, the item moves to waiting for confirmation (review).
May I proceed?`,
          },
          { you: "Yes, please." },
          {
            orchestrator:
              "It succeeded. The exec(register PJR-XXXX) commits are in both landing-page and the project repository. The item is waiting for confirmation (review).",
          },
        ],
      },
      check: {
        title: "Check it (Check)",
        body: "Read the verification results for each done criterion in the report AI put together, and run landing-page locally to check how the FAQ looks.",
        dialog: [
          { you: "Show me the report." },
          {
            orchestrator:
              "Here are the results for each done criterion. The answers to the 5 questions, navigation from the menu, and npm run build are all satisfied. You can check how it looks with npm --prefix ../landing-page run dev.",
          },
        ],
      },
      improve: {
        title: "Keep it as done and record the next improvement (Action)",
        body: "File the improvement you noticed while checking as the next item, and mark the FAQ item as done. Both are committed to the project repository. The course from filing through execution, checking, and completion stays in the same ledger together with the reasons for the decisions, and you can run the next cycle from step 2. You can also start on the OGP image issue you recorded in the starting steps with the same flow.",
        dialog: [
          {
            you: "The FAQ meets the criteria. But on a smartphone, the answers are long and hard to read. File the improvement as a todo, and mark the FAQ one as done.",
          },
          {
            orchestrator: `I'll file 1 improvement todo and mark the FAQ item as done.
- Details: I'll file “Make the FAQ answers easier to read on smartphones” as a todo, and specify the original FAQ item as the preceding item with depends_on. In the FAQ item, I'll record the conclusion “Added an FAQ section and answered 5 questions that come up often in inquiries”.
- Impact: This updates the register tickets, events, list, and logs in the project's register, and makes 2 commits to develop. The landing page repository is not changed.
May I proceed?`,
          },
          { you: "Yes, please." },
        ],
      },
      guideBefore: "For details on how to proceed, see the ",
      guideLink: "Orchestrator Operation Guide",
      guideAfter: ".",
    },
    command: {
      init: {
        title: "Do the initial setup",
        body: `If you work only with commands, add --yes to skip the questions, and create the project (its ID is prj-0001), the register, the human member roster, and the AI execution settings (--exec) up front. This gives you all the settings you need before filing and exec run. Adding --kata-locale en makes the screens and the kata English. Choose one of the working environments below. ${docsLintNote}`,
      },
      launch: {
        title: "Launch the orchestrator",
        body: "You don't need this when you work with commands (this step is only for working through conversation).",
      },
      fileTodo: {
        title: "File what you want to add to the landing page (Plan)",
        body: "File the work of adding an FAQ section as a todo. Open the register ticket (Markdown) for the PJR-XXXX that is displayed, and add the background.",
      },
      fileIssue: {
        title: "Record what you notice, too, and build the list",
        body: "File the problem you noticed as an issue, and rebuild the list and logs from the register tickets. When you open controls/project-register/generated/pjr-index.md, the items you filed are listed there.",
      },
      connectRepo: {
        title: "Connect the landing page repository",
        body: "Declare the landing page under development (landing-page) in repos in the settings. AI works in a work area created from committed content, so commit the settings and register tickets you have made so far.",
      },
      execute: {
        title: "Write the done criteria and have AI execute it (Do)",
        body: "In the register ticket of the FAQ todo, write the number of questions to answer, navigation from the menu, and npm run build passing as the done criteria, and commit it before executing. The executor works in landing-page, the reporter puts together the report, and only what succeeds is integrated. The exec(register PJR-XXXX) commits go into both landing-page and the project repository.",
      },
      check: {
        title: "Check it (Check)",
        body: "The item moves to waiting for confirmation (review). The plan and report are kept under execution/runs/register/. Read the results for each done criterion in the report, and run landing-page to check the FAQ.",
      },
      improve: {
        title: "Keep it as done and record the next improvement (Action)",
        body: "File the improvement you noticed as a todo, and specify the original FAQ item as the preceding item with --depends-on. Write a conclusion in the FAQ item and mark it as done; you can execute the improvement todo after the FAQ item becomes done. If you add --commit, each is committed to the project repository. Replace PJR-XXXX with the ID of the original FAQ item.",
      },
      referenceBefore:
        "You can also run the CLI directly without using the orchestrator. For the detailed options of each command, see the ",
      referenceLink: "CLI Command Reference",
      referenceAfter: ".",
    },
  },
  nextSteps: {
    heading: "Next steps",
    introduction:
      "Once you are used to filing, move on to the flow of deciding with decision, writing it in specifications, and revising with change-request. The documentation site guides you through the details.",
    links: {
      quickStart: {
        title: "Quick Start Guide",
        body: "In the first 10 minutes, experience filing 1 todo and running 1 item with an agent. Examples of issue and decision are included, too.",
      },
      registerGuide: {
        title: "Register Operation Guide",
        body: "See the 9 types, including epic, how the states of each one progress, and the execution order set by depends_on.",
      },
      commandReference: {
        title: "CLI Command Reference",
        body: "You can look up all the commands and options, starting with register.",
      },
      overviewGuide: {
        title: "Overview Guide",
        body: "Get the whole picture of SpecDojo, from the deliverable catalog and schedule to execution by AI.",
      },
    },
  },
  roadmap: {
    eyebrow: "What you can do now, and beyond",
    heading: "What's next",
    introduction:
      "The register is the entry point for handling records, decisions, and work one item at a time. From there, it goes on to expand into planning and execution with schedule, recurring work with routine + job, and managing the quality of deliverables with kata. The register, schedule, and routine + job, which are available now, are shown here in the flow of the same cycle.",
    matrixLabel: "PDCA matrix showing what's next for SpecDojo",
    availableNow: "Available now",
    partlyAvailable: "Partly available, expanding",
    phaseSeparator: ": ",
    phases: {
      plan: "Record",
      do: "Give it form",
      check: "Keep sharpening (assess)",
      action: "Keep sharpening (finalize and improve)",
    },
    steps: {
      register: [
        "File what you notice",
        "AI executes it",
        "A person checks it",
        "Keep it as done. Fix it if necessary",
      ],
      schedule: [
        "Line up the deliverables to create in a plan",
        "Execute them in order",
        "Assess the quality and check",
        "Finalize and go on to the next iteration",
      ],
      routine: [
        "Decide what is checked, when, and by whom",
        "Execute automatically at the set time",
        "The AI you designated checks it",
        "Take in only what passes, and resume from where it left off",
      ],
    },
    craft: {
      heading: "Sharpening how things are made, too",
      introduction:
        "The PDCA above is the flow for running work. What supports the quality of deliverables within that flow is kata, Waza (technique), and Ryu (approach). The ways of running work (register, schedule, and routine + job) are available now. Referencing and creating kata, grading with grade, and execution by approach are also available now. From here on, we will build up the mechanisms for maintaining deliverables, such as by expanding the kata.",
      items: [
        {
          title: "Kata",
          body: "They bring together rules, how-tos, finished examples, and templates to support the quality of deliverables. They give you clues about what to write, how to create it, and what form to finish it in.",
        },
        {
          title: "Waza",
          body: "It connects recording, execution, and assessment to move work forward. The register, schedule, and routine + job are the ways of running that work.",
        },
        {
          title: "Ryu",
          body: "You choose how to proceed according to the purpose and how well the kata are prepared. You decide how far to rely on kata as clues when creating deliverables.",
        },
      ],
      closing:
        "Not just running the work, but sharpening how things are made, too. Prepare the kata, execute with Waza, and grow deliverables with the Ryu that suits the purpose.",
    },
    cspe: {
      eyebrow: "The field SpecDojo practices",
      heading: "CSpE (Continuous Specification Engineering)",
      definition:
        "Rather than “completing” specifications once, keep maintaining the relationships among needs, decisions, deliverables, and verification as things change. Continuous Specification Engineering (CSpE) is the field of preparing the specifications and designs needed to build and operate a product as a system of deliverables that can reference each other, recording decisions and their reasons, creating the deliverables in line with kata and checking their quality by grading, and continuing to maintain them in step with changes during operation as well. Spec-Dō (the way of specification) is the nickname for this field, and SpecDojo is its dojo.",
      availability:
        "The register, schedule, and routine + job are available now. Referencing and creating kata, grading with grade, and execution by approach are also available now. Not all kata are in place, and expanding the kata is still to come. Availability is updated over time, so check the documentation and release information for the latest scope.",
    },
  },
  closing: {
    heading: "So that someone in the future can understand",
    body: "Even if the developers change. Even if the AI models change. Even if the project goes on for years. So that no one has to investigate from scratch why it was built and why it was decided.",
    debt: "Humanity's greatest debt: comprehension debt. You can start paying it down today, with one small record.",
    signature: "Record, give it form, and keep sharpening it.",
    startAction: "Get started with SpecDojo",
    githubAction: "View on GitHub",
  },
  supplement: {
    eyebrow: "More details",
    heading: "How it differs from other tools",
    planMode: {
      heading: "When to use plan mode and when to use the register",
      introduction:
        "The register is not a tool for finishing one item quickly, but a ledger that keeps the project's decisions and work in a verifiable form and has multiple agents execute the work safely. Plan mode in AI tools complements the register as a draft of the steps.",
      aspectHeader: "Aspect",
      planModeHeader: "Plan in plan mode (draft)",
      registerHeader: "SpecDojo's register (ledger)",
      rows: [
        {
          aspect: "Identification",
          planMode:
            "Random names. Hard to reference from outside the conversation or later",
          register:
            "Permanent IDs in the form PJR-XXXX. Traceable from commit logs and other documents",
        },
        {
          aspect: "Types",
          planMode: "No distinction between types (free-form Markdown)",
          register:
            "9 types (todo, decision, issue, epic, question, risk, change-request, note, handoff) separate the uses and the ways items end",
        },
        {
          aspect: "State transitions",
          planMode: "No state management",
          register:
            "Explicit state transitions (open, in-progress, waiting, review, done, decided, rejected, deferred) and a record of the history",
        },
        {
          aspect: "Connection to execution plans and results",
          planMode:
            "No systematic link to execution plans and results or Git commits",
          register:
            "Linked to the plans and results of specdojo exec and to integration commits, connecting work and verification",
        },
        {
          aspect: "Recording decisions",
          planMode:
            "What was decided and how agreement was reached tend to get buried in conversation logs",
          register:
            "With decision, reliably records who decided, the date of the decision, and the method of approval",
        },
        {
          aspect: "How it is kept",
          planMode: "By default, may disappear after a certain period",
          register:
            "Stays in the repository as register tickets, traceable together with the Git history",
        },
      ],
    },
  },
  toolFit: {
    eyebrow: "Which tool for which trouble?",
    heading: "Connect with your existing tools rather than compete",
    introduction:
      "SpecDojo does not aim to replace other development tools. Choose tools based on the trouble you want to solve now, and combine SpecDojo with them in the role of keeping decisions and reasons. What matters is not unifying the tools, but that what you decided is not lost even when the tools change.",
    situationHeader: "When you want to",
    toolHeader: "What fits",
    relationshipHeader: "Relationship to SpecDojo",
    rows: [
      {
        situation:
          "Discuss issues as a team and share them through notifications",
        tool: "GitHub Issues",
        relationship:
          "Complementary. Use the register at the point where you turn an issue into a todo with done criteria that can be handed to an agent",
      },
      {
        situation: "Decide the steps of the task at hand with AI",
        tool: "Agent plans (plan mode in Claude Code and Codex)",
        relationship:
          "Complementary. The plan is a draft of the steps, and the register is a ledger that keeps decisions and work",
      },
      {
        situation:
          "Quickly build one feature from specification to implementation",
        tool: "Spec Kit (new development), OpenSpec (changes to existing code), Kiro (with approvals inside the IDE)",
        relationship:
          "Used together. SpecDojo is upstream of them: it prepares the needs, specifications, and designs that SDD takes as input, and also covers recording decisions and maintenance during operation",
      },
      {
        situation:
          "Distribute work to many AI agents and run a large amount in parallel",
        tool: "Beads / Gas Town",
        relationship:
          "They are stronger at managing scale and dependencies. The register's part is keeping decisions",
      },
      {
        situation:
          "Keep doubts, decisions, deferrals, and risks together with their reasons, and trace them later",
        tool: "SpecDojo's register",
        relationship: "Available now",
      },
      {
        situation:
          "Reflect what you decided in needs, requirements, and specification documents, and keep maintaining them",
        tool: "SpecDojo (kata and quality assessment)",
        relationship:
          "Referencing and creating kata, grading with grade, and execution by approach are available now. Expanding the kata is still to come",
      },
    ],
    githubIssues: {
      heading: "Connect GitHub Issues and the register",
      strengths:
        "GitHub Issues is suited to team discussion, notifications, and reports from people other than developers. Use the register when you break what was discussed there down to a granularity that an agent can execute.",
      limits:
        "However, because issues are visible to the team and trigger notifications, unsorted doubts and small decisions can be hard to write there. Also, because they have no done criteria, they can be hard to use as they are as instructions to an agent.",
      steps: [
        {
          title: "Discuss and share",
          body: "Talk about issues in GitHub Issues, and share them with the team through notifications.",
        },
        {
          title: "Turn it into a todo",
          body: "Connect them by writing the issue URL in the register ticket, and make it a concrete todo with background and done criteria.",
        },
        {
          title: "Hand it to an agent",
          body: "Create an exec plan from the done criteria, and hand it to the agent that executes it. What you decided is kept together with its reasons.",
        },
      ],
      note: "This is not an automatic integration with GitHub. At present, you connect them by writing the issue URL in the register ticket.",
    },
    sourcesNote:
      "Based on public information about each tool as of October 2026.",
  },
};
