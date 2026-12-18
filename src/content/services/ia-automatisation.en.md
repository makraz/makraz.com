---
slug: ia-automatisation
lang: en
kind: leaf
pillar: developpement
order: 9
title: "AI & automation"
seoTitle: "AI integration and process automation"
lead: "Hand repetitive tasks to machines, and plug an AI model in where it saves time — with guardrails, not a demo."
included:
  - title: Workflow automation
    description: "Connecting the tools you already use so that data entry, a follow-up or a report happens without copy-and-paste."
  - title: Assistants on your own documents
    description: "An assistant that answers from your procedures, knowledge base or support history, and cites its sources."
  - title: Document and form processing
    description: "Extracting and sorting the information in a quote, an invoice or a form, with a human check where a mistake is costly."
  - title: Adding an AI model to your product
    description: "Plugging a language-model API into an existing web or mobile app: model choice, costs, limits, and what happens when it fails."
steps:
  - title: Spot
    description: "Which tasks come back every week, how long they take, and which ones tolerate no mistakes."
  - title: Prototype
    description: "A short trial on your real data, to learn whether AI helps before investing further."
  - title: Build
    description: "Going live with logging, cost limits and access restricted to the data the tool actually needs."
  - title: Measure
    description: "Tracking time saved and errors, then adjusting — or removing the tool if it does not do the job."
engagement:
  model: "A fixed-price prototype to test the idea, then fixed price or time and materials for production. AI provider accounts and keys stay in your name."
  drivers: "The number of tools to connect, the quality and sensitivity of your data, the processing volume, and how much human review is needed."
faq:
  - q: "Do you use these tools yourselves?"
    a: "Yes. We work every day with AI agents, isolated in containers we built, and with instruction sets we wrote to plan, code and review. We document how they work on our blog."
  - q: "Does our data go to an AI provider?"
    a: "Only what you agree to send. We limit what the tool can read, choose plans that do not train models on your data, and write it down before we start."
  - q: "What if the AI gets it wrong?"
    a: "It sometimes will. That is why we keep a human check on decisions that matter, and a fallback when the model is not sure of its answer."
---

We use AI in our own work before we offer it. Our development agents run in an isolated container with filtered outbound traffic — [ddev-claude](/en/blog/ddev-claude), a tool we built for our projects. And we plan, code and review with instructions written for those agents, described in [our post on Claude Code skills](/en/blog/claude-code-skills).

What we learned applies to your projects: a useful AI tool is a limited one. It reads only what it needs, leaves a record of what it does, and a person stays in charge of what matters. That is how we design every automation.
