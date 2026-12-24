import { selectedProjects, type ProjectId } from "../data/portfolio";
import { rankProjects, pitch } from "./recommend";
import { architecture } from "../data/lab";

// Each key also names its matching recording in public/byte.
export const replies = {
  welcome:
    "Hi, I’m Byte, your lab guide! Ask me about Ayush, or pick a project to explore.",
  about:
    "Ayush Yadav is a software engineer. He builds full-stack apps and tests how well AI agents solve real problems.",
  projects:
    "There are six demos on the workbench. Try finding a bug in CodeSense, or see a dark photo come to life.",
  codesense:
    "CodeSense reviews code, suggests fixes, and checks the quality of its own advice. Try running the tests yourself.",
  sentinel:
    "Sentinel helps network gateways learn from each other. They share model updates while keeping their raw traffic private.",
  chat: "Ayush built a real-time chat app. You can send messages and see who’s online without refreshing the page.",
  veda: "VedaAI helps teachers turn course material into printable question papers. You can try a short quiz here.",
  light:
    "Ayush trained a model to brighten dark photos. Drag the slider to compare the original image with the result.",
  dpi: "His packet inspection engine uses C++ to process network traffic. Try changing a rule to see which packets get through.",
  experience:
    "At Xelron, Ayush tested AI coding agents. He designed over 30 edge cases to check whether an agent had actually solved a task.",
  skills:
    "Ayush works with Python and PyTorch for machine learning, and TypeScript, React, and Node for web apps. He also writes C++.",
  education:
    "Ayush studied computer science and engineering at MNNIT Allahabad. He graduated in 2026.",
  achievements:
    "He’s solved over 500 problems on LeetCode and reached Specialist on Codeforces. His peak LeetCode rating is 1631.",
  contact:
    "You can reach Ayush by email or on LinkedIn. I’ve put both links here for you.",
  resume: "Here’s Ayush’s résumé. You can download the PDF to read it later.",
  hire: "Ayush is open to AI engineering roles. Send him a little about your team and the work you have in mind.",
  links:
    "Here are his profiles. GitHub is a good place to explore more of his code.",
  campus:
    "Outside the lab, Ayush served as a lance corporal in the National Cadet Corps. Flip the campus photo for his story.",
  thanks: "You’re welcome! Have fun exploring the lab.",
  unknown:
    "I don’t have that detail. I can help with projects, experience, skills, or getting in touch.",
  stack:
    "Here’s the technology behind that project, along with its source code.",
} as const;

export type Topic = keyof typeof replies;
export type Answer = {
  topic: Topic;
  project?: ProjectId;
  insight?: string;
  compare?: ProjectId[];
};

const projectNames: Record<ProjectId, RegExp> = {
  codesense:
    /\b(code ?sense|code ?scents|code ?cents|code ?review\w*|bugs?|debug\w*|review code|first project)\b/,
  sentinel:
    /\b(sentinel|sentinal|federated|network (security|defen[cs]e)|reinforcement learning|second project)\b/,
  chat: /\b(real ?time( chat)?|chat (app|project|demo)|messaging|socket ?io|third project)\b|^chat$/,
  veda: /\b(ve[dt]a( ?ai)?|vida ai|quiz\w*|assessment\w*|teachers?|question papers?|fourth project)\b/,
  light:
    /\b(low ?light|dark (photos?|images?)|enhanc\w*|computer vision|image\w*|photos?|fifth project)\b/,
  dpi: /\b(d ?p ?i|inspection|packets?|traffic filter\w*|sixth project)\b/,
};

const topics: [Topic, RegExp][] = [
  ["resume", /\b(resume|cv|curriculum vitae|pdf|resumay)\b/],
  [
    "contact",
    /\b(contact|e ?mail|reach|message|talk to|connect|phone|get in touch|write to)\b/,
  ],
  ["links", /\b(git ?hub|linked ?in|profiles?|socials?|repositories|repos?)\b/],
  [
    "hire",
    /\b(hir\w+|availab\w+|open to|work with|job\w*|recruit\w*|opportunit\w*|freelanc\w*|collaborat\w*)\b/,
  ],
  [
    "campus",
    /\b(ncc|cadet|campus|hobbies|outside|leadership|extracurricular\w*)\b/,
  ],
  [
    "education",
    /\b(college|education|university|academic\w*|degree|study|studied|school|graduat\w*|mnnit|allahabad|b ?tech)\b/,
  ],
  [
    "achievements",
    /\b(leet ?code|code ?forces|contest\w*|competitive|dsa|achievements?|ratings?|rank\w*|problems solved|coding problems)\b/,
  ],
  [
    "experience",
    /\b(experience\w*|intern(ship)?s?|interned|[xz]elron|work(ed)? (at|history|experience)|where (did|does|has) .{1,30} work(ed)?|career|previous work|coding agents?|benchmark\w*|evaluation|employer|company|edge cases?)\b/,
  ],
  [
    "projects",
    /\b(projects?|demos?|workbench|built|builds?|portfolio|show (me )?(his |your )?work|creat\w*|made|showcase)\b|^work$/,
  ],
  [
    "skills",
    /\b(skills?|technolog\w*|tech|stack|tool\w*|languages?|framework\w*|expertise|python|typescript|javascript|react|next ?js|node ?js|postgres\w*|docker|aws|machine learning|ai|llm\w*|full ?stack|backend|front ?end|c plus plus)\b/,
  ],
  [
    "about",
    /\b(about (ayush|him|you|yourself|the developer)|who (is|s) (ayush|he|the developer)|based|where (is|does)|location|live|city|bengaluru|bangalore|background|introduce|introduction|overview|bio|what does (ayush|he) do|what do you do)\b|^(ayush( yadav)?|about)$/,
  ],
  ["thanks", /\b(thank\w*|thx|bye|great|awesome|cool)\b/],
  [
    "welcome",
    /\b(hi|hey|hello|help|namaste|who are you|what can you do|good (morning|evening|afternoon))\b|^(byte|start)$/,
  ],
];

export function answerQuestion(question: string, previous?: ProjectId): Answer {
  const q = question
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\b(ayus+h|aayush|aayushh|ayus)\b/g, "ayush")
    .replace(/c\+\+/g, "c plus plus")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
  const mentioned = selectedProjects.filter((project) =>
    projectNames[project.id].test(q),
  );
  if (mentioned.length > 1)
    return { topic: "projects", compare: mentioned.map((p) => p.id) };
  const id = mentioned[0]?.id;
  const recommend =
    /\b(recommend\w*|best|strongest|flagship|suggest\w*|which (one|project)|start with|where (should|do) i start|pick one|showcase for|what should i (try|see|look|explore))\b/.test(
      q,
    );
  const ranked = rankProjects(q);
  const role =
    /\b(roles?|hiring|recruit\w*|position|looking for|interested in|jobs?|engineer|developer|what about|how about)\b/.test(
      q,
    );
  const wantsDemo =
    /\b(projects?|demos?|examples?|sample|show me|what did he build)\b/.test(q);
  const focus = id ?? previous;
  if (
    focus &&
    /\b(architecture|how (does|did) (it|this|that|the)|how it works|pipeline|under the hood|tell me more|design|walk me through|how was it built|explain it|challenges?|trade offs?|why (it|this|that)|why this one|what makes)\b/.test(
      q,
    ) &&
    !/\b(where|education|experience|intern|job|contact|other project)\b/.test(
      q,
    ) &&
    (!ranked.length || ranked[0] === focus || id)
  ) {
    const p = selectedProjects.find((p) => p.id === focus)!;
    const detail = /challenge|trade off/.test(q)
      ? p.details[2].text
      : /why |what makes/.test(q)
        ? pitch[focus]
        : architecture[focus].map(([title]) => title).join(" → ") +
          ". " +
          p.details[1].text;
    return { topic: id ?? "stack", project: focus, insight: detail };
  }
  if (
    !id &&
    !/\b(contact|e ?mail|resume|cv|salary|available|availability|open to|college|internship|where did|best way|reach|linkedin|github|where is)\b/.test(
      q,
    ) &&
    (!q.includes("experience") || recommend || wantsDemo) &&
    (recommend || (ranked.length && (wantsDemo || role)) || (role && wantsDemo))
  ) {
    const project = ranked[0] ?? "codesense";
    return { topic: project, project, insight: pitch[project] };
  }
  if (
    !id &&
    /\bwho (built|created|made|designed)\b/.test(q) &&
    !q.includes("project")
  )
    return { topic: "about" };
  if (!id && /\b(who (are you|is byte)|what can you do)\b/.test(q))
    return { topic: "welcome" };
  if (
    (id || previous) &&
    /\b(stack|frameworks?|technologies|tools?|languages?|built (with|using|in)|build (it|that|this) (with|using|in)|made with|tech|libraries|source|repo|github|what did he use|how (did .{1,20} build|was it built))\b/.test(
      q,
    ) &&
    !/\b(his (skills|github)|ayush s github|other projects|profile|contact)\b/.test(
      q,
    )
  ) {
    return { topic: "stack", project: id ?? previous };
  }
  if (id)
    return {
      topic: id,
      project: id,
      insight: recommend ? pitch[id] : undefined,
    };
  if (
    previous &&
    /\b(next|another|different)( one| project| demo)?$|\b(next|another|different) (one|project|demo)\b/.test(
      q,
    )
  ) {
    const next =
      (selectedProjects.findIndex((p) => p.id === previous) + 1) %
      selectedProjects.length;
    const project = selectedProjects[next].id;
    return { topic: project, project };
  }
  if (
    previous &&
    /\b(more about (it|that)|tell me more|how does it work|open it|show it|try it|this project)\b/.test(
      q,
    )
  ) {
    return { topic: "stack", project: previous };
  }
  if (
    previous &&
    /\b(what else|any alternatives|similar|other options|another like|second choice)\b/.test(
      q,
    )
  ) {
    const related: Record<ProjectId, ProjectId> = {
      codesense: "sentinel",
      sentinel: "light",
      light: "sentinel",
      veda: "codesense",
      dpi: "sentinel",
      chat: "veda",
    };
    const project = related[previous];
    return { topic: project, project, insight: pitch[project] };
  }
  const match = topics.find(([, pattern]) => pattern.test(q));
  if (!match && ranked.length) {
    const project = ranked[0];
    return { topic: project, project, insight: pitch[project] };
  }
  return { topic: match?.[0] ?? "unknown" };
}
