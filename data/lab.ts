import type { ProjectId } from "./portfolio";

export const architecture: Record<ProjectId, readonly [string, string][]> = {
  codesense: [
    [
      "Editor",
      "A developer submits a snippet for review. The original stays visible for comparison.",
    ],
    [
      "Reviewer",
      "The review agent diagnoses a bug, explains the failure and proposes a patch. Monaco shows the change as a diff.",
    ],
    [
      "Evaluation",
      "A second model scores the review. Deterministic checks handle conditions that have an unambiguous answer.",
    ],
    [
      "History",
      "Prisma writes review results to PostgreSQL. The dashboard shows score trends and recurring bug types.",
    ],
  ],
  sentinel: [
    [
      "Simulator",
      "The simulator generates normal traffic, congestion and attacks across multiple gateways.",
    ],
    [
      "Gateways",
      "Each gateway uses local traffic to update a reinforcement learning policy with PPO or A2C.",
    ],
    [
      "Aggregation",
      "The coordinator merges local policy updates into a shared model. Raw traffic stays at each gateway.",
    ],
    [
      "Evaluation",
      "Precision and recall capture different kinds of detection errors. Reward stability shows how the policy behaves across rounds.",
    ],
  ],
  chat: [
    [
      "Composer",
      "React renders the active conversation. Zustand keeps track of the selected contact and messages.",
    ],
    [
      "API",
      "The browser submits the message to an Express route on the Node.js server.",
    ],
    [
      "Storage",
      "MongoDB keeps messages available when either person comes back to the conversation.",
    ],
    [
      "Delivery",
      "Socket.IO sends events to connected clients so messages and presence can update immediately.",
    ],
  ],
  veda: [
    [
      "Brief",
      "The teacher chooses a grade, subject, marks and question types. Course material is optional.",
    ],
    [
      "Queue",
      "Express adds a generation job to a Redis-backed BullMQ queue so the request can return promptly.",
    ],
    [
      "Worker",
      "A worker uses Gemini to generate the assessment. Socket.IO sends progress back to the teacher.",
    ],
    [
      "Paper",
      "The dashboard lets the teacher revisit an assessment and export a formatted PDF.",
    ],
  ],
  light: [
    [
      "Input",
      "The app resizes the dark photo to 384 × 384 pixels for inference.",
    ],
    [
      "U-Net",
      "The encoder extracts features at different scales. Skip connections carry fine detail into the decoder.",
    ],
    [
      "Attention",
      "Channel and spatial attention weight the features and image regions used during reconstruction.",
    ],
    [
      "Output",
      "The app scales the enhanced image back to its original dimensions. Compare highlights and textures with the reference.",
    ],
  ],
  dpi: [
    [
      "Capture",
      "The reader walks a PCAP file and extracts addresses, ports and transport protocol.",
    ],
    [
      "Dispatch",
      "A hash of these five fields routes packets from the same flow to the same worker.",
    ],
    [
      "Worker",
      "The worker tracks connection state and looks for a TLS server name or HTTP host when available.",
    ],
    [
      "Rules",
      "The policy determines which packets are forwarded to the output capture and which are filtered.",
    ],
  ],
};

export const notes = [
  {
    slug: "testing-a-fix",
    project: "codesense",
    category: "AI evaluation",
    title: "The test that catches a convincing fix",
    intro:
      "A function should return the first name in a list, or null for an empty list. A one-character change can stop the crash and still fail the task.",
    sections: [
      [
        "Start with the contract",
        "In the CodeSense demo, items[0].name works for a list containing Byte. With an empty list, the lookup returns undefined and reading its name throws. Optional chaining looks like an obvious fix. Try predicting the exact value of items[0]?.name for that empty list.",
      ],
      [
        "Check the return value",
        "The expression now returns undefined. The caller asked for null. A test that only checks for an exception would let the patch through. I check the value against an expected result for each input. The patch in the demo uses items[0]?.name ?? null.",
      ],
      [
        "Try to break the better patch",
        "Add a third case with an empty string as the first name. If the contract allows an empty name, replacing ?? with || would quietly turn valid data into null. This is a useful regression test because it distinguishes two fixes that pass the original cases.",
      ],
      [
        "Separate the verdicts",
        "A reviewer can explain whether the diagnosis is clear and complete. When the expected result is known, running the example gives a reproducible verdict on that behavior. Keeping those two signals separate makes a failed review easier to diagnose.",
      ],
    ],
  },
  {
    slug: "one-missing-gateway",
    project: "sentinel",
    category: "Federated learning",
    title: "What changes when a gateway drops out?",
    intro:
      "Three gateways send a single weight each. Switch one off and the shared result changes, even if the other gateways learned nothing new.",
    sections: [
      [
        "Run one round",
        "In the Sentinel demo the updates are 0.36, 0.57 and 0.93. With equal weight for each gateway, their mean is 0.62. Disconnect the third gateway, merge again and the mean drops to 0.465 before rounding.",
      ],
      [
        "Look at who participated",
        "The two remaining values are unchanged. The shift comes entirely from which gateways reported. In a larger experiment I would log active participants alongside each round’s metrics. Otherwise a plot can make a change in participation look like a learning breakthrough.",
      ],
      [
        "Measure detection separately",
        "This example reduces a policy to one number to make aggregation visible. To judge detection, replay normal, congested and attack scenarios. Track missed attacks through recall and false alarms through precision. A stable average alone tells you neither.",
      ],
    ],
  },
  {
    slug: "low-light-detail",
    project: "light",
    category: "Computer vision",
    title: "Where did the roof tiles go?",
    intro:
      "Brightening a dark village makes the buildings easier to see. Zoom in on the highlights and some of the texture can disappear.",
    sections: [
      [
        "Compare three images",
        "Start with the village in the Low Light demo. Drag the divider across the roof and windows. Switch to the reference image and repeat the movement. The first comparison reveals what became visible. The second shows which details still differ from the well-lit scene.",
      ],
      [
        "Follow the pixels",
        "The app resizes each input to 384 × 384. Several tiny features can collapse into one pixel before the network sees them. Scaling the prediction back up restores the dimensions, but the fine detail may already be gone. Attention can weight the features still present.",
      ],
      [
        "Read a score in context",
        "The notebook reports a peak signal-to-noise ratio of 15.27 dB for the village and 26.05 dB for the flowers. Those are two individual examples. For an experiment on resolution, I’d hold the input set and reference crops fixed and compare errors in highlights and shadows separately.",
      ],
    ],
  },
] as const;
