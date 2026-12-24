import { selectedProjects, type ProjectId } from "../data/portfolio";

// Labelled examples for a small nearest-neighbour recommender. Keep inference
// in the browser, so project matching works offline and needs no credentials.
const examples: Record<ProjectId, string[]> = {
  codesense: [
    "ai llm generative artificial intelligence agent evaluation reasoning",
    "review quality debugging developer productivity scoring reliability",
    "typescript nextjs prisma postgres postgresql database",
  ],
  sentinel: [
    "ml machine learning deep reinforcement research federated distributed",
    "network security privacy anomaly detection python pytorch",
    "data science networks training",
  ],
  chat: [
    "fullstack web development",
    "frontend backend react node javascript mongodb",
    "real time messaging sockets presence ui ux responsive interfaces",
  ],
  veda: [
    "education edtech exam generation classroom assistant",
    "queue queues background jobs worker workers redis bullmq asynchronous processing",
    "gemini pdf document teaching",
  ],
  light: [
    "vision photos pictures low light image restoration enhancement",
    "deep learning images tensorflow unet attention photography",
  ],
  dpi: [
    "systems programming cplusplus performance multithreading infrastructure",
    "networking low level traffic protocols tcp pcap tls packets concurrency",
  ],
};
export const pitch: Record<ProjectId, string> = {
  codesense:
    "Start with the empty-list bug. The demo shows how to verify a generated fix, and the project page explains the separate review and scoring steps.",
  sentinel:
    "Disconnect one gateway before merging. It’s a small example of how the participating clients affect a shared model.",
  chat: "Follow a message from React through the Node.js API to MongoDB and Socket.IO. It’s a good way to see both sides of the app.",
  veda: "Look at the queue and worker. They let teachers follow generation progress while a paper is being prepared.",
  light:
    "Compare the village with the reference photo. The highlights show where the model still loses detail.",
  dpi: "Change the traffic rule and run a trace. The architecture explains why packets in a flow stay with the same worker.",
};

function tokens(text: string) {
  return new Set(
    text
      .replace(/full stack/g, "fullstack")
      .replace(/front end/g, "frontend")
      .replace(/back end/g, "backend")
      .replace(/c plus plus/g, "cplusplus")
      .replace(/next js/g, "nextjs")
      .split(" "),
  );
}
const samples = selectedProjects.flatMap((p) =>
  examples[p.id].map((example) => ({ id: p.id, terms: tokens(example) })),
);
const weights = new Map<string, number>();
for (const { terms } of samples)
  for (const word of terms) weights.set(word, (weights.get(word) ?? 0) + 1);
for (const [word, count] of weights)
  weights.set(word, Math.log(1 + samples.length / count) ** 2);

export function rankProjects(text: string) {
  const query = tokens(text);
  const scores = new Map<ProjectId, number>();
  // TF-IDF cosine ranking. Query length is constant across all examples.
  for (const { id, terms } of samples) {
    let dot = 0,
      norm = 0;
    for (const term of terms) {
      const w = weights.get(term)!;
      norm += w;
      if (query.has(term)) dot += w;
    }
    if (dot)
      scores.set(id, Math.max(scores.get(id) ?? 0, dot / Math.sqrt(norm)));
  }
  return [...scores.keys()].sort((a, b) => scores.get(b)! - scores.get(a)!);
}
