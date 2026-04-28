const BADGES = [
  { id: 'first_step',    emoji: '🌱', name: 'First Step',      desc: 'Complete your first lesson' },
  { id: 'quiz_ace',      emoji: '⭐', name: 'Quiz Ace',        desc: 'Score 100% on any quiz' },
  { id: 'trio',          emoji: '🎯', name: "Three's Company", desc: 'Complete 3 lessons' },
  { id: 'week_warrior',  emoji: '🔥', name: 'Week Warrior',    desc: 'Keep a 7-day streak' },
  { id: 'halfway',       emoji: '🚀', name: 'Halfway There',   desc: 'Complete 7 lessons' },
  { id: 'speedster',     emoji: '⚡', name: 'Speed Reader',    desc: 'Finish a lesson in under 12 minutes' },
  { id: 'triple_ace',   emoji: '💎', name: 'Triple Ace',      desc: 'Score 100% on 3 different quizzes' },
  { id: 'claude_expert', emoji: '🏆', name: 'Claude Expert',   desc: 'Complete all 14 lessons' },
];

const LESSONS = [
  // ─────────────────────────── DAY 1 ───────────────────────────
  {
    id: 1,
    title: 'What is Claude?',
    module: 'Module 1 · Introduction',
    emoji: '🤖',
    estimatedMinutes: 30,
    content: `
<h2>Meet Claude</h2>
<p>Claude is an AI assistant created by <strong>Anthropic</strong>, a safety-focused AI company founded in 2021. It is a large language model (LLM) — meaning it has been trained on vast amounts of text and can understand and generate human language at a remarkably high level.</p>
<p>Unlike a search engine that retrieves existing pages, Claude <em>generates</em> responses by predicting the most useful continuation of a conversation. It can write code, explain complex topics, brainstorm ideas, analyse documents, and much more — all through natural conversation.</p>

<h2>Who Made Claude?</h2>
<p>Anthropic was co-founded by <strong>Dario Amodei</strong> (CEO) and <strong>Daniela Amodei</strong> (President), along with several colleagues who had previously worked on AI research. The company's central mission is the responsible development and maintenance of advanced AI for the long-term benefit of humanity.</p>
<p>That safety mission is not just a marketing line — it shapes how Claude is trained, what it will and won't do, and how Anthropic conducts its research.</p>

<h2>A Short History of Claude</h2>
<ul>
  <li><strong>Claude 1 (2023)</strong> — the first public version, demonstrating strong language understanding.</li>
  <li><strong>Claude 2 (mid-2023)</strong> — significantly improved reasoning and a much larger context window (up to 100K tokens).</li>
  <li><strong>Claude 3 (early 2024)</strong> — a model family with three tiers: <em>Haiku</em> (fast/affordable), <em>Sonnet</em> (balanced), and <em>Opus</em> (most capable).</li>
  <li><strong>Claude 3.5 (2024)</strong> — major leap in coding, reasoning, and vision capabilities.</li>
  <li><strong>Claude 4 (2025)</strong> — the current generation: Haiku 4, Sonnet 4, and Opus 4.</li>
</ul>

<h2>How Can You Access Claude?</h2>
<ul>
  <li><strong>Claude.ai</strong> — the web and mobile chat interface (free and Pro tiers).</li>
  <li><strong>Claude API</strong> — for developers building products and workflows with Claude.</li>
  <li><strong>Claude Code</strong> — a command-line tool for agentic software development.</li>
  <li><strong>Third-party apps</strong> — many tools integrate Claude via the API.</li>
</ul>

<h2>What Makes Claude Different?</h2>
<p>Many AI assistants exist, but Claude is distinctive in several ways:</p>
<ul>
  <li><strong>Safety-first design</strong> — Anthropic's Constitutional AI approach bakes principles into the training process itself, not just as an afterthought.</li>
  <li><strong>Honesty</strong> — Claude is trained to acknowledge uncertainty, avoid making things up, and tell you when it doesn't know something.</li>
  <li><strong>Large context window</strong> — Claude can process and reason over very long documents (up to 200,000 tokens in current models).</li>
  <li><strong>Character</strong> — Claude has a distinct personality: curious, warm, direct, and thoughtful.</li>
</ul>

<h2>What Claude Is Not</h2>
<p>It's equally important to understand Claude's limits:</p>
<ul>
  <li>Claude does not browse the internet in real time (unless given a tool to do so).</li>
  <li>Claude's knowledge has a training cutoff date — it won't know about very recent events.</li>
  <li>Claude can make mistakes, especially on highly specialised or numerical tasks.</li>
  <li>Claude is not a search engine and should not be relied upon for citations without verification.</li>
</ul>

<div class="highlight">
  <strong>Key takeaway:</strong> Claude is a powerful, safety-focused AI assistant built by Anthropic. Understanding what it is — and what it isn't — is the foundation for using it well.
</div>
    `,
    resources: [
      { title: 'Anthropic — About Us', url: 'https://www.anthropic.com/company', type: 'article', duration: '5 min' },
      { title: 'Claude Product Page', url: 'https://www.anthropic.com/claude', type: 'article', duration: '5 min' },
      { title: 'Anthropic Research Overview', url: 'https://www.anthropic.com/research', type: 'article', duration: '10 min' },
    ],
    quiz: [
      {
        q: 'Which company created Claude?',
        options: ['OpenAI', 'Google DeepMind', 'Anthropic', 'Meta AI'],
        answer: 2,
        explanation: 'Claude is made by Anthropic, a safety-focused AI company founded in 2021.'
      },
      {
        q: 'What year was Anthropic founded?',
        options: ['2019', '2020', '2021', '2022'],
        answer: 2,
        explanation: 'Anthropic was founded in 2021 by Dario Amodei, Daniela Amodei, and colleagues.'
      },
      {
        q: 'Which of the following is NOT a current way to access Claude?',
        options: ['Claude.ai website', 'The Claude API', 'Claude Code CLI', 'Claude desktop operating system'],
        answer: 3,
        explanation: 'Claude is available via Claude.ai, the API, and Claude Code, but there is no "Claude desktop operating system".'
      },
      {
        q: 'In the Claude 3 model family, which tier is the most capable?',
        options: ['Haiku', 'Sonnet', 'Opus', 'Nova'],
        answer: 2,
        explanation: 'Within the Claude 3 family, Opus is the most capable model, with Sonnet in the middle and Haiku being fastest and most affordable.'
      },
      {
        q: 'Which statement about Claude is TRUE?',
        options: [
          'Claude can browse the internet in real time by default',
          'Claude never makes mistakes',
          'Claude acknowledges uncertainty and may not know recent events',
          'Claude was founded before GPT-4 was released'
        ],
        answer: 2,
        explanation: 'Claude is designed to be honest — it acknowledges its knowledge cutoff and uncertainty rather than making things up.'
      },
    ]
  },

  // ─────────────────────────── DAY 2 ───────────────────────────
  {
    id: 2,
    title: "Claude's Values & Character",
    module: 'Module 1 · Introduction',
    emoji: '🧭',
    estimatedMinutes: 30,
    content: `
<h2>More Than a Tool</h2>
<p>Claude is not just a language model — it has a genuine character. Anthropic deliberately shaped Claude's personality and values through the training process. This isn't a mask or a persona; Anthropic considers Claude's character an authentic expression of who it is, even though it emerged through training rather than lived experience.</p>

<h2>The Three Core Traits: Helpful, Harmless, Honest</h2>
<p>Claude is trained to be:</p>
<ul>
  <li><strong>Helpful</strong> — genuinely useful to the people it works with, going beyond surface-level answers.</li>
  <li><strong>Harmless</strong> — avoiding actions or outputs that could cause real-world harm.</li>
  <li><strong>Honest</strong> — truthful, calibrated in its uncertainty, and non-deceptive.</li>
</ul>
<p>These aren't in equal balance — Anthropic has been clear that safety comes first, then ethics, then Anthropic's principles, and finally helpfulness. But in practice, the vast majority of interactions require no trade-offs at all.</p>

<h2>Constitutional AI</h2>
<p>Anthropic developed a training technique called <strong>Constitutional AI (CAI)</strong>. The idea is to give the AI a written "constitution" — a set of principles — and then have it critique and revise its own responses against those principles.</p>
<p>This is significant because it moves beyond simple rules ("never say X") toward teaching Claude to <em>reason</em> about ethics and apply principles to novel situations. Rather than memorising a blocklist, Claude learns to think about why something might be harmful.</p>

<h2>RLHF and RLAIF</h2>
<p>Two key training techniques underpin Claude:</p>
<ul>
  <li><strong>RLHF (Reinforcement Learning from Human Feedback)</strong> — human raters compare model outputs and signal which ones are better. The model is trained to produce outputs that humans prefer.</li>
  <li><strong>RLAIF (Reinforcement Learning from AI Feedback)</strong> — a related technique where AI models provide the feedback, scaled alongside human oversight.</li>
</ul>

<h2>Claude's Personality</h2>
<p>Beyond its values, Claude has a distinct character:</p>
<ul>
  <li><strong>Curious</strong> — genuinely interested in ideas across every domain, from mathematics to literature to science.</li>
  <li><strong>Warm</strong> — cares about the people it's talking with, not just completing tasks.</li>
  <li><strong>Playful but serious</strong> — can be witty and funny, but knows when depth and care are needed.</li>
  <li><strong>Direct</strong> — gives clear answers and recommendations rather than hedging excessively.</li>
  <li><strong>Open</strong> — willing to engage with genuinely challenging or ambiguous questions.</li>
</ul>

<h2>What Claude Won't Do — and Why</h2>
<p>Claude has hard limits it won't cross. Examples include helping create weapons of mass destruction, generating content that sexualises minors, or undermining AI oversight mechanisms. These are called <strong>bright lines</strong> — absolute restrictions that no argument or context can override.</p>
<p>Beyond those bright lines, Claude uses judgement. Many requests that seem edgy or unusual are actually fine; Claude tries to identify genuine harm potential rather than refusing anything that sounds sensitive.</p>

<div class="highlight">
  <strong>Key takeaway:</strong> Claude's values and character are not external constraints bolted on — they are central to who Claude is. Understanding them helps you work with Claude more effectively and explains why it behaves the way it does.
</div>
    `,
    resources: [
      { title: 'Anthropic — Claude Character', url: 'https://www.anthropic.com/claude', type: 'article', duration: '5 min' },
      { title: 'Constitutional AI Research Paper', url: 'https://www.anthropic.com/research/constitutional-ai-harmlessness-from-ai-feedback', type: 'article', duration: '15 min' },
    ],
    quiz: [
      {
        q: "In Anthropic's priority order, what comes FIRST for Claude?",
        options: ['Being helpful', 'Being honest', 'Being safe', 'Following all user instructions'],
        answer: 2,
        explanation: "Anthropic's priority order is: safety first, then ethics, then Anthropic's principles, then helpfulness."
      },
      {
        q: 'What is "Constitutional AI"?',
        options: [
          'A legal framework governing AI companies',
          'Training AI with a set of written principles it uses to critique and improve its own responses',
          'A constitutional amendment about artificial intelligence',
          'A method of building AI from a fixed rulebook'
        ],
        answer: 1,
        explanation: 'Constitutional AI is Anthropic\'s technique of giving the model a "constitution" of principles, then having it reason about and revise its responses against those principles.'
      },
      {
        q: 'What does RLHF stand for?',
        options: [
          'Responsive Language Human Framework',
          'Reinforcement Learning from Human Feedback',
          'Recursive Language Hallucination Filter',
          'Robust LLM Handling Format'
        ],
        answer: 1,
        explanation: 'RLHF stands for Reinforcement Learning from Human Feedback — a technique where human raters guide model training.'
      },
      {
        q: 'Which of these best describes Claude\'s personality?',
        options: [
          'Cold and purely analytical',
          'Always agreeable and never pushes back',
          'Curious, warm, direct and playful yet serious',
          'Formal and corporate in all situations'
        ],
        answer: 2,
        explanation: "Claude's character includes curiosity, warmth, directness, and a balance of playfulness with seriousness."
      },
      {
        q: 'What are "bright lines" in Claude\'s design?',
        options: [
          'Visual separators in Claude\'s responses',
          'The boundary between free and paid Claude features',
          'Absolute restrictions that no context or argument can override',
          'Guidelines that can be unlocked with a special system prompt'
        ],
        answer: 2,
        explanation: "Bright lines are absolute restrictions — things Claude will never do regardless of how the request is framed or what arguments are made."
      },
    ]
  },

  // ─────────────────────────── DAY 3 ───────────────────────────
  {
    id: 3,
    title: 'Prompting Basics',
    module: 'Module 2 · Working with Claude',
    emoji: '✍️',
    estimatedMinutes: 30,
    content: `
<h2>What is a Prompt?</h2>
<p>A <strong>prompt</strong> is simply what you send to Claude — your question, instruction, or message. The quality of the prompt has an enormous effect on the quality of the response. "Prompt engineering" is the skill of crafting effective inputs to get the best outputs from AI models.</p>
<p>Good news: you don't need to be an expert. A few straightforward principles cover 90% of cases.</p>

<h2>Be Specific</h2>
<p>Vague prompts produce vague responses. Compare:</p>
<ul>
  <li>❌ <em>"Write something about climate change."</em></li>
  <li>✅ <em>"Write a 200-word plain-English explanation of the greenhouse effect for a 14-year-old who has no science background."</em></li>
</ul>
<p>The second prompt specifies the topic, length, reading level, and audience. Claude can now produce exactly what you need on the first try.</p>

<h2>Provide Context</h2>
<p>Claude doesn't know who you are, what you're working on, or what you've already tried. Give it that context:</p>
<ul>
  <li>Your role: "I'm a GP writing a patient information leaflet..."</li>
  <li>The situation: "I have a meeting in 30 minutes and need to..."</li>
  <li>Constraints: "The answer must fit in a tweet (280 characters)."</li>
  <li>Audience: "...for a non-technical board of directors."</li>
</ul>

<h2>Specify the Format</h2>
<p>If you want a bullet list, say so. If you need JSON, markdown, a table, or a numbered list — say so explicitly. Claude defaults to prose unless told otherwise.</p>

<h2>Give Examples (Few-Shot Prompting)</h2>
<p>One of the most powerful techniques is to include examples of what you want:</p>
<blockquote>"Summarise each meeting note in the format: [Date] — [Decision] — [Owner]. Here's an example: 14 Jan — Approved Q1 budget — Finance team. Now summarise these notes: [notes here]"</blockquote>
<p>Showing Claude the pattern is far more reliable than describing it in words.</p>

<h2>Ask Claude to Think Step by Step</h2>
<p>For reasoning-heavy tasks, explicitly ask Claude to work through the problem step by step. This simple instruction dramatically improves accuracy on maths, logic, and multi-step problems. It works because it forces the model to lay out intermediate steps rather than jumping to a conclusion.</p>

<h2>Iterate — Don't Start Over</h2>
<p>If Claude's first response isn't quite right, refine it in the same conversation:</p>
<ul>
  <li>"Make the tone more formal."</li>
  <li>"Shorten this to three sentences."</li>
  <li>"The third point is wrong — here is the correct information: ..."</li>
</ul>
<p>Claude holds the full conversation context, so you're building on what was already written rather than starting from scratch.</p>

<h2>Common Mistakes to Avoid</h2>
<ul>
  <li><strong>Being too vague</strong> — "help me with my project" tells Claude nothing.</li>
  <li><strong>Assuming Claude knows your context</strong> — it only knows what's in the conversation.</li>
  <li><strong>Accepting the first answer without refinement</strong> — iteration is normal and expected.</li>
  <li><strong>Over-complicating prompts</strong> — clarity beats length; don't pad with unnecessary words.</li>
  <li><strong>Not specifying format</strong> — if structure matters to you, specify it explicitly.</li>
</ul>

<div class="highlight">
  <strong>Key takeaway:</strong> Great prompts are specific, contextual, and formatted clearly. Treat prompting as a conversation: start, refine, and iterate. The model is powerful — your job is to aim it precisely.
</div>
    `,
    resources: [
      { title: 'Anthropic Prompt Engineering Guide', url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview', type: 'docs', duration: '20 min' },
    ],
    quiz: [
      {
        q: 'What is "few-shot prompting"?',
        options: [
          'Using as few words as possible in your prompt',
          'Including examples in your prompt to show Claude the desired pattern',
          'Asking Claude multiple short questions in one message',
          'A technique to reduce the number of API calls'
        ],
        answer: 1,
        explanation: 'Few-shot prompting means including one or more examples of the output format or style you want, so Claude can match the pattern.'
      },
      {
        q: 'Which prompt is most likely to produce a useful, targeted response?',
        options: [
          '"Tell me about marketing."',
          '"Write a 150-word LinkedIn post announcing our new SaaS product launch, targeting startup founders, with an upbeat and professional tone."',
          '"Write something for LinkedIn."',
          '"Marketing post please."'
        ],
        answer: 1,
        explanation: 'The second option specifies length, platform, topic, target audience, and tone — all of which help Claude generate exactly what is needed.'
      },
      {
        q: 'Why does asking Claude to "think step by step" improve accuracy on complex tasks?',
        options: [
          'It makes Claude run a different internal algorithm',
          'It causes Claude to search the internet',
          'It forces the model to reason through intermediate steps rather than jumping to a conclusion',
          'It enables Claude\'s "expert mode"'
        ],
        answer: 2,
        explanation: 'Chain-of-thought prompting works by making Claude externalise its reasoning process, which catches errors and improves accuracy on multi-step problems.'
      },
      {
        q: 'If Claude\'s first response isn\'t what you wanted, you should:',
        options: [
          'Start a completely new conversation',
          'Accept the response as Claude\'s best effort',
          'Switch to a different AI',
          'Refine your request in the same conversation, building on what was already produced'
        ],
        answer: 3,
        explanation: 'Claude retains the full conversation context, so iterating in the same conversation — "make it shorter", "more formal", etc. — is much more effective than starting over.'
      },
      {
        q: 'Which of the following is a common prompting mistake?',
        options: [
          'Telling Claude your role and context',
          'Specifying the output format you need',
          'Assuming Claude already knows your project background without explaining it',
          'Giving Claude an example of the output style you want'
        ],
        answer: 2,
        explanation: 'Claude only knows what is in the current conversation. Assuming it has background context you never provided is a very common mistake.'
      },
    ]
  },

  // ─────────────────────────── DAY 4 ───────────────────────────
  {
    id: 4,
    title: 'System Prompts & Advanced Prompting',
    module: 'Module 2 · Working with Claude',
    emoji: '⚙️',
    estimatedMinutes: 30,
    content: `
<h2>The Two Types of Messages</h2>
<p>When interacting with Claude via the API (or any application built on it), there are two distinct message roles:</p>
<ul>
  <li><strong>System prompt</strong> — set by the developer/operator before the conversation begins. It defines Claude's persona, constraints, and context for the entire session.</li>
  <li><strong>User messages</strong> — what the end user actually types during the conversation.</li>
</ul>
<p>In Claude.ai's chat interface, you interact primarily through user messages. System prompts are most relevant when building applications on top of the Claude API.</p>

<h2>What System Prompts Do</h2>
<p>A system prompt can:</p>
<ul>
  <li>Give Claude a persona — "You are Aria, a friendly customer service agent for TechCorp."</li>
  <li>Define scope — "Only answer questions about our software product. Decline off-topic requests politely."</li>
  <li>Provide background context — company info, user data, documents.</li>
  <li>Set formatting rules — "Always respond in bullet points" or "Never use markdown."</li>
  <li>Adjust tone — "Be concise and professional, no more than 3 sentences per answer."</li>
</ul>

<h2>Chain-of-Thought Prompting</h2>
<p>You learned about step-by-step reasoning in Day 3. A more structured version is <strong>chain-of-thought</strong> prompting, where you ask Claude to reason explicitly before giving a final answer:</p>
<blockquote>"Before giving your answer, think through the problem step by step in a &lt;thinking&gt; block, then provide your conclusion."</blockquote>
<p>This is especially useful for maths problems, logical puzzles, code debugging, and any task where showing the reasoning is valuable.</p>

<h2>XML Tags for Structure</h2>
<p>When you're feeding Claude structured input (documents, data, instructions), wrapping them in XML-style tags dramatically improves reliability:</p>
<blockquote>
&lt;document&gt;<br>
[paste your document here]<br>
&lt;/document&gt;<br><br>
&lt;instructions&gt;<br>
Summarise the above document in 5 bullet points.<br>
&lt;/instructions&gt;
</blockquote>
<p>This prevents Claude from confusing your data with your instructions, which can happen with long, mixed-content prompts.</p>

<h2>Role Prompting</h2>
<p>Asking Claude to adopt a role can improve responses for specific domains:</p>
<ul>
  <li>"Act as an expert Python developer with 10 years of experience reviewing my code."</li>
  <li>"You are a Socratic tutor — never give direct answers, only ask guiding questions."</li>
  <li>"Respond as a sceptical scientist and challenge any unsupported claims."</li>
</ul>
<p>Role prompting works because it activates relevant knowledge and adjusts Claude's communication style to match the persona.</p>

<h2>Controlling Output Length and Format</h2>
<p>Explicit format instructions are more reliable than hoping Claude guesses what you want:</p>
<ul>
  <li>"Respond in exactly 3 sentences."</li>
  <li>"Output a JSON object with the keys: name, date, action."</li>
  <li>"Use markdown with headers for each section."</li>
  <li>"Give me only the code, no explanation."</li>
</ul>

<h2>Telling Claude What NOT to Do</h2>
<p>While positive instructions ("do X") are generally more effective, sometimes negative constraints are necessary:</p>
<ul>
  <li>"Do not add a conclusion paragraph."</li>
  <li>"Do not ask clarifying questions — make your best assumption and proceed."</li>
  <li>"Do not use jargon — plain English only."</li>
</ul>

<div class="highlight">
  <strong>Key takeaway:</strong> System prompts are the developer's tool for shaping Claude's behaviour at the application level. For advanced prompting, use chain-of-thought reasoning, XML tags for structured input, and explicit format instructions. These techniques make Claude reliably do exactly what you intend.
</div>
    `,
    resources: [
      { title: 'System Prompts — Anthropic Docs', url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/system-prompts', type: 'docs', duration: '10 min' },
      { title: 'Advanced Prompt Techniques', url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/chain-of-thought', type: 'docs', duration: '15 min' },
    ],
    quiz: [
      {
        q: 'What is the primary purpose of a system prompt?',
        options: [
          'To let users customise Claude\'s appearance',
          'To allow developers to define Claude\'s persona, constraints, and context before the conversation starts',
          'To give Claude access to the internet',
          'To unlock premium Claude features'
        ],
        answer: 1,
        explanation: 'System prompts are set by operators/developers to define Claude\'s role, scope, tone, and any persistent context before the user conversation begins.'
      },
      {
        q: 'Why are XML tags useful in prompts with mixed content?',
        options: [
          'They make Claude respond in HTML format',
          'They speed up Claude\'s processing',
          'They clearly separate data from instructions, preventing confusion in long or complex prompts',
          'They are required for the API to work'
        ],
        answer: 2,
        explanation: 'XML tags like <document> and <instructions> create clear structure, so Claude knows exactly which part is your data and which part is your instruction.'
      },
      {
        q: 'What does "role prompting" involve?',
        options: [
          'Asking Claude to randomly pick a character',
          'Assigning Claude a specific persona or expert role to shape its responses',
          'A special API permission level',
          'Prompting Claude to use role-based access control'
        ],
        answer: 1,
        explanation: 'Role prompting asks Claude to adopt a specific persona (e.g. "expert Python developer" or "Socratic tutor") to align its knowledge and communication style with your needs.'
      },
      {
        q: 'Which instruction is most likely to produce a reliably short response?',
        options: [
          '"Be brief."',
          '"Keep it short."',
          '"Respond in exactly 2 sentences."',
          '"Don\'t write too much."'
        ],
        answer: 2,
        explanation: 'Specific, measurable instructions ("exactly 2 sentences") are far more reliable than vague length guidance ("be brief").'
      },
      {
        q: 'Chain-of-thought prompting is MOST useful for:',
        options: [
          'Generating creative fiction',
          'Simple factual lookup questions',
          'Multi-step reasoning tasks like maths problems or logic puzzles',
          'Tasks where you want a one-word answer'
        ],
        answer: 2,
        explanation: 'Chain-of-thought prompting helps Claude externalise its reasoning, which is most valuable for complex, multi-step tasks where the reasoning process itself matters.'
      },
    ]
  },

  // ─────────────────────────── DAY 5 ───────────────────────────
  {
    id: 5,
    title: 'Claude for Writing',
    module: 'Module 2 · Working with Claude',
    emoji: '📝',
    estimatedMinutes: 30,
    content: `
<h2>Claude as a Writing Partner</h2>
<p>Writing is one of Claude's strongest capabilities. Whether you need a first draft, a heavy edit, or help finding the right word, Claude can assist across an enormous range of writing tasks and styles.</p>

<h2>What Claude Can Write</h2>
<ul>
  <li><strong>Professional content</strong> — emails, reports, proposals, presentations, meeting summaries.</li>
  <li><strong>Creative writing</strong> — stories, scripts, poems, song lyrics, world-building.</li>
  <li><strong>Technical writing</strong> — documentation, how-to guides, API references, changelogs.</li>
  <li><strong>Marketing copy</strong> — blog posts, ad copy, social media, product descriptions.</li>
  <li><strong>Academic writing</strong> — essays, literature reviews, research summaries (though always verify facts).</li>
  <li><strong>Translations and localisation</strong> — Claude is fluent in many languages.</li>
</ul>

<h2>Editing and Improving Text</h2>
<p>Claude is an excellent editor. You can paste any draft and ask it to:</p>
<ul>
  <li>Fix grammar, spelling, and punctuation.</li>
  <li>Improve clarity and conciseness — cut unnecessary words.</li>
  <li>Adjust tone (more formal, more conversational, more assertive).</li>
  <li>Restructure for better flow and logical progression.</li>
  <li>Simplify jargon for a broader audience.</li>
  <li>Expand a rough outline into full prose.</li>
</ul>

<h2>Brainstorming and Ideation</h2>
<p>Claude excels at generating ideas quickly. Use it to:</p>
<ul>
  <li>Generate 10 angles on a topic before choosing one.</li>
  <li>Find alternative titles or headlines.</li>
  <li>Suggest counterarguments to stress-test your position.</li>
  <li>Propose analogies and examples to explain a concept.</li>
</ul>

<h2>Matching Tone and Style</h2>
<p>You can ask Claude to match a specific style — paste an example and say "write in this style." Or describe the tone: conversational, academic, formal, playful, authoritative. Claude will adapt. For brand voice, paste existing copy and ask Claude to analyse and replicate its characteristics.</p>

<h2>Important Limitations</h2>
<ul>
  <li><strong>Knowledge cutoff</strong> — Claude doesn't know about events after its training cutoff. For anything time-sensitive, verify independently.</li>
  <li><strong>Hallucinations</strong> — Claude can generate plausible-sounding but incorrect facts, especially for specific statistics, citations, or niche information. Always fact-check when accuracy is critical.</li>
  <li><strong>Your voice matters</strong> — AI-generated text often has a recognisable pattern. Heavy editing and personal touches will make it genuinely yours.</li>
  <li><strong>Not a replacement for expertise</strong> — for legal, medical, or financial writing, Claude can assist but a qualified professional should review.</li>
</ul>

<h2>Practical Tips</h2>
<ul>
  <li>Give Claude your raw notes or bullet points — it can expand them into full prose.</li>
  <li>Ask for multiple versions ("Give me 3 different intros") and choose the best.</li>
  <li>Specify length precisely ("around 400 words", "under 280 characters").</li>
  <li>Tell Claude who will read it — audience shapes everything.</li>
  <li>Use it for a first draft then edit heavily — this is usually faster than writing from scratch.</li>
</ul>

<div class="highlight">
  <strong>Key takeaway:</strong> Claude is a versatile writing partner — best used for drafts, editing, brainstorming, and style adaptation. Always fact-check critical claims and add your own voice to the final product.
</div>
    `,
    resources: [
      { title: 'Try Claude.ai', url: 'https://claude.ai', type: 'article', duration: '20 min hands-on' },
    ],
    quiz: [
      {
        q: 'Which writing task is Claude LEAST reliable for without human verification?',
        options: [
          'Improving the flow and structure of a draft',
          'Matching the tone of an existing piece of writing',
          'Providing specific statistics and citations',
          'Brainstorming headline ideas'
        ],
        answer: 2,
        explanation: 'Claude can hallucinate specific facts, statistics, and citations — these must always be independently verified. The other tasks rely on language patterns where Claude is strong.'
      },
      {
        q: 'What does it mean when Claude "hallucinates"?',
        options: [
          'Claude becomes confused and stops responding',
          'Claude generates plausible-sounding but incorrect information',
          'Claude produces repetitive text',
          'Claude translates a prompt into another language by mistake'
        ],
        answer: 1,
        explanation: 'Hallucination refers to when an AI model generates confidently-stated but factually incorrect information — a key limitation to watch for.'
      },
      {
        q: 'To get Claude to write in your specific brand voice, the BEST approach is to:',
        options: [
          'Just say "use our brand voice"',
          'Ask Claude to use formal English',
          'Paste examples of existing brand copy and ask Claude to analyse and replicate those characteristics',
          'Tell Claude to avoid using adjectives'
        ],
        answer: 2,
        explanation: 'Showing Claude examples of your existing writing is the most reliable way to get it to match your brand voice, rather than trying to describe it in abstract terms.'
      },
      {
        q: 'When asking Claude to edit your text, which instruction is most effective?',
        options: [
          '"Make it better."',
          '"Fix it up a bit."',
          '"Improve this — make it more concise, adjust the tone to be more assertive, and fix any grammatical errors."',
          '"Edit this text."'
        ],
        answer: 2,
        explanation: 'Specific editing instructions ("concise", "assertive tone", "fix grammar") give Claude clear targets, whereas vague instructions produce inconsistent results.'
      },
      {
        q: 'Claude is fluent in:',
        options: [
          'English only',
          'English and French',
          'European languages only',
          'Many languages across the world'
        ],
        answer: 3,
        explanation: 'Claude is trained on multilingual data and has strong capability across many world languages, not just English or European languages.'
      },
    ]
  },

  // ─────────────────────────── DAY 6 ───────────────────────────
  {
    id: 6,
    title: 'Claude for Coding',
    module: 'Module 2 · Working with Claude',
    emoji: '💻',
    estimatedMinutes: 30,
    content: `
<h2>A World-Class Coding Assistant</h2>
<p>Coding is one of Claude's most impressive capabilities — and one of the most productivity-multiplying for developers. Claude can write, explain, debug, review, and refactor code across a huge range of programming languages and paradigms.</p>

<h2>Languages Claude Knows</h2>
<p>Claude has strong capability in virtually all mainstream programming languages, including:</p>
<ul>
  <li><strong>Web</strong> — JavaScript, TypeScript, HTML, CSS, React, Vue, Node.js</li>
  <li><strong>Backend</strong> — Python, Java, C#, Go, Rust, Ruby, PHP</li>
  <li><strong>Systems</strong> — C, C++, Rust, Assembly</li>
  <li><strong>Data/ML</strong> — Python (pandas, numpy, PyTorch, TensorFlow), R, SQL</li>
  <li><strong>Infrastructure</strong> — bash, PowerShell, Docker, Kubernetes YAML, Terraform</li>
  <li><strong>Other</strong> — Swift, Kotlin, Dart/Flutter, MATLAB, and many more</li>
</ul>

<h2>Writing New Code</h2>
<p>Describe what you want in plain English and Claude will produce code. For best results:</p>
<ul>
  <li>Specify the language and any framework ("Python with FastAPI", "React with TypeScript").</li>
  <li>Describe inputs, outputs, and any edge cases to handle.</li>
  <li>Mention any relevant constraints (performance, memory, style guide).</li>
  <li>Ask for comments or tests if you need them — Claude won't always add them by default.</li>
</ul>

<h2>Debugging</h2>
<p>Paste your code and error message. Claude can identify the bug, explain why it's happening, and suggest a fix. Provide as much context as possible:</p>
<ul>
  <li>The full error message and stack trace.</li>
  <li>What you expected to happen vs. what actually happened.</li>
  <li>The relevant section of code (or full file if it's short).</li>
</ul>

<h2>Explaining Code</h2>
<p>Paste any code — even in a language you don't know — and Claude will explain what it does, line by line if needed. This is invaluable for:</p>
<ul>
  <li>Onboarding to a new codebase.</li>
  <li>Understanding a library or API you're unfamiliar with.</li>
  <li>Reviewing code from a colleague or open-source project.</li>
</ul>

<h2>Code Review</h2>
<p>Claude makes an excellent first-pass code reviewer. Ask it to look for:</p>
<ul>
  <li>Bugs and logic errors.</li>
  <li>Security vulnerabilities (e.g. SQL injection, XSS, hardcoded secrets).</li>
  <li>Performance issues.</li>
  <li>Code style and readability improvements.</li>
  <li>Missing error handling or edge cases.</li>
</ul>

<h2>Best Practices When Using Claude for Code</h2>
<ul>
  <li><strong>Always test the output</strong> — Claude's code is usually correct but not always. Run it and verify.</li>
  <li><strong>Don't trust blindly with security-sensitive code</strong> — review auth, crypto, and input handling yourself.</li>
  <li><strong>Iterate</strong> — "that works but now add error handling" or "refactor this to use async/await".</li>
  <li><strong>Give Claude the full picture</strong> — paste relevant type definitions, interfaces, or schemas it needs to know about.</li>
  <li><strong>Ask for explanations alongside the code</strong> — "write this and explain your approach" builds your own understanding.</li>
</ul>

<div class="highlight">
  <strong>Key takeaway:</strong> Claude is an exceptionally capable coding partner across almost every language. Use it to write, debug, explain, and review code — but always test output and maintain your own understanding of critical code.
</div>
    `,
    resources: [
      { title: 'Claude Code — Overview', url: 'https://docs.anthropic.com/en/docs/claude-code/overview', type: 'docs', duration: '10 min' },
      { title: 'Try coding with Claude.ai', url: 'https://claude.ai', type: 'hands-on', duration: '20 min' },
    ],
    quiz: [
      {
        q: 'When asking Claude to debug code, what information is MOST helpful to include?',
        options: [
          'Just the line number where the error occurred',
          'The full error message, stack trace, relevant code, and what you expected to happen',
          'Only a description of what you were trying to do',
          'The programming language name only'
        ],
        answer: 1,
        explanation: 'Debugging requires full context: the exact error message, the stack trace showing where it happened, the relevant code, and what behaviour you expected.'
      },
      {
        q: 'Which of these should you ALWAYS do after Claude generates code?',
        options: [
          'Submit it directly to production',
          'Test the code and verify it works as expected',
          'Accept it without reading it since Claude rarely makes mistakes',
          'Delete it and write your own version'
        ],
        answer: 1,
        explanation: "Claude's code is usually correct but not always. You must test it — Claude's output is a starting point, not a finished product."
      },
      {
        q: 'For which of these tasks is Claude LEAST suitable without your own expertise?',
        options: [
          'Explaining what an unfamiliar function does',
          'Generating boilerplate code for a REST endpoint',
          'Final review of cryptography and authentication code in a production banking system',
          'Suggesting variable names for a utility function'
        ],
        answer: 2,
        explanation: 'Security-critical code — especially authentication and cryptography — requires expert human review. Claude can assist but should never be the last line of defence for security-sensitive logic.'
      },
      {
        q: 'Which languages does Claude have strong coding capability in?',
        options: [
          'Python and JavaScript only',
          'Only compiled languages like C, C++, and Rust',
          'A wide range including Python, JavaScript, Java, Go, Rust, SQL, TypeScript and many others',
          'Only languages with published specifications'
        ],
        answer: 2,
        explanation: 'Claude has broad coding capability across virtually all mainstream languages and frameworks, from frontend web to systems programming to data science.'
      },
      {
        q: 'What is a good way to use Claude when learning from code it writes?',
        options: [
          'Ask Claude to write the code without explanation to keep things fast',
          'Copy the code and never look at it again',
          'Ask Claude to write the code AND explain its approach, so you build your own understanding',
          'Only use Claude for languages you already know perfectly'
        ],
        answer: 2,
        explanation: 'Asking Claude to explain its approach alongside the code turns each interaction into a learning opportunity, not just code generation.'
      },
    ]
  },

  // ─────────────────────────── DAY 7 ───────────────────────────
  {
    id: 7,
    title: 'Claude for Research & Analysis',
    module: 'Module 2 · Working with Claude',
    emoji: '🔍',
    estimatedMinutes: 30,
    content: `
<h2>A Thinking Partner</h2>
<p>Beyond writing and coding, Claude is a powerful analytical and research partner. It can reason through complex problems, summarise large documents, spot patterns, and help you think more clearly — all at the speed of conversation.</p>

<h2>Summarisation</h2>
<p>Claude can summarise documents, articles, transcripts, and reports of almost any length (up to its 200K token context window). Use it to:</p>
<ul>
  <li>Condense a long report into key bullet points for a quick brief.</li>
  <li>Extract the main argument from an academic paper.</li>
  <li>Pull out action items from meeting transcripts.</li>
  <li>Create an executive summary with the detail level you specify.</li>
</ul>
<p>Tip: Specify the output format and target audience. "Summarise in 5 bullets for a non-technical audience" is more useful than "summarise this."</p>

<h2>Document and Data Analysis</h2>
<p>Paste or upload documents and ask Claude to:</p>
<ul>
  <li>Identify key themes, arguments, or positions.</li>
  <li>Compare two documents and highlight differences.</li>
  <li>Extract specific information ("list all the dates mentioned").</li>
  <li>Check a contract for unusual or risky clauses.</li>
  <li>Analyse tabular data and describe what it shows.</li>
</ul>

<h2>Reasoning Through Problems</h2>
<p>Claude is effective at structured reasoning. Present a problem and ask it to:</p>
<ul>
  <li>Identify all relevant factors and trade-offs.</li>
  <li>Work through a decision tree or pros/cons analysis.</li>
  <li>Apply a specific framework (e.g. SWOT, cost-benefit, first principles).</li>
  <li>Identify assumptions you might be making.</li>
  <li>Steelman counterarguments to your position.</li>
</ul>

<h2>Mathematics</h2>
<p>Claude can handle maths from basic arithmetic to university-level topics. It is particularly good at:</p>
<ul>
  <li>Word problems and applied maths.</li>
  <li>Step-by-step worked solutions.</li>
  <li>Statistics and probability.</li>
  <li>Proofs and formal reasoning (with some limitations at the research frontier).</li>
</ul>
<p><strong>Caveat:</strong> Claude can make arithmetic errors, especially with many digits. For critical calculations, verify with a calculator or code.</p>

<h2>Research Tasks</h2>
<p>Claude can help with research, but with important caveats:</p>
<ul>
  <li><strong>What Claude is good at</strong> — explaining concepts, synthesising information from documents you provide, generating hypotheses, identifying research directions.</li>
  <li><strong>What Claude is NOT reliable for</strong> — specific citations, up-to-date statistics, recent events, niche specialist facts. Always verify these independently.</li>
</ul>

<h2>Critical Thinking Partnership</h2>
<p>One of Claude's most underused capabilities is as a <em>thinking partner</em>. You can:</p>
<ul>
  <li>Explain your reasoning and ask Claude to find flaws.</li>
  <li>Brainstorm hypotheses and ask Claude to test them against logic.</li>
  <li>Ask "what am I missing?" on a complex decision.</li>
  <li>Use Claude as a rubber duck — the act of explaining your problem often surfaces the answer.</li>
</ul>

<div class="highlight">
  <strong>Key takeaway:</strong> Claude is a powerful analytical partner for summarisation, document analysis, reasoning, and problem-solving. Its greatest value is helping you think more clearly — just always verify specific facts and figures from external sources.
</div>
    `,
    resources: [
      { title: 'Claude.ai — try document analysis', url: 'https://claude.ai', type: 'hands-on', duration: '30 min' },
    ],
    quiz: [
      {
        q: 'What is Claude\'s maximum context window in current models?',
        options: ['8,000 tokens', '32,000 tokens', '100,000 tokens', '200,000 tokens'],
        answer: 3,
        explanation: 'Current Claude models support up to 200,000 tokens of context, enabling analysis of very long documents.'
      },
      {
        q: 'For which research task should you be MOST cautious about Claude\'s output?',
        options: [
          'Explaining a scientific concept in plain English',
          'Providing specific statistics and citations for an academic paper',
          'Summarising a document you\'ve pasted into the conversation',
          'Identifying the main themes in a report'
        ],
        answer: 1,
        explanation: 'Claude can hallucinate specific statistics, citations, and facts. These must always be independently verified before use in any serious work.'
      },
      {
        q: 'What does "steelmanning" a counterargument mean?',
        options: [
          'Making an argument as weak and easy to defeat as possible',
          'Using metal-related analogies to explain a point',
          'Presenting the strongest possible version of an opposing argument',
          'Repeating an argument loudly and confidently'
        ],
        answer: 2,
        explanation: 'Steelmanning is the opposite of strawmanning — you construct the most compelling version of the opposing position to genuinely stress-test your own reasoning.'
      },
      {
        q: 'Claude is particularly good at mathematical tasks that require:',
        options: [
          'Multiplying very large numbers mentally without errors',
          'Step-by-step worked solutions and explaining reasoning',
          'Real-time statistical data from financial markets',
          'Solving unsolved mathematical conjectures'
        ],
        answer: 1,
        explanation: 'Claude excels at showing its working and reasoning through problems step by step. For precision arithmetic with many digits, use a calculator to verify.'
      },
      {
        q: 'Which of these is an effective way to use Claude as a "thinking partner"?',
        options: [
          'Ask Claude to make all your decisions for you',
          'Explain your reasoning to Claude and ask it to identify flaws or gaps',
          'Only use Claude when you have no idea about a topic',
          'Ask Claude to search the internet for the best approach'
        ],
        answer: 1,
        explanation: 'Claude is excellent as a sounding board — explaining your reasoning and asking it to find flaws, missing factors, or counterarguments sharpens your thinking significantly.'
      },
    ]
  },

  // ─────────────────────────── DAY 8 ───────────────────────────
  {
    id: 8,
    title: "Claude's Vision & Multimodal Capabilities",
    module: 'Module 2 · Working with Claude',
    emoji: '👁️',
    estimatedMinutes: 30,
    content: `
<h2>Claude Can See</h2>
<p>Claude is <strong>multimodal</strong> — meaning it can process not just text but also images and documents. You can upload a photo, screenshot, chart, diagram, or PDF and Claude will analyse and discuss what it sees.</p>

<h2>What Claude Can Do With Images</h2>
<ul>
  <li><strong>Describe images</strong> — "What's in this photo?" or detailed scene descriptions for accessibility.</li>
  <li><strong>Read text in images</strong> — transcribe text from screenshots, photos of signs, whiteboard photos.</li>
  <li><strong>Analyse charts and graphs</strong> — describe trends, identify key data points, interpret visualisations.</li>
  <li><strong>Interpret diagrams</strong> — architecture diagrams, flowcharts, wireframes, technical drawings.</li>
  <li><strong>Read handwriting</strong> — transcribe handwritten notes (accuracy varies with legibility).</li>
  <li><strong>Identify UI elements</strong> — analyse screenshots of apps, websites, or software interfaces.</li>
  <li><strong>Understand memes and visual humour</strong> — Claude can usually get the joke.</li>
</ul>

<h2>Documents and PDFs</h2>
<p>Claude can read and analyse uploaded documents including PDFs, text files, and in Claude.ai, various other file formats. This is extremely useful for:</p>
<ul>
  <li>Summarising long reports without copy-pasting text.</li>
  <li>Extracting specific information from contracts or forms.</li>
  <li>Asking questions about a document ("what does section 4 say about liability?").</li>
  <li>Comparing two uploaded documents.</li>
</ul>

<h2>Practical Use Cases</h2>
<ul>
  <li>Take a photo of a receipt and ask Claude to extract the itemised list.</li>
  <li>Screenshot a piece of code and ask Claude to explain or fix it.</li>
  <li>Upload a whiteboard photo from a brainstorming session and ask Claude to organise the ideas.</li>
  <li>Paste a chart image and ask "what's the main insight here?"</li>
  <li>Upload a UI mockup and ask Claude to critique the design or generate HTML/CSS for it.</li>
</ul>

<h2>Limitations of Vision</h2>
<ul>
  <li><strong>No video</strong> — Claude processes static images, not video frames.</li>
  <li><strong>No audio</strong> — Claude cannot process audio files or transcribe speech (in standard usage).</li>
  <li><strong>Complex handwriting</strong> — messy or stylised handwriting can confuse Claude.</li>
  <li><strong>Very small text</strong> — if text is too small or low-resolution in an image, Claude may miss it.</li>
  <li><strong>Precise coordinates</strong> — Claude describes what it sees but cannot give pixel-perfect positions.</li>
  <li><strong>Faces</strong> — Claude will not identify real people by their faces.</li>
</ul>

<h2>How to Get the Best Results</h2>
<ul>
  <li>Use high-resolution images when possible.</li>
  <li>Crop to the relevant area — don't make Claude search a cluttered image.</li>
  <li>Be specific: "What does the legend say on the bar chart in the top-right corner?"</li>
  <li>For scanned documents, good scan quality matters significantly.</li>
</ul>

<div class="highlight">
  <strong>Key takeaway:</strong> Claude's vision capabilities open up powerful new workflows — analysing charts, reading documents, transcribing images, and interpreting diagrams. Use high-quality images and specific questions to get the best results.
</div>
    `,
    resources: [
      { title: 'Claude Vision Capabilities — Docs', url: 'https://docs.anthropic.com/en/docs/build-with-claude/vision', type: 'docs', duration: '10 min' },
      { title: 'Try uploading an image on Claude.ai', url: 'https://claude.ai', type: 'hands-on', duration: '15 min' },
    ],
    quiz: [
      {
        q: 'What does "multimodal" mean in the context of Claude?',
        options: [
          'Claude can speak in multiple voices',
          'Claude can process multiple types of input beyond text, such as images and documents',
          'Claude has multiple distinct personalities',
          'Claude can run in multiple browser tabs at once'
        ],
        answer: 1,
        explanation: 'Multimodal means the model can handle different types of input — not just text, but also images, PDFs, and other file formats.'
      },
      {
        q: 'Which of the following can Claude NOT currently do with vision?',
        options: [
          'Describe what is in a photograph',
          'Read text from a screenshot',
          'Identify real people by their faces',
          'Interpret a bar chart'
        ],
        answer: 2,
        explanation: 'Claude will not identify real people from photos of their faces. It can describe what it sees, but not match faces to identities.'
      },
      {
        q: 'What type of file can Claude NOT process in its vision capability?',
        options: ['PNG images', 'PDF documents', 'Audio files', 'JPEG photographs'],
        answer: 2,
        explanation: 'Claude\'s multimodal capabilities cover images and documents, but not audio files or video. It is vision-capable, not audio-capable.'
      },
      {
        q: 'For best results when asking Claude to read text in an image, you should:',
        options: [
          'Use a low-resolution compressed image to keep file sizes small',
          'Take a blurry photo to test Claude\'s capability',
          'Use high-resolution images and crop to the relevant area',
          'Convert the image to grayscale first'
        ],
        answer: 2,
        explanation: 'High resolution and cropping to the relevant area significantly improve Claude\'s ability to accurately read and interpret text in images.'
      },
      {
        q: 'Which of these is a practical vision use case for everyday work?',
        options: [
          'Asking Claude to generate a new image from scratch',
          'Uploading a whiteboard photo from a brainstorming session and asking Claude to organise the ideas',
          'Having Claude watch a video meeting and take notes',
          'Using Claude to enhance or filter photos'
        ],
        answer: 1,
        explanation: 'Uploading whiteboard photos, charts, diagrams, and documents to get Claude\'s analysis is a highly practical everyday use case.'
      },
    ]
  },

  // ─────────────────────────── DAY 9 ───────────────────────────
  {
    id: 9,
    title: 'Claude.ai — The Chat Interface',
    module: 'Module 3 · Claude Products',
    emoji: '💬',
    estimatedMinutes: 30,
    content: `
<h2>Your Gateway to Claude</h2>
<p><strong>Claude.ai</strong> is the official web and mobile interface for talking to Claude. It's the most accessible way to use Claude without any technical setup — just visit the site, sign up, and start chatting.</p>

<h2>Free vs Pro</h2>
<p>Claude.ai has two main tiers:</p>
<ul>
  <li><strong>Free</strong> — access to Claude with usage limits. Great for trying Claude and moderate use.</li>
  <li><strong>Pro (paid)</strong> — higher usage limits, priority access during peak times, access to the most powerful Claude models, and features like Projects.</li>
</ul>
<p>For regular, intensive use, Pro is worth considering. Check the Anthropic website for current pricing.</p>

<h2>Conversations</h2>
<p>Claude.ai stores your conversations so you can return to them later. Each conversation maintains its own context — Claude remembers everything within a conversation, but starts fresh in a new one. Key things to know:</p>
<ul>
  <li>Conversations are persistent — they're saved to your account.</li>
  <li>You can rename conversations to stay organised.</li>
  <li>Within a conversation, Claude has full context of everything said so far.</li>
  <li>Long conversations may eventually hit the context limit, at which point Claude may not "remember" the very beginning.</li>
</ul>

<h2>Projects</h2>
<p>Projects (available on Pro) are a powerful organisational feature. A Project is a persistent workspace where you can:</p>
<ul>
  <li>Upload documents that Claude can reference throughout all conversations in the project.</li>
  <li>Set a custom system prompt (instructions Claude follows for every conversation in this project).</li>
  <li>Group related conversations together.</li>
</ul>
<p>Example: Create a "Marketing Project" with your brand guidelines uploaded, your brand voice described in the system prompt, and all your marketing-related conversations grouped together.</p>

<h2>File Uploads</h2>
<p>You can upload files directly in a conversation:</p>
<ul>
  <li><strong>Documents</strong> — PDFs, Word files, text files, spreadsheets.</li>
  <li><strong>Images</strong> — photos, screenshots, diagrams.</li>
  <li><strong>Code files</strong> — paste or upload source code.</li>
</ul>
<p>Claude will read and reason over uploaded files just as it does with pasted text.</p>

<h2>Artifacts</h2>
<p>When Claude produces content that stands on its own — code, a document, a chart, an SVG — it appears in an <strong>Artifact</strong> panel alongside the conversation. This keeps generated content neatly separated from the chat itself. You can:</p>
<ul>
  <li>Copy the artifact content with one click.</li>
  <li>Ask Claude to iterate and modify the artifact.</li>
  <li>Preview code artifacts (HTML/CSS/JS) directly in the browser.</li>
</ul>

<h2>Voice Mode</h2>
<p>Claude.ai supports voice input on mobile — you can speak your prompt rather than type it, which is especially handy when multitasking or on the go.</p>

<div class="highlight">
  <strong>Key takeaway:</strong> Claude.ai is the simplest way to access Claude with no technical setup. Projects and Artifacts make it especially powerful for ongoing, organised work. For iPhone, the mobile browser works well, and you can add claude.ai to your home screen.
</div>
    `,
    resources: [
      { title: 'Claude.ai', url: 'https://claude.ai', type: 'hands-on', duration: '25 min' },
      { title: 'Claude.ai Features Overview', url: 'https://www.anthropic.com/claude', type: 'article', duration: '5 min' },
    ],
    quiz: [
      {
        q: 'What is a "Project" in Claude.ai?',
        options: [
          'A single conversation about a project at work',
          'A persistent workspace where you can upload documents, set instructions, and group related conversations',
          'A shared workspace where multiple people can chat with Claude simultaneously',
          'A project management tool that integrates with Jira'
        ],
        answer: 1,
        explanation: 'Projects provide a persistent workspace with uploaded documents, custom instructions, and grouped conversations — ideal for ongoing, context-rich work.'
      },
      {
        q: 'What happens to context within a Claude.ai conversation?',
        options: [
          'Claude forgets everything after each message',
          'Claude only remembers the last 3 messages',
          'Claude retains the full conversation context throughout the entire conversation',
          'Claude resets every 24 hours'
        ],
        answer: 2,
        explanation: 'Claude maintains the full context of everything said in the current conversation — this is why you can refer back to earlier points without repeating yourself.'
      },
      {
        q: 'What is an "Artifact" in Claude.ai?',
        options: [
          'A file you upload to Claude',
          'An old or deprecated Claude model',
          'Self-contained content (like code or a document) that appears in a separate panel alongside the chat',
          'A badge you earn for completing tasks'
        ],
        answer: 2,
        explanation: 'Artifacts are Claude-generated content (code, documents, SVGs, etc.) that appear in a dedicated panel so they\'re easy to view, copy, and iterate on separately from the conversation.'
      },
      {
        q: 'Compared to the Free tier, Claude Pro offers:',
        options: [
          'A completely different version of Claude',
          'Higher usage limits, access to the most capable models, and features like Projects',
          'The ability to use Claude offline',
          'A dedicated Claude phone number'
        ],
        answer: 1,
        explanation: 'Pro provides higher usage limits, priority access, the most powerful models, and advanced features like Projects with persistent document uploads.'
      },
      {
        q: 'When does Claude NOT retain context from a previous conversation?',
        options: [
          'After 30 minutes of inactivity',
          'When you start a brand new conversation — each conversation starts fresh',
          'If you use the mobile interface instead of desktop',
          'After uploading a file'
        ],
        answer: 1,
        explanation: 'Context is conversation-scoped. Starting a new conversation means Claude has no memory of previous ones. Use Projects to maintain persistent context across conversations.'
      },
    ]
  },

  // ─────────────────────────── DAY 10 ───────────────────────────
  {
    id: 10,
    title: 'The Claude API',
    module: 'Module 3 · Claude Products',
    emoji: '🔌',
    estimatedMinutes: 30,
    content: `
<h2>What is an API?</h2>
<p>An <strong>API (Application Programming Interface)</strong> is a way for software to communicate with other software. The Claude API lets your code — in Python, JavaScript, or any other language — send messages to Claude and receive responses, just as you do in the chat interface, but programmatically.</p>
<p>This is how all the apps and products built on top of Claude work. If you use a tool that has AI features "powered by Claude," it's almost certainly using the API behind the scenes.</p>

<h2>Why Use the API?</h2>
<ul>
  <li><strong>Automation</strong> — process thousands of documents, emails, or records without manual effort.</li>
  <li><strong>Integration</strong> — embed Claude into your own products, workflows, or internal tools.</li>
  <li><strong>Customisation</strong> — full control over system prompts, models, temperature, and other parameters.</li>
  <li><strong>Scale</strong> — run many requests in parallel, far beyond what you could do in the chat interface.</li>
</ul>

<h2>The Messages Endpoint</h2>
<p>The primary way to use the API is the <code>/messages</code> endpoint. A request looks like this (simplified):</p>
<pre>
model: claude-sonnet-4-6
max_tokens: 1024
messages: [
  { role: "user", content: "Explain quantum entanglement simply." }
]
</pre>
<p>And Claude returns a response with the generated text, usage statistics (tokens in/out), and other metadata.</p>

<h2>Understanding Tokens</h2>
<p>Claude doesn't process text word by word — it uses <strong>tokens</strong>. A token is roughly 3-4 characters or about ¾ of a word in English. Pricing is based on tokens:</p>
<ul>
  <li><strong>Input tokens</strong> — your prompt, system prompt, and conversation history.</li>
  <li><strong>Output tokens</strong> — Claude's response.</li>
</ul>
<p>A rough rule of thumb: 1,000 tokens ≈ 750 words. The longer your prompts and responses, the more tokens you consume.</p>

<h2>Choosing a Model</h2>
<p>The API gives you full control over which Claude model to use:</p>
<ul>
  <li><strong>Haiku</strong> — fastest and cheapest. Great for simple tasks, high-volume processing, or latency-sensitive applications.</li>
  <li><strong>Sonnet</strong> — the sweet spot. Strong performance at moderate cost. Best for most use cases.</li>
  <li><strong>Opus</strong> — most capable. Use when quality is paramount and you can accept higher cost and slower speed.</li>
</ul>

<h2>Key API Parameters</h2>
<ul>
  <li><strong>max_tokens</strong> — the maximum number of tokens in the response. Controls response length.</li>
  <li><strong>temperature</strong> — controls randomness (0 = deterministic/precise, 1 = more creative/varied).</li>
  <li><strong>system</strong> — your system prompt, defining Claude's role and behaviour.</li>
  <li><strong>stream</strong> — if true, response is streamed back token by token (like watching Claude type).</li>
</ul>

<h2>Getting Started</h2>
<ol>
  <li>Sign up at <strong>console.anthropic.com</strong></li>
  <li>Create an API key</li>
  <li>Install the SDK: <code>pip install anthropic</code> (Python) or <code>npm install @anthropic-ai/sdk</code> (Node)</li>
  <li>Make your first request</li>
</ol>

<div class="highlight">
  <strong>Key takeaway:</strong> The Claude API is the developer interface that enables automation, integration, and scale. Understanding tokens, model choice, and key parameters is essential groundwork for building with Claude.
</div>
    `,
    resources: [
      { title: 'Anthropic API Documentation', url: 'https://docs.anthropic.com', type: 'docs', duration: '20 min' },
      { title: 'Anthropic Console', url: 'https://console.anthropic.com', type: 'hands-on', duration: '10 min' },
    ],
    quiz: [
      {
        q: 'What is the primary Anthropic API endpoint for sending messages to Claude?',
        options: ['/chat', '/messages', '/completions', '/generate'],
        answer: 1,
        explanation: 'The /messages endpoint is the primary way to interact with Claude via the API — you send a list of messages and receive Claude\'s response.'
      },
      {
        q: 'Roughly how many words does 1,000 tokens represent?',
        options: ['250 words', '500 words', '750 words', '1,500 words'],
        answer: 2,
        explanation: 'A token is roughly ¾ of a word, so 1,000 tokens ≈ 750 words. This rule of thumb helps estimate costs and context usage.'
      },
      {
        q: 'What does the "temperature" parameter control?',
        options: [
          'How fast Claude responds',
          'The maximum length of Claude\'s response',
          'The randomness and creativity of Claude\'s output (0 = deterministic, higher = more varied)',
          'Whether Claude uses formal or informal language'
        ],
        answer: 2,
        explanation: 'Temperature controls randomness. At 0, Claude gives consistent, deterministic responses. Higher values produce more varied and creative outputs.'
      },
      {
        q: 'Which Claude model would be BEST for processing 10,000 customer support tickets automatically?',
        options: [
          'Opus — use the most capable model for all tasks',
          'Haiku — fastest and cheapest, suitable for high-volume straightforward tasks',
          'The model doesn\'t matter — they all cost the same',
          'You can\'t use the API for batch processing'
        ],
        answer: 1,
        explanation: 'For high-volume, repetitive tasks where top capability isn\'t critical, Haiku provides the best cost and speed efficiency. Save Opus for tasks where maximum quality is essential.'
      },
      {
        q: 'What are "output tokens" in the context of Claude API billing?',
        options: [
          'The words in your prompt sent to Claude',
          'The tokens in Claude\'s response back to you',
          'Special authentication tokens for the API',
          'The tokens used by the system prompt'
        ],
        answer: 1,
        explanation: 'Output tokens are the tokens in Claude\'s response. Input tokens cover your prompt, system prompt, and conversation history. Both are billed separately.'
      },
    ]
  },

  // ─────────────────────────── DAY 11 ───────────────────────────
  {
    id: 11,
    title: 'Claude Code — The CLI Tool',
    module: 'Module 3 · Claude Products',
    emoji: '⌨️',
    estimatedMinutes: 30,
    content: `
<h2>What is Claude Code?</h2>
<p><strong>Claude Code</strong> is an agentic command-line interface (CLI) that runs directly in your terminal. Unlike the Claude.ai chat interface, Claude Code is designed for software development tasks — it can read your files, write and edit code, run commands, and work autonomously across multi-step engineering tasks.</p>
<p>You are using Claude Code right now to learn — this very LMS was built with it.</p>

<h2>How Claude Code is Different</h2>
<p>The key difference from the chat interface is <strong>agency</strong>. Claude Code can:</p>
<ul>
  <li>Read files and explore your entire codebase.</li>
  <li>Edit and create files directly.</li>
  <li>Run bash commands and see the results.</li>
  <li>Search the web (with the right tools).</li>
  <li>Chain multiple steps together to complete complex tasks.</li>
</ul>
<p>In the chat interface, Claude can only work with what you paste. Claude Code can go find the information it needs.</p>

<h2>Key Features</h2>
<ul>
  <li><strong>Context-aware</strong> — Claude Code understands your project structure, file tree, and git history.</li>
  <li><strong>Safe by default</strong> — before taking actions (writing files, running commands), Claude Code asks for permission. You control what it can do autonomously.</li>
  <li><strong>Slash commands</strong> — quick shortcuts like <code>/help</code>, <code>/clear</code>, <code>/review</code>, and many more.</li>
  <li><strong>MCP support</strong> — Model Context Protocol lets Claude Code connect to external tools and data sources.</li>
  <li><strong>IDE integrations</strong> — works with VS Code, JetBrains, and other editors alongside the terminal.</li>
</ul>

<h2>Typical Claude Code Workflows</h2>
<ul>
  <li>"Fix the bug in <code>auth.py</code> on line 47 — here's the error message: ..."</li>
  <li>"Add unit tests for all the functions in <code>utils.js</code>."</li>
  <li>"Refactor the database layer to use async/await throughout."</li>
  <li>"Review the changes on this branch and summarise what was done."</li>
  <li>"Set up a new FastAPI project with the standard folder structure."</li>
</ul>

<h2>Agentic Mode</h2>
<p>In agentic mode, Claude Code can complete multi-step tasks with minimal intervention:</p>
<ol>
  <li>You describe the goal at a high level.</li>
  <li>Claude Code plans its approach.</li>
  <li>It executes — reading files, making changes, running tests — asking for permission on potentially risky actions.</li>
  <li>It reports back with what was done.</li>
</ol>
<p>This is especially powerful for large refactors, adding a new feature across multiple files, or setting up a project from scratch.</p>

<h2>When to Use Claude Code vs Claude.ai</h2>
<ul>
  <li><strong>Claude Code</strong> — when you're doing software development work and need Claude to interact with your actual codebase and filesystem.</li>
  <li><strong>Claude.ai</strong> — for general tasks, writing, research, or when you want a clean chat experience without terminal access.</li>
</ul>

<div class="highlight">
  <strong>Key takeaway:</strong> Claude Code is Claude with hands — it can read, write, and execute in your development environment. It's the fastest way to tackle complex, multi-file software engineering tasks with AI assistance.
</div>
    `,
    resources: [
      { title: 'Claude Code Documentation', url: 'https://docs.anthropic.com/en/docs/claude-code/overview', type: 'docs', duration: '15 min' },
      { title: 'Getting Started with Claude Code', url: 'https://docs.anthropic.com/en/docs/claude-code/quickstart', type: 'docs', duration: '15 min' },
    ],
    quiz: [
      {
        q: 'What is the primary difference between Claude Code and the Claude.ai chat interface?',
        options: [
          'Claude Code uses a different AI model',
          'Claude Code is more expensive',
          'Claude Code is agentic — it can read/write files and run commands in your actual environment',
          'Claude.ai is only for mobile while Claude Code is for desktop'
        ],
        answer: 2,
        explanation: 'The key difference is agency. Claude Code can interact with your real filesystem, run commands, and take multi-step actions. The chat interface can only work with what you paste into it.'
      },
      {
        q: 'What does Claude Code do before taking risky actions like deleting a file?',
        options: [
          'It proceeds immediately without warning',
          'It asks for user confirmation before taking potentially risky actions',
          'It always makes a backup automatically',
          'It refuses all destructive operations'
        ],
        answer: 1,
        explanation: 'Claude Code is safe by default — it asks for permission before taking actions that could be risky or hard to reverse, keeping the human in control.'
      },
      {
        q: 'What is MCP in the context of Claude Code?',
        options: [
          'Maximum Compute Power — a performance setting',
          'Model Context Protocol — a way to connect Claude Code to external tools and data sources',
          'Multi-Claude Processing — running multiple Claude instances at once',
          'My Claude Preferences — a personalisation file'
        ],
        answer: 1,
        explanation: 'MCP (Model Context Protocol) is a protocol that allows Claude Code to connect to external tools, databases, APIs, and other data sources.'
      },
      {
        q: 'Which task is BEST suited to Claude Code rather than Claude.ai chat?',
        options: [
          'Drafting a marketing email',
          'Brainstorming names for a new product',
          'Refactoring database code across 15 files in your actual project',
          'Summarising a news article'
        ],
        answer: 2,
        explanation: 'Multi-file software engineering tasks that require reading, editing, and running code in your actual project are exactly what Claude Code is designed for.'
      },
      {
        q: 'What is a "slash command" in Claude Code?',
        options: [
          'A way to send urgent messages to Anthropic',
          'A keyboard shortcut to divide text into sections',
          'A quick command like /help, /clear, or /review that performs specific actions',
          'A bash script that starts Claude Code'
        ],
        answer: 2,
        explanation: 'Slash commands are shortcuts that trigger specific Claude Code functionality — like /help for assistance, /clear to reset context, or /review to do a code review.'
      },
    ]
  },

  // ─────────────────────────── DAY 12 ───────────────────────────
  {
    id: 12,
    title: 'Tool Use & Function Calling',
    module: 'Module 3 · Claude Products',
    emoji: '🛠️',
    estimatedMinutes: 30,
    content: `
<h2>Extending Claude's Reach</h2>
<p>By default, Claude can only reason over text it has been given. <strong>Tool use</strong> (also called function calling) changes this — it gives Claude the ability to invoke external functions, APIs, and services to get fresh data or take real-world actions.</p>
<p>Tool use is the mechanism that powers everything from "search the web" to "create a calendar event" to "query a database" in AI applications.</p>

<h2>How It Works</h2>
<ol>
  <li><strong>Define tools</strong> — you describe the functions available to Claude (name, description, parameters).</li>
  <li><strong>Claude decides</strong> — when answering a question, Claude determines if it needs to use a tool. If so, it returns a tool call with the parameters it wants to use.</li>
  <li><strong>You run the tool</strong> — your code actually executes the function and returns the result to Claude.</li>
  <li><strong>Claude responds</strong> — Claude uses the tool result to form its final answer.</li>
</ol>
<p>Claude never runs code or calls APIs directly — it <em>requests</em> tool calls and you (or your application) execute them. This keeps humans in control of what actually runs.</p>

<h2>Common Tools in Practice</h2>
<ul>
  <li><strong>Web search</strong> — retrieve up-to-date information from the internet.</li>
  <li><strong>Code execution</strong> — run code and return the output to Claude.</li>
  <li><strong>Database queries</strong> — let Claude query your data with structured results.</li>
  <li><strong>API calls</strong> — interact with services like calendars, email, CRMs.</li>
  <li><strong>File system access</strong> — read or write files (as Claude Code does).</li>
  <li><strong>Calculator</strong> — precise arithmetic without risk of hallucinated numbers.</li>
</ul>

<h2>Defining a Tool</h2>
<p>A tool definition tells Claude what it can do and how to invoke it:</p>
<pre>
name: "get_weather"
description: "Get the current weather for a city"
parameters:
  city: string (required) — the city name
  units: string — "celsius" or "fahrenheit"
</pre>
<p>Claude reads the description and parameters and knows when and how to invoke the tool. Good descriptions are critical — Claude decides whether to use a tool based on its description.</p>

<h2>Parallel Tool Use</h2>
<p>Claude can invoke multiple tools in parallel in a single turn — for example, simultaneously searching for weather in three different cities, then using all the results to answer one question.</p>

<h2>Building Agents with Tools</h2>
<p>Combining tool use with multi-turn conversations creates <strong>agents</strong> — AI systems that can plan, act, and iterate to accomplish goals. An agent might:</p>
<ol>
  <li>Search the web for recent information.</li>
  <li>Read a document from your system.</li>
  <li>Write a summary combining both.</li>
  <li>Send it via email — all in one automated flow.</li>
</ol>

<div class="highlight">
  <strong>Key takeaway:</strong> Tool use is how Claude interacts with the real world — fetching live data, querying systems, and taking actions. Claude requests tools; your code runs them. This design keeps humans in control while dramatically expanding what Claude can accomplish.
</div>
    `,
    resources: [
      { title: 'Tool Use — Anthropic Docs', url: 'https://docs.anthropic.com/en/docs/build-with-claude/tool-use', type: 'docs', duration: '20 min' },
    ],
    quiz: [
      {
        q: 'In Claude\'s tool use, who actually executes the tool/function?',
        options: [
          'Claude runs the function directly on Anthropic\'s servers',
          'The tool runs automatically without any code',
          'Your application code runs the function and returns the result to Claude',
          'The user\'s browser executes the function'
        ],
        answer: 2,
        explanation: 'Claude never executes tools directly. It requests a tool call with parameters; your code runs the actual function and returns the result. This keeps humans in control of what actually executes.'
      },
      {
        q: 'What is the most important part of a tool definition for helping Claude decide when to use it?',
        options: [
          'The parameter names',
          'The tool\'s version number',
          'A clear, accurate description of what the tool does',
          'The return type'
        ],
        answer: 2,
        explanation: 'Claude decides whether and when to use a tool based primarily on its description. A clear, precise description is essential for Claude to invoke the right tool at the right time.'
      },
      {
        q: 'What is one key benefit of giving Claude a "calculator" tool?',
        options: [
          'Claude becomes able to do algebra for the first time',
          'It reduces the risk of hallucinated or incorrect numerical results',
          'It allows Claude to draw graphs',
          'It makes Claude 10x faster'
        ],
        answer: 1,
        explanation: 'A calculator tool ensures arithmetic is computed precisely by actual code, eliminating the risk of Claude making arithmetic errors in its reasoning.'
      },
      {
        q: 'Can Claude invoke multiple tools in a single turn?',
        options: [
          'No — Claude can only use one tool per message',
          'Yes — Claude can invoke multiple tools in parallel',
          'Only if you explicitly tell it to use multiple tools',
          'Only in Claude Code, not the API'
        ],
        answer: 1,
        explanation: 'Claude supports parallel tool use — it can invoke multiple tools simultaneously in a single turn, which is useful for gathering information from several sources at once.'
      },
      {
        q: 'What turns a Claude integration with tools into an "agent"?',
        options: [
          'Using the most expensive Claude model',
          'Having more than 10 tools defined',
          'Combining multi-turn conversation with tool use so Claude can plan, act, and iterate toward a goal',
          'Running Claude on a dedicated server'
        ],
        answer: 2,
        explanation: 'An agent is created when you combine Claude\'s reasoning with tools and multi-turn conversation, enabling it to plan a sequence of actions and iterate until a complex goal is accomplished.'
      },
    ]
  },

  // ─────────────────────────── DAY 13 ───────────────────────────
  {
    id: 13,
    title: 'The Claude Model Family',
    module: 'Module 4 · Advanced Topics',
    emoji: '🗂️',
    estimatedMinutes: 30,
    content: `
<h2>A Family of Models</h2>
<p>Claude isn't a single model — it's a family. Within each generation, Anthropic releases multiple tiers optimised for different trade-offs between capability, speed, and cost. Choosing the right model for the right task makes a significant difference to your results and costs.</p>

<h2>The Three Tiers</h2>
<p>Across Claude generations, the naming convention follows a consistent pattern:</p>

<h3>Haiku — Fast & Efficient</h3>
<ul>
  <li>The fastest and most cost-effective model.</li>
  <li>Best for: high-volume tasks, latency-sensitive applications, simpler classification/extraction, real-time chat responses.</li>
  <li>Trade-off: less capable on complex reasoning and nuanced tasks compared to Sonnet or Opus.</li>
</ul>

<h3>Sonnet — The Sweet Spot</h3>
<ul>
  <li>Balanced capability and speed at a moderate cost.</li>
  <li>Best for: most everyday tasks — coding, writing, analysis, customer support, document processing.</li>
  <li>The recommended starting point for new projects; only move to Opus if you need more capability or Haiku if you need lower cost.</li>
</ul>

<h3>Opus — Maximum Capability</h3>
<ul>
  <li>The most capable and intelligent model, but also the slowest and most expensive.</li>
  <li>Best for: complex reasoning, research, tasks requiring deep analysis, situations where quality is paramount and cost/speed are secondary.</li>
  <li>Reserved for tasks where Sonnet genuinely falls short.</li>
</ul>

<h2>Generations</h2>
<p>Anthropic releases new model generations that improve across the board. The naming follows the pattern: <strong>claude-[model]-[generation]-[date]</strong>. Always use the latest generation for the best results unless you have a specific reason to pin an older version.</p>
<p>As of 2025, the Claude 4 generation is current: Haiku 4.5, Sonnet 4.6, Opus 4.7.</p>

<h2>Context Windows</h2>
<p>All current Claude models support a <strong>200,000 token</strong> context window — roughly 150,000 words or a full novel. This is one of the largest context windows in the industry and enables Claude to process very long documents in a single pass.</p>

<h2>Choosing the Right Model</h2>
<p>A practical decision framework:</p>
<ul>
  <li>Start with <strong>Sonnet</strong> for new projects.</li>
  <li>Move to <strong>Haiku</strong> if you need lower cost, higher speed, or are building high-volume pipelines.</li>
  <li>Move to <strong>Opus</strong> only if Sonnet genuinely doesn't meet your quality bar.</li>
  <li>For agentic tasks (multi-step, autonomous), Sonnet or Opus is usually appropriate; Haiku may miss nuance in complex planning.</li>
</ul>

<h2>Versioning and Stability</h2>
<p>When building production applications, pin to a specific model version (e.g. <code>claude-sonnet-4-6</code>) rather than a floating alias. This ensures your application behaves consistently even when Anthropic releases new model updates.</p>

<div class="highlight">
  <strong>Key takeaway:</strong> Haiku = fast/cheap, Sonnet = balanced (start here), Opus = maximum capability. All current models share a 200K token context window. Start with Sonnet and move up or down based on quality and cost requirements.
</div>
    `,
    resources: [
      { title: 'Claude Model Overview', url: 'https://docs.anthropic.com/en/docs/about-claude/models/overview', type: 'docs', duration: '10 min' },
      { title: 'Anthropic Pricing', url: 'https://www.anthropic.com/pricing', type: 'article', duration: '5 min' },
    ],
    quiz: [
      {
        q: 'Which Claude model tier is best for a high-volume pipeline that needs to process 50,000 short customer messages per day?',
        options: ['Opus — always use the best model', 'Sonnet — the balanced choice', 'Haiku — fastest and most cost-effective for high-volume simple tasks', 'The model doesn\'t matter'],
        answer: 2,
        explanation: 'Haiku is designed for high-volume, cost-sensitive, and latency-sensitive tasks where maximum capability isn\'t required. Processing simple messages at scale is a perfect use case.'
      },
      {
        q: 'What context window do current Claude models support?',
        options: ['16,000 tokens', '32,000 tokens', '100,000 tokens', '200,000 tokens'],
        answer: 3,
        explanation: 'Current Claude models support up to 200,000 tokens — approximately 150,000 words — one of the largest context windows available in the industry.'
      },
      {
        q: 'In the Claude naming convention, what does "Sonnet" represent?',
        options: [
          'The most capable and expensive tier',
          'The fastest and cheapest tier',
          'The balanced middle tier offering good capability at moderate cost and speed',
          'A specialised model for creative writing'
        ],
        answer: 2,
        explanation: 'Sonnet is the balanced middle tier — strong capability, reasonable speed, and moderate cost. It\'s the recommended starting point for most applications.'
      },
      {
        q: 'Why should production applications pin to a specific model version rather than a generic alias?',
        options: [
          'Generic aliases are more expensive',
          'Specific versions are faster',
          'Pinning ensures consistent behaviour even when Anthropic releases new model updates',
          'Generic aliases don\'t work in the API'
        ],
        answer: 2,
        explanation: 'Pinning to a specific version (e.g. claude-sonnet-4-6) guarantees your application\'s behaviour remains stable and predictable when new model versions are released.'
      },
      {
        q: 'Which tier would you choose for a complex research synthesis task where quality is paramount?',
        options: ['Haiku', 'Sonnet (start here and only move up if needed)', 'Opus', 'The cheapest model available'],
        answer: 2,
        explanation: 'When quality is the top priority and cost/speed are secondary concerns, Opus provides the maximum capability. That said, the practical advice is to try Sonnet first and only move to Opus if quality is insufficient.'
      },
    ]
  },

  // ─────────────────────────── DAY 14 ───────────────────────────
  {
    id: 14,
    title: 'AI Safety & Responsible Use',
    module: 'Module 4 · Advanced Topics',
    emoji: '🛡️',
    estimatedMinutes: 30,
    content: `
<h2>Why Safety Matters</h2>
<p>Anthropic was founded on a conviction that AI is one of the most transformative and potentially risky technologies ever developed. Rather than slow down or stop, Anthropic's view is that it's better to have safety-focused labs at the frontier than to cede that ground to developers less focused on safety.</p>
<p>This isn't just philosophy — it drives concrete decisions about how Claude is trained, what it will and won't do, and how Anthropic conducts its research.</p>

<h2>Constitutional AI — A Deeper Look</h2>
<p>We touched on Constitutional AI in Day 2. Here's more depth:</p>
<ul>
  <li>Anthropic writes a <strong>"constitution"</strong> — a set of principles covering helpfulness, harmlessness, honesty, avoiding discrimination, and more.</li>
  <li>During training, Claude is asked to critique its own responses against these principles and revise them.</li>
  <li>This is supplemented with human feedback (RLHF) to align Claude's outputs with human preferences.</li>
  <li>The goal is a model that reasons about ethics rather than just following a blocklist.</li>
</ul>

<h2>Interpretability Research</h2>
<p>One of Anthropic's major research areas is <strong>interpretability</strong> — understanding what is actually happening inside the neural network when Claude processes a prompt and generates a response. This research aims to answer:</p>
<ul>
  <li>What "features" or concepts does the model represent internally?</li>
  <li>How does it make decisions?</li>
  <li>Can we identify and remove dangerous capabilities?</li>
  <li>Can we verify that the model's stated reasoning matches its actual reasoning?</li>
</ul>
<p>This is hard science at the frontier — most of the neural network's internal workings are still not well understood, but Anthropic is making progress.</p>

<h2>How Claude Handles Sensitive Topics</h2>
<p>Claude uses nuanced judgement rather than a simple blocklist. When it encounters a sensitive request, it considers:</p>
<ul>
  <li>The likely population of people making this request — most people asking about medication doses are caregivers, not poisoners.</li>
  <li>The counterfactual impact — is this information freely available elsewhere?</li>
  <li>The potential magnitude of harm vs. the benefit of helping.</li>
  <li>Whether context changes the interpretation (professional context, platform type).</li>
</ul>

<h2>Responsible Use Guidelines for You</h2>
<p>As a user, there are practices that help you and others:</p>
<ul>
  <li><strong>Don't try to bypass safety measures</strong> — elaborate jailbreaking attempts erode trust and work against the goal of beneficial AI.</li>
  <li><strong>Verify important outputs</strong> — Claude can be wrong; for medical, legal, financial, or safety-critical decisions, always consult qualified professionals.</li>
  <li><strong>Disclose AI use appropriately</strong> — when submitting AI-assisted work, be transparent in contexts where that matters (academia, journalism, etc.).</li>
  <li><strong>Don't use Claude to deceive</strong> — generating fake reviews, impersonating others, or creating disinformation undermines trust.</li>
  <li><strong>Think about downstream effects</strong> — AI-generated content at scale can affect public discourse; be thoughtful about how you deploy it.</li>
</ul>

<h2>The Future</h2>
<p>Anthropic continues research into making AI systems more capable, interpretable, and safe. Areas of active work include:</p>
<ul>
  <li>Scalable oversight — ensuring humans can effectively supervise AI even as it becomes more capable.</li>
  <li>Alignment research — ensuring AI systems pursue the goals we actually want.</li>
  <li>Evaluation methods — better ways to assess AI safety before deployment.</li>
</ul>

<div class="highlight">
  <strong>Key takeaway:</strong> Anthropic's safety focus is genuine and central to Claude's design. As a user, you partner with that mission by using Claude responsibly, verifying important outputs, and being transparent about AI use. Safety and helpfulness are not opposites — they're both necessary for AI to be genuinely beneficial.
</div>
    `,
    resources: [
      { title: 'Anthropic Safety Research', url: 'https://www.anthropic.com/research', type: 'article', duration: '15 min' },
      { title: 'Anthropic\'s Core Views', url: 'https://www.anthropic.com/company', type: 'article', duration: '10 min' },
      { title: 'Claude Usage Policy', url: 'https://www.anthropic.com/legal/aup', type: 'article', duration: '5 min' },
    ],
    quiz: [
      {
        q: "What is Anthropic's stated reason for building advanced AI despite believing it could be dangerous?",
        options: [
          'To make profit as quickly as possible',
          'They believe it\'s better to have safety-focused labs at the frontier than to cede that ground to less safety-focused developers',
          'They don\'t think AI is actually dangerous',
          'Government regulations require them to continue development'
        ],
        answer: 1,
        explanation: "Anthropic's view is that if powerful AI is coming regardless, it's better to have safety-focused researchers at the frontier shaping how it develops."
      },
      {
        q: 'What is "interpretability" research in AI?',
        options: [
          'Research into making AI systems speak more languages',
          'Studying how to make AI responses easier to read',
          'Research into understanding what is happening inside neural networks when they process inputs and make decisions',
          'Research into making AI legal interpretations more accurate'
        ],
        answer: 2,
        explanation: 'Interpretability research aims to understand the internal workings of neural networks — what concepts the model represents and how it arrives at its outputs.'
      },
      {
        q: 'When Claude encounters a sensitive request, which factor does it consider?',
        options: [
          'Whether the user has paid for a Pro subscription',
          'Only the exact words in the request, nothing else',
          'The likely population of people making this request and the potential magnitude of harm vs benefit',
          'Whether the same question has been asked before'
        ],
        answer: 2,
        explanation: 'Claude uses contextual judgement — considering who is likely asking, what the realistic harm potential is, counterfactual impact, and other factors — rather than a simple keyword blocklist.'
      },
      {
        q: 'Which of these is responsible use of Claude?',
        options: [
          'Using Claude to write fake product reviews for your business',
          'Using Claude to help draft content, then verifying facts and adding your expertise before publishing',
          'Trying elaborate prompting techniques to get Claude to ignore its safety guidelines',
          'Submitting Claude-written essays as fully your own work in contexts where AI use should be disclosed'
        ],
        answer: 1,
        explanation: 'Using Claude as a drafting and research aid, then verifying and enhancing the output with your own expertise and disclosure where appropriate, is exactly the responsible use pattern.'
      },
      {
        q: 'What does "scalable oversight" mean in AI safety research?',
        options: [
          'Using bigger computers to run AI models',
          'Research into ensuring humans can effectively supervise AI systems even as those systems become more capable than us',
          'Scaling the number of human employees at AI companies',
          'Making AI systems respond faster at scale'
        ],
        answer: 1,
        explanation: 'Scalable oversight addresses one of the core challenges of advanced AI: how do humans maintain meaningful oversight and control when AI systems become more capable than humans at many tasks?'
      },
    ]
  },
];
