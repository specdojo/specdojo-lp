// 初期設定の手順の説明で、会話とコマンドの両方の最後に添える。
const docsLintNote =
  "登録簿と AI の実行だけなら docs-lint・docs-site は不要です。文書検査や文書サイトが必要な場合だけ、下の任意コマンドで追加します。検査設定の詳細はドキュメント編集ガイドを参照してください。";

// 日本語の辞書。文言の正本であり、キーと配列の件数はこの辞書が決める（型は index.ts の Dictionary）。
export const ja = {
  meta: {
    title:
      "SpecDojo — 人類最大の借金、理解の負債。記して、形にして、磨き続ける。",
    description:
      "SpecDojo は、継続的仕様工学（Continuous Specification Engineering; CSpE）の道場です。判断とその理由を記し、要求・仕様・設計の成果物に形にし、変更に合わせて磨き続けることで、理解の負債を増やさない開発を支えます。",
  },
  startPage: {
    meta: {
      title: "SpecDojo の始め方 — 5 つの手順で始めて、4 つの手順で回す",
      description:
        "開発中のランディングページを例に、SpecDojo の導入から、会話での起票、AI による実行、確認、次の改善の記録までを、上から順に試せます。",
    },
  },
  comparePage: {
    meta: {
      title: "SpecDojo とほかの道具との違い",
      description:
        "Claude Code や Codex の plan モード、GitHub Issues、Spec Kit・OpenSpec・Kiro などと SpecDojo の違いと、組み合わせ方をまとめました。",
    },
  },
  header: {
    docs: "ドキュメント",
    // 切り替え先の言語の名前。
    switchLanguage: "English",
  },
  footer: {
    docs: "ドキュメントサイト",
  },
  hero: {
    eyebrow: "はじめよう、Spec道（仕様道）",
    // 見出しは折り返す位置を決めるため、2 つの句に分ける。titleSeparator は句の間に置く文字。
    titleLead: "人類最大の借金、",
    titleSeparator: "",
    titleMain: "理解の負債",
    question:
      "AI は、つくる速度を変えた。では、私たちは理解し続けられるだろうか。",
    background:
      "人は、つくり、決め、変え続けます。しかし、何のためにつくったのか、なぜその選択をしたのか、どんな前提があったのかは、時間とともに失われていきます。AI で成果物をつくる速度が上がるほど、その背景を理解し、説明し、引き継ぐことが大切になります。",
    introduction:
      "SpecDojo は、継続的仕様工学（Continuous Specification Engineering; CSpE）の道場です。Spec道（仕様道）は、この分野の愛称です。仕様を継続して保つこの分野の実践を通して、理解の負債を増やさない開発を支えます。",
    signature: "記して、形にして、磨き続ける。",
    startAction: "5 つの手順で始める",
    runAction: "4 つの手順で回す",
    quickStartAction: "Quick Start を読む",
    metaphorNote:
      "「人類最大の借金」は、問題の大きさを伝えるための比喩です。負債の額などを実証的に比べた主張ではありません。",
    mascotAlt:
      "道着を着たカワウソが、筆で書き、SPEC の板を削り出し、磨き上げる 3 コマ",
  },
  problems: {
    // 理解の負債の定義は indie の文案（2026-11-28）による。
    // 正本は prj-0001 の PJR-6V26 で specdojo-philosophy に置くため、確定したらそれに合わせる。
    debt: {
      heading: "理解の負債とは",
      definition:
        "理解の負債（Comprehension Debt）とは、つくったものや決めたことの背景・意図・前提を、共有・記録・更新しきれないことで、将来の理解・変更・引き継ぎに余計な労力がかかる状態です。",
      symptoms: [
        {
          title: "なぜ決めたのか分からない",
          body: "選択肢や判断の理由が、会議やチャットの中に埋もれている。",
        },
        {
          title: "何が正しい仕様なのか分からない",
          body: "文書、実装、運用が少しずつ食い違っている。",
        },
        {
          title: "誰かがいないと進まない",
          body: "知識が一人に集まり、引き継ぎのたびに調べ直している。",
        },
        {
          title: "AI がつくったものを説明できない",
          body: "成果物は増えても、何を確かめ、何を採用したかが追えない。",
        },
      ],
      summary:
        "理解の負債は、単なる文書の不足ではありません。判断の経緯と成果物のつながりが失われることが問題です。",
    },
    speed: {
      heading: "速くつくるだけでは、未来に残らない",
      need: "AI に頼めば、コードも文書も、以前より速く形になります。しかし、速くつくることと、理解できる状態を保つことは別です。必要なのは文書の量を増やすことではなく、何を目指し、なぜ決め、何をつくり、どう確かめたかを、後からたどれるようにすることです。",
      approach:
        "SpecDojo は、会話の中で生まれた気づきや判断を記録し、成果物と実行につなぎ、変更が起きたときも更新できるようにします。",
    },
    answer: {
      eyebrow: "SpecDojo の答え",
      heading: "記して、形にして、磨き続ける。",
      steps: [
        {
          verb: "記して",
          title: "判断を、未来に残す",
          body: "気づき、問い、問題、選択肢、決定、作業を、register（登録簿）に 1 件ずつ記します。何をするかだけでなく、なぜするか、どうなれば完了かも残します。",
        },
        {
          verb: "形にして",
          title: "意図を、成果物につなぐ",
          body: "登録した項目を、要求・要件・仕様・設計・実装などの成果物につなぎます。AI に作業を任せるときも、目的と完了条件を渡し、計画・実行・結果を追える形にします。",
        },
        {
          verb: "磨き続ける",
          title: "変化しても、理解を失わない",
          body: "成果物を確かめ、判断と結果を記録し、改善点を次の作業につなぎます。仕様書を一度書いて終わりにせず、変化に合わせて育てます。",
        },
      ],
      closing: "一度きりの文書化から、継続的な理解の維持へ。",
    },
  },
  registerTypes: {
    eyebrow: "register の考え方",
    heading: "小さな記録から始められる",
    lead: "最初から大量の仕様書をつくる必要はありません。まずは、目の前の 1 件を記録するところから始めます。",
    introduction:
      "register（登録簿）は、プロジェクトで起きたことを 1 件ずつ起票して記録を集める台帳です。種類は 9 つあります。まずは todo から始め、慣れたら decision と issue を使いましょう。",
    cycleLabel: "register の 1 周",
    cycle: "記して（P）→ 形にして（D）→ 磨き続ける（C・A）",
    // 各説明は pjr-rulebook の item_type 別終端基準と登録簿運用ガイドの種類の表に合わせる。
    types: {
      todo: {
        title: "やること",
        body: "実施が決まっている作業を、完了条件とやった結果とともに記録します。まずはここから始めます。",
      },
      decision: {
        title: "選択肢から方針を決める",
        body: "検討した選択肢、決めたこと、決めた理由と影響を記録します。",
      },
      issue: {
        title: "解決すべき問題",
        body: "すでに起きている問題を、解決の内容と確認の結果まで記録します。",
      },
      epic: {
        title: "track ごとの仕事をまとめる",
        body: "具体的な作業は子 todo に分け、epic 自体は実行しません。子項目と schedule を確かめ、人が完了を判断します。",
      },
      question: {
        title: "判断を保留し、後で決める",
        body: "回答や確認が必要なことを残し、回答が出たら記録します。",
      },
      risk: {
        title: "将来の不確実性",
        body: "まだ起きていない懸念を、消えるか対応を終えるまで追います。",
      },
      "change-request": {
        title: "合意済みの範囲の変更要求",
        body: "成果物・仕様・計画への変更の要望を、反映と確認まで追います。",
      },
      note: {
        title: "記録として残す",
        body: "観測や分析を残します。open のまま新しい事実を書き足せます。使い終わったら結論を書いて閉じられ（done）、必要なら開き直せます。",
      },
      handoff: {
        title: "セッション・LLM の切り替えの引き継ぎ",
        body: "セッションや LLM を切り替えるときに、進行中のことと注意点を残します。次のセッションが読んで受け取ったら閉じます。",
      },
    },
    moreTypes: "ほかの 6 つの種類を見る",
    ticketNotes: [
      "起票すると、1 件ごとに個票（Markdown）ができます。個票が記録の正本です。",
      "一覧は個票から生成されます。順番のある todo は depends_on（CLI の --depends-on）でつなぎ、先行項目が done / decided になるまで後続の実行を止めます。",
      "個票はただの Markdown なので、SpecDojo がなくても読め、Git で履歴を追えます。",
    ],
    closing: "会話は流れても、判断は残せる。",
  },
  // 答えは supplement・toolFit・getStarted に書いてある内容だけから作る。
  faq: {
    heading: "よくある質問",
    // 答えと「詳しく」のリンクの間に置く文字。
    linkSeparator: "",
    detailsLink: "詳しく",
    compareLink: "ほかの道具との違いをまとめて見る",
    items: {
      planMode: {
        question: "Claude Code や Codex の plan モードと何が違うの？",
        answer:
          "plan モードの plan は目の前の段取りの下書きで、種別や状態の管理がなく、既定では一定期間で消えることがあります。register は恒久的な ID・9 つの種別・状態遷移を持ち、リポジトリに残る台帳で、plan モードと補い合います。",
      },
      githubIssues: {
        question: "GitHub Issues と何が違うの？",
        answer:
          "GitHub Issues はチームでの議論・通知・開発者以外からの報告に向いています。register は、そこで話した内容を完了条件つきの todo にして agent に渡すところで使い、issue の URL を個票に書いてつなぎます。",
      },
      specTools: {
        question: "Spec Kit・OpenSpec・Kiro などと何が違うの？",
        answer:
          "これらは 1 つの機能を仕様から実装まで素早く作る道具で、SpecDojo とは併用します。SpecDojo はその上流で、SDD が入力とする要求・仕様・設計を整え、判断の記録と運用中の維持まで扱います。",
      },
      existingProject: {
        question: "開発中のプロジェクトにも後から入れられる？",
        answer:
          "入れられます。始め方の例では、すでに開発を進めている LP のリポジトリとは別に記録用のリポジトリを作って SpecDojo を入れ、設定の repos で LP のリポジトリをつなぎます。",
      },
      withoutAgent: {
        question: "AI エージェントがなくても使える？",
        answer:
          "使えます。起票や一覧づくりは CLI を直接実行して進められます。Claude Code などは、会話で進める場合と AI に実行させる場合に必要です。",
      },
    },
  },
  collaboration: {
    heading: "人が理解し、AI が実行する",
    introduction:
      "SpecDojo では、AI を単なるコード生成器ではなく、記録・実行・確認を支える協働者として使います。AI に任せることと、人が理解を手放すことは同じではありません。",
    steps: [
      {
        title: "人が目的を伝える",
        body: "何を実現したいか、何に困っているかを話します。",
      },
      {
        title: "AI と整理する",
        body: "問い・判断・作業を register に残します。",
      },
      {
        title: "AI が作業を進める",
        body: "完了条件に沿って成果物を更新し、計画と結果を記録します。",
      },
      {
        title: "人が確かめる",
        body: "結果を検証し、必要なら改善点を次の登録項目にします。",
      },
    ],
    summary: "AI がつくる。人が理解する。判断と成果を、次につなぐ。",
    note: "実行・検証・承認の具体的な機能と自動化の範囲は、使う版や設定によって異なります。",
  },
  // トップページの始め方。手順の全体は getStarted に書く。
  startSummary: {
    install: {
      title: "入れて、起動する",
      body: "Git と npm の初期設定を済ませた、記録用のリポジトリで実行します。",
      note: "npm run orch:opus は Claude Code を使います。手順のページには、Dev Container（推奨）で始める方法、ほかの AI を使う方法、リポジトリの用意のしかたがあります。",
    },
    talk: {
      title: "あとは、やりたいことを伝える",
    },
    stepsAction: "手順を見る",
  },
  getStarted: {
    eyebrow: "はじめよう",
    lead: "小さな 1 件から、理解の負債を減らす第一歩を。",
    firstItem:
      "まずは todo を 1 つ記録します。そこから decision や issue を加え、必要になったら AI による実行と確認につなぎます。",
    heading: "5 つの手順で始めて、4 つの手順で回す",
    introduction:
      "導入したら、あとはやりたいことを会話で伝えるだけです。開発中のランディングページ（LP）を例に、加えたいことを起票し、AI に実行させ、確かめて次の改善を記すまでを、上から順に試します。",
    approvalNote:
      "オーケストレーターは、状態を変える操作を承認を得てから実行します。push は決まった範囲のブランチに限り、main への push や破壊的な操作は行いません。",
    prerequisites: {
      heading: "始める前に用意するもの",
      items: [
        {
          title: "Node.js 22.17 以上",
          body: "SpecDojo の CLI は npm で導入します。Git も使える状態にしておきます。",
        },
        {
          title: "Claude Code の導入とログイン",
          body: "会話で進める場合と、AI に実行させる場合に必要です。npm run orch:opus は specdojo orchestrator launch --provider claude を経由して claude を起動します。ほかの provider を選ぶ場合は、その CLI を用意します。",
        },
        {
          title: "Dev Container で始める場合: Docker と Dev Container CLI",
          body: "Docker を起動し、npm install -g @devcontainers/cli で Dev Container CLI を入れておきます。Windows では WSL 2 の端末を使います。Claude Code はコンテナの中にも入り、ログインはコンテナの中で行います。",
        },
      ],
    },
    // リンクを含む文は、リンクの前・リンク・リンクの後に分ける。
    layout: {
      caption: "SpecDojo を別リポジトリで使うときの構成",
      productComment: "開発中の LP（プロダクト）",
      recordsComment: "SpecDojo の記録",
      worktreesComment: "exec の作業領域",
      registerOnlyBefore: "register だけなら、まずは ",
      registerOnlyAfter: " だけで始められます。",
      worktrees:
        "worktree は、exec でタスクごとの作業を隔離するときに作られます。",
      referenceBefore: "配置の考え方と詳しい構成は",
      referenceLink: "ディレクトリレイアウトリファレンス",
      referenceAfter: "を参照してください。",
    },
    tabs: {
      label: "始め方",
      conversation: "会話で始める",
      command: "コマンドで始める（参考）",
    },
    // 初期設定の手順の中で選ぶ、作業する環境。
    environments: {
      label: "作業する環境",
      local: {
        tab: "手元の端末",
        body: "いま使っている端末で、そのまま実行します。",
      },
      devcontainer: {
        tab: "Dev Container（推奨）",
        body: "必要な道具の入ったコンテナを作り、その中の tmux で作業します。コンテナがまだ無ければ、最後の bash のコマンドが作ってから tmux に入ります。初回は時間がかかります。次の手順からは、この tmux の中で実行します。",
        hostComment: "手元の端末で実行する",
        gitComment:
          "初回だけ: tmux の中で Git の名前とメールアドレスを設定する",
        loginComment:
          "初回だけ: tmux の中で Claude Code を起動し、ログインする",
        notes: [
          "Git の名前とメールアドレスは、手元の端末とは別に、コンテナの中でも設定します。無いと、最初の commit で止まります。",
          "コンテナを作ると .devcontainer/devcontainer-lock.json ができます。コンテナに入れる道具の版をそろえるファイルなので、次の手順でプロジェクトの設定と一緒に commit します。",
          "端末を閉じても作業は続きます。同じ bash のコマンドで、元の画面に戻れます。",
          "ローカル LLM・定期実行も使う場合は、init に --devcontainer-preset full を付けます。",
        ],
        guideBefore: "準備と、うまくいかないときの対処は",
        guideLink: "環境の準備ガイド",
        guideAfter: "を参照してください。",
      },
    },
    startGroup: "5 つの手順で始める",
    runGroup: "4 つの手順で回す",
    speakers: {
      you: "あなた",
      orchestrator: "オーケストレーター",
    },
    // コマンドの例の中で、利用者が決める文とコメント。
    // 題と結論は、下の会話の中の文と同じにする。
    examples: {
      projectName: "LP サイト改善プロジェクト",
      faqTitle: "LP によくある質問（FAQ）の節を加える",
      ogpTitle: "SNS で共有したときに表示される画像（OGP）がない",
      mobileFaqTitle: "FAQ の回答をスマートフォンで読みやすくする",
      faqConclusion: "FAQ の節を加え、問い合わせの多い 5 つの質問に答えた",
      initCommitMessage: "chore: SpecDojo を導入する",
      projectCommitMessage: "chore: プロジェクト prj-0001 を加える",
      connectCommitMessage: "chore: landing-page をつなぎ、起票した項目を残す",
      docsLintComment: "任意: SpecDojo 文書向けの検査を追加する場合",
      docsSiteComment: "任意: 文書サイトを作る場合",
      reposComment:
        ".specdojo/specdojo.config.json の projects.prj-0001 に追加する",
    },
    providers: {
      providerHeader: "provider",
      launchHeader: "起動",
      rows: [
        {
          provider: "claude（Claude Code）",
          script: "npm run orch:opus（orch:sonnet も追加されます）",
        },
        { provider: "opencode", script: "npm run orch:opencode" },
        {
          provider: "codex",
          script: "npm run orch:sol（orch:luna も追加されます）",
        },
        {
          provider: "antigravity",
          script: "npm run orch:agy（orch:agy-neon も追加されます）",
        },
        { provider: "copilot", script: "npm run orch:copilot" },
      ],
    },
    // 会話とコマンドの両方で使う手順。
    install: {
      title: "SpecDojo を導入する",
      body: "ここでは、すでに開発を進めているランディングページ（LP）のリポジトリ landing-page に、SpecDojo を後から加える例で進めます。landing-page は npm で開発していて、npm run dev で表示を確かめ、npm run build でビルドできるものとします。landing-page とは別に、記録を置くプロジェクト用のリポジトリを作り、SpecDojo を開発用の依存として入れます。",
    },
    // 「始める」の会話例は specdojo の README「会話で操作する」に合わせる。
    // 会話の発言は、話者をキーにして書く。
    conversation: {
      init: {
        title: "初期設定する",
        body: `対話式の init は、言語・provider（使う AI）・ニックネームの 3 問だけを聞きます。選んだ言語は、その後の画面・型・CLI が書く文に使われます。オーケストレーターの本文・skill・起動 script と、空の projects が作られます。ニックネームは Git 管理外の手元設定に保存されます。作られたファイルは、共通の土台として自分で main に commit します。プロジェクト（ID は prj-0001）・登録簿・人の名簿は、次の手順でオーケストレーターを起動したあと、会話で作ります。AI の実行設定（exec）と Git hook は、必要になったときに足せます。作業する環境は、下のどちらかを選びます。Dev Container は後から足すこともできます。${docsLintNote}`,
      },
      launch: {
        title: "オーケストレーターを起動する",
        body: "SpecDojo には、会話を CLI の操作に置き換えてくれる対話型オーケストレーターが入っています。初期設定で追加された script で起動し、起動後の会話でプロジェクトと、その記録を集める統合ブランチ project/prj-0001/develop を作ります。オーケストレーターは main に commit しません。ほかの provider を選んだ場合は、次の script で起動します。",
        dialog: [
          {
            you: "このリポジトリで、LP サイト改善プロジェクトを始めたい。プロジェクトを作って。",
          },
          {
            orchestrator: `プロジェクトを作ります。
・中身: config init --project prj-0001 --name "LP サイト改善プロジェクト" を実行し、プロジェクトの設定・登録簿・人の名簿を作ります。
・影響: 設定ファイルと登録簿のファイルを新しく作ります。この時点では commit しません。
よろしいですか？`,
          },
          { you: "お願いします。" },
          {
            orchestrator: `プロジェクトを作りました。続けて、統合ブランチを作ります。
・中身: main から project/prj-0001/develop を作って切り替え、プロジェクトの設定をそこへ commit します。
・影響: これからの記録と作業の結果は、このブランチに集まります。main には commit しません。
よろしいですか？`,
          },
          { you: "お願いします。" },
        ],
      },
      fileTodo: {
        title: "LP に加えたいことを起票する（Plan）",
        body: "やりたいことを、そのまま伝えます。オーケストレーターがコマンドに置き換え、実行する前に内容を見せて確認を求めます。",
        dialog: [
          {
            you: "問い合わせで同じ質問が続いている。LP によくある質問の節を加えたいので、todo として起票して。",
          },
          {
            orchestrator: `todo を 1 件起票します。
・中身: 種類は todo、タイトルは「LP によくある質問（FAQ）の節を加える」です。
・影響: プロジェクトの登録簿に個票とイベントを作成し、project/prj-0001/develop へ commit します。
よろしいですか？`,
          },
          { you: "お願いします。" },
        ],
      },
      fileIssue: {
        title: "気づいたことも記して、一覧を作る",
        body: "作業だけでなく、気づいた問題（issue）や決めたいこと（decision）も、思いついたときに起票できます。起票した項目は個票（Markdown）として保存され、一覧にまとまります。「今の状況は？」と聞けば、状況の確認もできます。",
        dialog: [
          {
            you: "そういえば、SNS で共有したときの画像もない。issue として記録して、一覧を作って。",
          },
          {
            orchestrator: `issue を 1 件起票し、登録簿の一覧を作ります。
・中身: 種類は issue、タイトルは「SNS で共有したときに表示される画像（OGP）がない」です。
・影響: プロジェクトの登録簿に個票とイベントを作成し、project/prj-0001/develop へ commit します。一覧とログも更新します。
よろしいですか？`,
          },
          { you: "お願いします。" },
        ],
      },
      connectRepo: {
        title: "LP のリポジトリをつなぐ",
        body: "開発中の LP（landing-page）を、設定の repos に宣言します。宣言したリポジトリだけを、AI が読み書きできます。追加したらオーケストレーターを起動し直します。AI の作業は commit 済みの内容から作る作業領域で行うため、設定の変更も commit します。",
        dialog: [
          {
            you: "LP のリポジトリ ../landing-page を、このプロジェクトにつないで。",
          },
          {
            orchestrator: `LP のリポジトリをプロジェクトにつなぎます。
・中身: specdojo.config.json の repos に、名前 landing-page、パス ../landing-page、統合先 main として追加します。
・影響: プロジェクトの設定ファイルを更新し、project/prj-0001/develop へ commit します。LP のリポジトリ自体は変更しません。
よろしいですか？`,
          },
          { you: "お願いします。" },
        ],
      },
      execute: {
        title: "完了条件を書いて、AI に実行させる（Do）",
        body: "完了条件が、そのまま AI への指示になります。作業はタスクごとの作業領域（git worktree）で行うので、失敗しても手元の LP は汚れません。実装した AI とは別の AI が検証の結果から報告をまとめます。成功すると、landing-page には FAQ の変更が、プロジェクトのリポジトリには計画・報告・状態の記録が、それぞれ commit されて統合されます。",
        dialog: [
          { you: "AI に実行させる設定を足して。" },
          {
            orchestrator: `AI の実行設定を足します。
・中身: npx specdojo init --exec --provider claude --project prj-0001 を実行し、agent の名簿（.specdojo/agent-members.yaml）と .specdojo/exec-defaults.yaml を足します。
・影響: 既にあるプロジェクトと登録簿は残し、設定ファイルを追加するだけです。足した設定は commit します。
よろしいですか？`,
          },
          { you: "お願いします。" },
          {
            you: "FAQ の完了条件は、料金・導入期間・サポートなど問い合わせの多い 5 つの質問に答えていること、ページ上部のメニューから FAQ へ移動できること、npm run build が通ること。書けたら AI に実行させて。",
          },
          {
            orchestrator: `FAQ の todo に完了条件を書き、AI に実行させます。
・中身: 5 つの質問への回答、メニューから FAQ への移動、npm run build の成功を完了条件にし、PJR-XXXX を claude-executor と claude-reporter で実行します。
・影響: プロジェクトの個票と実行記録、landing-page の成果物を更新して、それぞれの統合先へ commit します。成功すると項目は確認待ち（review）になります。
よろしいですか？`,
          },
          { you: "お願いします。" },
          {
            orchestrator:
              "成功しました。landing-page とプロジェクトのリポジトリの両方に、exec(register PJR-XXXX) の commit が入っています。項目は確認待ち（review）です。",
          },
        ],
      },
      check: {
        title: "確かめる（Check）",
        body: "AI がまとめた報告で完了条件ごとの検証結果を読み、landing-page を手元で動かして FAQ の表示を確かめます。Dev Container から外に公開しているのは 5173 番だけです。Astro や Vite なら npm --prefix ../landing-page run dev -- --host --port 5173 で動かし、http://localhost:5173 を開きます。",
        dialog: [
          { you: "報告を見せて。" },
          {
            orchestrator:
              "完了条件ごとの結果です。5 つの質問への回答、メニューからの移動、npm run build のいずれも満たしています。表示は npm --prefix ../landing-page run dev で確かめられます。",
          },
        ],
      },
      improve: {
        title: "完了として残し、次の改善を記す（Action）",
        body: "確かめて気づいた改善点を次の項目として起票し、FAQ の項目は完了にします。どちらもプロジェクトのリポジトリに commit されます。起票から実行、確認、完了までの経過は、決めた理由と一緒に同じ台帳に残り、次の周回は手順 2 から回せます。始める手順で記録した OGP 画像の issue も、同じ流れで取りかかれます。",
        dialog: [
          {
            you: "FAQ は条件どおり。ただ、スマートフォンだと回答が長くて読みにくい。改善を todo として起票して、FAQ のほうは完了にして。",
          },
          {
            orchestrator: `改善の todo を 1 件起票し、FAQ の項目を完了にします。
・中身: 「FAQ の回答をスマートフォンで読みやすくする」を todo として起票し、depends_on で元の FAQ の項目を先行に指定します。FAQ の項目には「FAQ の節を加え、問い合わせの多い 5 つの質問に答えた」と結論を記録します。
・影響: プロジェクトの登録簿の個票・イベント・一覧・ログを更新し、統合ブランチ project/prj-0001/develop へ 2 件 commit します。LP のリポジトリは変更しません。
よろしいですか？`,
          },
          { you: "お願いします。" },
        ],
      },
      guideBefore: "詳しい進め方は",
      guideLink: "オーケストレーター運用ガイド",
      guideAfter: "を参照してください。",
    },
    command: {
      init: {
        title: "初期設定する",
        body: `init の 3 つの質問（言語・provider・ニックネーム）に答え、作られたファイルを共通の土台として main に commit します。provider には claude と答えます。作業する環境は、下のどちらかを選びます。${docsLintNote}`,
      },
      launch: {
        title: "プロジェクトと統合ブランチを作る",
        body: "記録を集める統合ブランチ project/prj-0001/develop を main から作って切り替え、その上にプロジェクト（ID は prj-0001）・登録簿・人の名簿と、AI の実行設定（--exec）を作ります。これで、起票と exec run の前に必要な設定がそろいます。オーケストレーターの起動は要りません。",
      },
      fileTodo: {
        title: "LP に加えたいことを起票する（Plan）",
        body: "FAQ の節を加える作業を todo として起票します。表示された PJR-XXXX の個票（Markdown）を開き、背景を書き足します。",
      },
      fileIssue: {
        title: "気づいたことも記して、一覧を作る",
        body: "気づいた問題を issue として起票し、個票から一覧とログを作り直します。controls/project-register/generated/pjr-index.md を開くと、起票した項目が並んでいます。",
      },
      connectRepo: {
        title: "LP のリポジトリをつなぐ",
        body: "設定の repos に開発中の LP（landing-page）を宣言します。AI の作業は commit 済みの内容から作る作業領域で行うため、ここまでの設定と個票を commit します。",
      },
      execute: {
        title: "完了条件を書いて、AI に実行させる（Do）",
        body: "FAQ の todo の個票に、答える質問の数、メニューからの移動、npm run build が通ることを完了条件として書き、commit してから実行します。executor が landing-page で作業し、reporter が報告をまとめ、成功したものだけが統合されます。landing-page とプロジェクトのリポジトリの両方に、exec(register PJR-XXXX) の commit が入ります。",
      },
      check: {
        title: "確かめる（Check）",
        body: "項目は確認待ち（review）になります。計画と報告は execution/runs/register/ 配下に残ります。報告で完了条件ごとの結果を読み、landing-page を動かして FAQ を確かめます。Dev Container から外に公開しているのは 5173 番だけです。Astro や Vite なら、下のコマンドの後ろに -- --host --port 5173 を付けて動かし、http://localhost:5173 を開きます。",
      },
      improve: {
        title: "完了として残し、次の改善を記す（Action）",
        body: "気づいた改善点を todo として起票し、--depends-on で元の FAQ の項目を先行に指定します。FAQ の項目は結論を書いて完了にし、done になってから改善 todo を実行できます。--commit を付けると、プロジェクトのリポジトリにそれぞれ commit されます。PJR-XXXX は元の FAQ の項目の ID に置き換えます。",
      },
      referenceBefore:
        "オーケストレーターを使わずに、CLI を直接実行することもできます。各コマンドの詳しいオプションは",
      referenceLink: "CLI コマンドリファレンス",
      referenceAfter: "を参照してください。",
    },
  },
  nextSteps: {
    heading: "次の一歩",
    introduction:
      "起票に慣れたら、decision で決め、仕様書に書き、change-request で直す流れへ進みましょう。詳しくはドキュメントサイトで案内しています。",
    links: {
      quickStart: {
        title: "Quick Start ガイド",
        body: "最初の 10 分で、todo を 1 件起票し、agent に 1 件流すところまでを体験します。issue や decision の例も載っています。",
      },
      registerGuide: {
        title: "登録簿運用ガイド",
        body: "epic を含む 9 つの種類と、それぞれの状態の進め方、depends_on による実行順序を確認します。",
      },
      commandReference: {
        title: "CLI コマンドリファレンス",
        body: "register をはじめ、すべてのコマンドとオプションを調べられます。",
      },
      overviewGuide: {
        title: "全体概要ガイド",
        body: "成果物カタログ、schedule、AI による実行まで、SpecDojo の全体像をつかみます。",
      },
    },
  },
  roadmap: {
    eyebrow: "今できること、その先へ",
    heading: "これから",
    now: {
      title: "いま使える",
      body: "register で 1 件ずつの記録・判断・作業を扱い、schedule で計画に沿って、routine + job で決まった時刻に、仕事を回せます。型（kata）の参照・作成、grade による評定、approach による実行も使えます。",
    },
    next: {
      title: "広げていくこと",
      body: "型の拡充など、成果物を保つ仕組みを整えていきます。すべての型がそろっているわけではありません。最新の範囲は、ドキュメントとリリース情報で確かめてください。",
    },
    links: {
      overview: "SpecDojo の全体像",
      ryu: "目的に合わせた進め方（流）",
      cspe: "CSpE（継続的仕様工学）の考え方",
    },
  },
  closing: {
    heading: "未来の誰かが、理解できるように",
    body: "開発者が変わっても。AI のモデルが変わっても。プロジェクトが何年も続いても。なぜつくったのか、なぜ決めたのかを、ゼロから調べ直さなくていいように。",
    debt: "人類最大の借金、理解の負債。その返済は、今日の小さな記録から始められます。",
    signature: "記して、形にして、磨き続ける。",
    startAction: "SpecDojo を始める",
    githubAction: "GitHub で見る",
  },
  supplement: {
    heading: "ほかの道具との違い",
    planMode: {
      heading: "plan モードと register の使い分け",
      introduction:
        "register は、1 件を早く仕上げる道具ではなく、プロジェクトの判断と作業を検証できる形で残し、複数の agent に安全に実行させる台帳です。AI ツールの plan モードは段取りの下書きとして、register と補い合います。",
      aspectHeader: "観点",
      planModeHeader: "plan モードの plan（下書き）",
      registerHeader: "SpecDojo の register（台帳）",
      rows: [
        {
          aspect: "識別",
          planMode: "ランダムな名前。会話の外や後からの参照は難しい",
          register:
            "PJR-XXXX の恒久的な ID。コミットログや他の文書から追跡可能",
        },
        {
          aspect: "種類",
          planMode: "種別の区別なし（Markdown の自由記述）",
          register:
            "9 つの種別（todo・decision・issue・epic・question・risk・change-request・note・handoff）で用途と終わり方を分ける",
        },
        {
          aspect: "状態の遷移",
          planMode: "状態管理なし",
          register:
            "明示的な状態遷移（open・in-progress・waiting・review・done・decided・rejected・deferred）と履歴の記録",
        },
        {
          aspect: "実行の plan・result とのつながり",
          planMode: "実行の plan・result や Git コミットとの体系的な紐付けなし",
          register:
            "specdojo exec の plan・result や統合コミットと紐付いて作業と検証がつながる",
        },
        {
          aspect: "決定の記録",
          planMode: "決定内容や合意の経緯が会話ログに埋もれやすい",
          register:
            "decision により決めた人・決めた日・承認の方式を確実に記録する",
        },
        {
          aspect: "残り方",
          planMode: "既定では一定期間で消えうる",
          register: "個票としてリポジトリの中に残り、Git の履歴とともに追える",
        },
      ],
    },
  },
  toolFit: {
    eyebrow: "何に困ったら、何を使う？",
    heading: "既存の道具と、競うよりつなぐ",
    introduction:
      "SpecDojo は、ほかの開発ツールを置き換えることを目指していません。いま解きたい困りごとから道具を選び、SpecDojo は判断と理由を残す役割で組み合わせます。大切なのはツールを統一することではなく、ツールが変わっても、何を決めたかが失われないことです。",
    situationHeader: "こんなときは",
    toolHeader: "向いているもの",
    relationshipHeader: "SpecDojo との関係",
    rows: [
      {
        situation: "チームで課題を議論し、通知で共有したい",
        tool: "GitHub Issues",
        relationship:
          "補完。issue を、agent に渡せる完了条件つきの todo へ落とすところで register を使う",
      },
      {
        situation: "目の前のタスクの段取りを AI と決めたい",
        tool: "agent の plan（Claude Code・Codex の plan mode）",
        relationship:
          "補完。plan は段取りの下書き、register は判断と作業を残す台帳",
      },
      {
        situation: "1 つの機能を仕様から実装まで素早く作りたい",
        tool: "Spec Kit（新規開発）、OpenSpec（既存コードへの変更）、Kiro（IDE の中で承認しながら）",
        // 正本は specdojo-philosophy の「近い概念との関係」の SDD の行（上流・併用）。
        relationship:
          "併用。SpecDojo はその上流で、SDD が入力とする要求・仕様・設計を整え、判断の記録と運用中の維持まで扱う",
      },
      {
        situation: "多数の AI agent に作業を配り、並行して大量に回したい",
        tool: "Beads / Gas Town",
        relationship:
          "規模と依存関係の管理はあちらが強い。register は判断を残す側",
      },
      {
        situation: "迷い・判断・保留・リスクを、理由ごと残してあとでたどりたい",
        tool: "SpecDojo の register",
        relationship: "いま使える",
      },
      {
        situation: "決めたことを要求・要件・仕様の文書に反映し、保ち続けたい",
        tool: "SpecDojo（型と品質評価）",
        relationship:
          "型の参照・作成、grade による評定、approach による実行はいま使える。型の拡充はこれから",
      },
    ],
    githubIssues: {
      heading: "GitHub Issues と register をつなぐ",
      strengths:
        "GitHub Issues はチームでの議論、通知、開発者以外からの報告に向いています。そこで話した内容を agent が実行できる粒度にするとき、register を使います。",
      limits:
        "ただし、チームに公開・通知されるため、未整理の迷いや小さな判断は書きにくい面があります。また、完了条件がないため、そのままでは agent への指示になりにくい面もあります。",
      steps: [
        {
          title: "議論して共有する",
          body: "GitHub Issues で課題を話し合い、通知を使ってチームに共有します。",
        },
        {
          title: "todo に落とす",
          body: "issue の URL を個票に書いてつなぎ、背景と完了条件のある具体的な todo にします。",
        },
        {
          title: "agent に渡す",
          body: "完了条件から exec plan を作り、実行する agent に渡します。決めたことは理由ごと残ります。",
        },
      ],
      note: "GitHub との自動連携ではありません。現時点では、issue の URL を個票に書いてつなぐ形です。",
    },
    sourcesNote: "2026 年 10 月時点の各ツールの公開情報による。",
  },
} as const;
