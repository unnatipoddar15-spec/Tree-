const treeData = {
  "meta": {
    "version": "1.0",
    "name": "Daily Reflection Tree",
    "description": "A deterministic end-of-day reflection tool covering three psychological axes: Locus of Control, Orientation (Contribution vs Entitlement), and Radius of Concern (Self-centric vs Altrocentric).",
    "axes": {
      "axis1": {
        "name": "Locus",
        "spectrum": "Victim ↔ Victor",
        "poles": ["external", "internal"]
      },
      "axis2": {
        "name": "Orientation",
        "spectrum": "Entitlement ↔ Contribution",
        "poles": ["entitlement", "contribution"]
      },
      "axis3": {
        "name": "Radius",
        "spectrum": "Self-centric ↔ Altrocentric",
        "poles": ["self", "others"]
      }
    }
  },
  "nodes": [

    {
      "id": "START",
      "parentId": null,
      "type": "start",
      "text": "Good evening. Take a breath. You made it through another day — let's look at it together. This will take about 5 minutes. There are no right answers, only honest ones.",
      "options": null,
      "target": "A1_OPEN",
      "signal": null
    },

    {
      "id": "A1_OPEN",
      "parentId": "START",
      "type": "question",
      "text": "Let's start simply. If you had to describe today in one word, which feels most true?",
      "options": [
        { "label": "Productive", "value": "Productive" },
        { "label": "Tough", "value": "Tough" },
        { "label": "Mixed", "value": "Mixed" },
        { "label": "Frustrating", "value": "Frustrating" }
      ],
      "target": "A1_D1",
      "signal": null
    },

    {
      "id": "A1_D1",
      "parentId": "A1_OPEN",
      "type": "decision",
      "text": null,
      "options": [
        { "condition": "answer=Productive|Mixed", "target": "A1_Q_AGENCY_HIGH" },
        { "condition": "answer=Tough|Frustrating", "target": "A1_Q_AGENCY_LOW" }
      ],
      "target": null,
      "signal": null
    },

    {
      "id": "A1_Q_AGENCY_HIGH",
      "parentId": "A1_D1",
      "type": "question",
      "text": "You described today as \"{A1_OPEN.answer}\". When things went well, what was mostly behind it?",
      "options": [
        { "label": "I had prepared and knew what I was doing", "value": "prepared" },
        { "label": "I adapted quickly when plans shifted", "value": "adapted" },
        { "label": "The timing and circumstances worked out", "value": "luck" },
        { "label": "Someone else stepped up and helped", "value": "others_helped" }
      ],
      "target": "A1_D2_HIGH",
      "signal": null
    },

    {
      "id": "A1_D2_HIGH",
      "parentId": "A1_Q_AGENCY_HIGH",
      "type": "decision",
      "text": null,
      "options": [
        { "condition": "answer=prepared|adapted", "target": "A1_Q_SETBACK_INT" },
        { "condition": "answer=luck|others_helped", "target": "A1_Q_SETBACK_EXT" }
      ],
      "target": null,
      "signal": null
    },

    {
      "id": "A1_Q_AGENCY_LOW",
      "parentId": "A1_D1",
      "type": "question",
      "text": "You described today as \"{A1_OPEN.answer}\". When things got hard, what was your first instinct?",
      "options": [
        { "label": "Look for what I could still control or change", "value": "control" },
        { "label": "Wait for things to improve or someone to step in", "value": "wait" },
        { "label": "Push through alone without asking for help", "value": "push" },
        { "label": "Feel like the situation was just working against me", "value": "stuck" }
      ],
      "target": "A1_D2_LOW",
      "signal": null
    },

    {
      "id": "A1_D2_LOW",
      "parentId": "A1_Q_AGENCY_LOW",
      "type": "decision",
      "text": null,
      "options": [
        { "condition": "answer=control|push", "target": "A1_Q_SETBACK_INT" },
        { "condition": "answer=wait|stuck", "target": "A1_Q_SETBACK_EXT" }
      ],
      "target": null,
      "signal": null
    },

    {
      "id": "A1_Q_SETBACK_INT",
      "parentId": null,
      "type": "question",
      "text": "Think of one specific moment today that didn't go as planned. Looking back now, was there any decision — even a small one — that was yours to make?",
      "options": [
        { "label": "Yes — I can see it clearly now", "value": "yes_clear" },
        { "label": "Maybe — I hadn't thought of it that way", "value": "maybe" },
        { "label": "Not really — it was out of my hands", "value": "no" },
        { "label": "I'm not sure yet", "value": "unsure" }
      ],
      "target": "A1_D3",
      "signal": "axis1:internal"
    },

    {
      "id": "A1_Q_SETBACK_EXT",
      "parentId": null,
      "type": "question",
      "text": "Today felt like things were pulling against you. When something went wrong, what took up the most mental space?",
      "options": [
        { "label": "What others should have done differently", "value": "others_fault" },
        { "label": "Circumstances I couldn't have predicted", "value": "circumstances" },
        { "label": "What I could have done differently", "value": "self_reflection" },
        { "label": "Just getting through to tomorrow", "value": "survival" }
      ],
      "target": "A1_D3",
      "signal": "axis1:external"
    },

    {
      "id": "A1_D3",
      "parentId": null,
      "type": "decision",
      "text": null,
      "options": [
        { "condition": "signal=axis1:internal", "target": "A1_R_INTERNAL" },
        { "condition": "signal=axis1:external AND answer=self_reflection|maybe|yes_clear", "target": "A1_R_TURNING" },
        { "condition": "signal=axis1:external", "target": "A1_R_EXTERNAL" }
      ],
      "target": null,
      "signal": null
    },

    {
      "id": "A1_R_INTERNAL",
      "parentId": "A1_D3",
      "type": "reflection",
      "text": "You stayed in the driver's seat today — even when the road got rough. That's not the same as controlling everything. It means you kept asking \"what can I do here?\" rather than \"why is this happening to me?\"\n\nAgency isn't about outcomes. It's about the stance you bring.",
      "options": null,
      "target": "BRIDGE_1_2",
      "signal": "axis1:internal"
    },

    {
      "id": "A1_R_TURNING",
      "parentId": "A1_D3",
      "type": "reflection",
      "text": "Today pulled you outward — toward what others did or didn't do, toward the friction of circumstances. That's a natural response to a hard day.\n\nBut you just noticed something: somewhere in there, you had a hand in it. That noticing — small as it feels — is where agency lives.",
      "options": null,
      "target": "BRIDGE_1_2",
      "signal": "axis1:internal"
    },

    {
      "id": "A1_R_EXTERNAL",
      "parentId": "A1_D3",
      "type": "reflection",
      "text": "Today felt like it happened *to* you more than *with* you. That's worth sitting with — not as self-blame, but as a question: where was the version of you that had a choice?\n\nIt might have been a tiny choice. What to say next. Whether to ask. Whether to let it go. Those moments are always there.",
      "options": null,
      "target": "BRIDGE_1_2",
      "signal": "axis1:external"
    },

    {
      "id": "BRIDGE_1_2",
      "parentId": null,
      "type": "bridge",
      "text": "Now let's shift from *how you handled things* — to *what you gave today*.",
      "options": null,
      "target": "A2_OPEN",
      "signal": null
    },

    {
      "id": "A2_OPEN",
      "parentId": "BRIDGE_1_2",
      "type": "question",
      "text": "Think about your interactions today — with colleagues, managers, reports, or anyone you worked alongside. Which of these feels most like a moment you actually had?",
      "options": [
        { "label": "I helped someone with something that wasn't strictly my job", "value": "helped_extra" },
        { "label": "I did my work and expected others to do theirs", "value": "own_lane" },
        { "label": "I felt I deserved more recognition than I got", "value": "recognition" },
        { "label": "I shared knowledge or context someone else needed", "value": "shared_knowledge" }
      ],
      "target": "A2_D1",
      "signal": null
    },

    {
      "id": "A2_D1",
      "parentId": "A2_OPEN",
      "type": "decision",
      "text": null,
      "options": [
        { "condition": "answer=helped_extra|shared_knowledge", "target": "A2_Q_CONTRIBUTION" },
        { "condition": "answer=own_lane|recognition", "target": "A2_Q_ENTITLEMENT" }
      ],
      "target": null,
      "signal": null
    },

    {
      "id": "A2_Q_CONTRIBUTION",
      "parentId": "A2_D1",
      "type": "question",
      "text": "That's interesting — you gave something. When you did that, what was your internal experience?",
      "options": [
        { "label": "It felt natural — I didn't think twice", "value": "natural" },
        { "label": "I noticed it, and felt good about it", "value": "noticed_good" },
        { "label": "I did it but quietly hoped it would be recognized", "value": "hoped_noticed" },
        { "label": "I did it even though I was stretched thin myself", "value": "gave_anyway" }
      ],
      "target": "A2_D2",
      "signal": "axis2:contribution"
    },

    {
      "id": "A2_Q_ENTITLEMENT",
      "parentId": "A2_D1",
      "type": "question",
      "text": "Be honest with yourself for a moment. At some point today, did you catch yourself keeping score — tracking what you gave versus what came back?",
      "options": [
        { "label": "Yes — I was aware of the imbalance", "value": "yes_aware" },
        { "label": "Probably, but I didn't think of it that way at the time", "value": "probably" },
        { "label": "Not really — I was just focused on getting work done", "value": "not_really" },
        { "label": "No — I give without expecting anything back", "value": "no_expectation" }
      ],
      "target": "A2_D2",
      "signal": "axis2:entitlement"
    },

    {
      "id": "A2_D2",
      "parentId": null,
      "type": "decision",
      "text": null,
      "options": [
        { "condition": "signal=axis2:contribution AND answer=natural|gave_anyway", "target": "A2_Q_DISCRETIONARY" },
        { "condition": "signal=axis2:contribution AND answer=hoped_noticed|noticed_good", "target": "A2_Q_DISCRETIONARY" },
        { "condition": "signal=axis2:entitlement AND answer=yes_aware|probably", "target": "A2_Q_SCOREKEEPING" },
        { "condition": "signal=axis2:entitlement AND answer=not_really|no_expectation", "target": "A2_Q_DISCRETIONARY" }
      ],
      "target": null,
      "signal": null
    },

    {
      "id": "A2_Q_DISCRETIONARY",
      "parentId": null,
      "type": "question",
      "text": "Here's a specific question: did you do anything today that wasn't required of you — something no one would have noticed if you hadn't done it?",
      "options": [
        { "label": "Yes — something concrete comes to mind", "value": "yes" },
        { "label": "Maybe something small, but I'm not sure it counts", "value": "maybe" },
        { "label": "No — I was fully focused on my own responsibilities", "value": "no" },
        { "label": "I'm not sure what that would even look like in my role", "value": "unsure" }
      ],
      "target": "A2_D3",
      "signal": null
    },

    {
      "id": "A2_Q_SCOREKEEPING",
      "parentId": null,
      "type": "question",
      "text": "Keeping score is exhausting — and it's usually invisible to us while we're doing it. What do you think was underneath that feeling today?",
      "options": [
        { "label": "Genuine effort that wasn't acknowledged", "value": "unacknowledged" },
        { "label": "A pattern I've noticed before — it runs deeper than today", "value": "pattern" },
        { "label": "Comparison to a colleague who seemed to get more", "value": "comparison" },
        { "label": "I'm not sure — it's just there", "value": "unsure" }
      ],
      "target": "A2_D3",
      "signal": "axis2:entitlement"
    },

    {
      "id": "A2_D3",
      "parentId": null,
      "type": "decision",
      "text": null,
      "options": [
        { "condition": "axis2.dominant=contribution", "target": "A2_R_CONTRIBUTION" },
        { "condition": "axis2.dominant=entitlement AND axis2.entitlement>=2", "target": "A2_R_ENTITLEMENT" },
        { "condition": "axis2.dominant=entitlement AND axis2.entitlement<2", "target": "A2_R_MIXED" }
      ],
      "target": null,
      "signal": null
    },

    {
      "id": "A2_R_CONTRIBUTION",
      "parentId": "A2_D3",
      "type": "reflection",
      "text": "You gave something today — not because it was required, but because you chose to. That kind of discretionary effort is what actually moves things forward in organizations: it's invisible in job descriptions, but it's the texture of a great workplace.\n\nRemember: contribution isn't the absence of wanting recognition. It's continuing to give even when recognition isn't guaranteed.",
      "options": null,
      "target": "BRIDGE_2_3",
      "signal": "axis2:contribution"
    },

    {
      "id": "A2_R_ENTITLEMENT",
      "parentId": "A2_D3",
      "type": "reflection",
      "text": "Today you were watching the scoreboard more than the game. That's human — especially when you're stretched, when effort feels invisible, or when you're comparing yourself to others.\n\nHere's the thing about entitlement: it's not wrong to want recognition. It's just that focusing on what's owed pulls attention away from what you could give — and giving is actually the more reliable path to feeling valued.",
      "options": null,
      "target": "BRIDGE_2_3",
      "signal": "axis2:entitlement"
    },

    {
      "id": "A2_R_MIXED",
      "parentId": "A2_D3",
      "type": "reflection",
      "text": "Today was a mix. You gave — and also caught yourself wanting something back. That's not a contradiction; it's honest. Most people live in that middle ground.\n\nThe question worth sitting with: when you gave without expecting anything back, how did that feel compared to the moments when you were keeping score?",
      "options": null,
      "target": "BRIDGE_2_3",
      "signal": "axis2:contribution"
    },

    {
      "id": "BRIDGE_2_3",
      "parentId": null,
      "type": "bridge",
      "text": "One more lens. You've looked at how you responded, and what you gave. Now let's look at *who was in the room with you* — in your mind — today.",
      "options": null,
      "target": "A3_OPEN",
      "signal": null
    },

    {
      "id": "A3_OPEN",
      "parentId": "BRIDGE_2_3",
      "type": "question",
      "text": "When you think about today's biggest challenge or frustration, who came to mind as you worked through it?",
      "options": [
        { "label": "Mostly just me — it was my problem to solve", "value": "just_me" },
        { "label": "My team — we were all affected by it", "value": "my_team" },
        { "label": "A specific person who was struggling more than me", "value": "specific_person" },
        { "label": "The customer or end user on the other side of our work", "value": "customer" }
      ],
      "target": "A3_D1",
      "signal": null
    },

    {
      "id": "A3_D1",
      "parentId": "A3_OPEN",
      "type": "decision",
      "text": null,
      "options": [
        { "condition": "answer=just_me", "target": "A3_Q_SELF" },
        { "condition": "answer=my_team|specific_person", "target": "A3_Q_OTHERS_NEAR" },
        { "condition": "answer=customer", "target": "A3_Q_OTHERS_FAR" }
      ],
      "target": null,
      "signal": null
    },

    {
      "id": "A3_Q_SELF",
      "parentId": "A3_D1",
      "type": "question",
      "text": "You were focused on your own problem today — nothing wrong with that. But zoom out for a moment: was there anyone else affected by how today went for you, even indirectly?",
      "options": [
        { "label": "Yes — I can see how it rippled to others", "value": "yes_ripple" },
        { "label": "Maybe — I hadn't thought about it that way", "value": "maybe" },
        { "label": "Probably not — my work was fairly independent today", "value": "independent" },
        { "label": "I was too underwater myself to think about that", "value": "underwater" }
      ],
      "target": "A3_D2",
      "signal": "axis3:self"
    },

    {
      "id": "A3_Q_OTHERS_NEAR",
      "parentId": "A3_D1",
      "type": "question",
      "text": "You had someone else in mind today. Did that awareness of them actually change how you showed up — what you said, what you did, or what you held back?",
      "options": [
        { "label": "Yes — I adjusted something because of them", "value": "adjusted" },
        { "label": "Not consciously, but maybe it did without me realizing", "value": "maybe" },
        { "label": "I noticed them but was too focused on my own work", "value": "noticed_not_acted" },
        { "label": "I was thinking about them mostly in terms of how they affected me", "value": "self_ref" }
      ],
      "target": "A3_D2",
      "signal": "axis3:others"
    },

    {
      "id": "A3_Q_OTHERS_FAR",
      "parentId": "A3_D1",
      "type": "question",
      "text": "You thought about the end user or customer today — that's a wider lens than most people default to under pressure. Did that awareness feel like a burden or a source of meaning?",
      "options": [
        { "label": "Meaning — it reminded me why the work matters", "value": "meaning" },
        { "label": "Both — it added pressure but also purpose", "value": "both" },
        { "label": "Mostly pressure — one more thing I'm responsible for", "value": "pressure" },
        { "label": "It was more of a vague background thought", "value": "vague" }
      ],
      "target": "A3_D2",
      "signal": "axis3:others"
    },

    {
      "id": "A3_D2",
      "parentId": null,
      "type": "decision",
      "text": null,
      "options": [
        { "condition": "axis3.dominant=others", "target": "A3_Q_TRANSCENDENCE" },
        { "condition": "axis3.dominant=self AND answer=yes_ripple|maybe", "target": "A3_Q_TRANSCENDENCE" },
        { "condition": "axis3.dominant=self AND answer=independent|underwater", "target": "A3_Q_PERSPECTIVE" }
      ],
      "target": null,
      "signal": null
    },

    {
      "id": "A3_Q_TRANSCENDENCE",
      "parentId": null,
      "type": "question",
      "text": "Last question on this axis. Think of one moment today where you were genuinely curious about another person's experience — not to judge or fix it, just to understand it. Did that happen?",
      "options": [
        { "label": "Yes — a specific moment comes to mind", "value": "yes" },
        { "label": "I think so, though I didn't frame it that way at the time", "value": "probably" },
        { "label": "Not really — I was too caught up in my own experience", "value": "no" },
        { "label": "I'm not sure I know what that would feel like", "value": "unsure" }
      ],
      "target": "A3_D3",
      "signal": "axis3:others"
    },

    {
      "id": "A3_Q_PERSPECTIVE",
      "parentId": null,
      "type": "question",
      "text": "When you were underwater today — focused purely on your own load — was there anyone in your orbit who might have benefited from a moment of your attention, even a small one?",
      "options": [
        { "label": "Yes — I can think of someone specifically", "value": "yes_specific" },
        { "label": "Maybe — I wasn't paying attention to others closely enough to know", "value": "maybe" },
        { "label": "No — everyone seemed fine", "value": "no" },
        { "label": "Probably, but I didn't have the bandwidth", "value": "no_bandwidth" }
      ],
      "target": "A3_D3",
      "signal": "axis3:self"
    },

    {
      "id": "A3_D3",
      "parentId": null,
      "type": "decision",
      "text": null,
      "options": [
        { "condition": "axis3.dominant=others", "target": "A3_R_ALTROCENTRIC" },
        { "condition": "axis3.dominant=self AND answer=yes|yes_specific|probably", "target": "A3_R_TURNING" },
        { "condition": "axis3.dominant=self", "target": "A3_R_SELF" }
      ],
      "target": null,
      "signal": null
    },

    {
      "id": "A3_R_ALTROCENTRIC",
      "parentId": "A3_D3",
      "type": "reflection",
      "text": "You moved through today with others in your field of view — not just as obstacles or resources, but as people with their own experience. That's rarer than it sounds.\n\nMaslow called this self-transcendence: the shift from \"what do I need\" to \"what does the situation around me need.\" It doesn't erase your own needs. It just contextualizes them inside something larger — and that tends to make the whole thing feel more meaningful.",
      "options": null,
      "target": "SUMMARY_BRIDGE",
      "signal": "axis3:others"
    },

    {
      "id": "A3_R_TURNING",
      "parentId": "A3_D3",
      "type": "reflection",
      "text": "Today was mostly yours — your problems, your focus, your bandwidth. That's not selfishness; sometimes it's survival. But you just caught a glimpse of someone else in your peripheral vision.\n\nThat glimpse is the starting point. Empathy doesn't require having extra capacity — it just requires noticing.",
      "options": null,
      "target": "SUMMARY_BRIDGE",
      "signal": "axis3:others"
    },

    {
      "id": "A3_R_SELF",
      "parentId": "A3_D3",
      "type": "reflection",
      "text": "Today, the frame was mostly self-referential — your stress, your work, your outcomes. That's understandable, especially on a hard day. But it's worth asking: when your world narrows to just yourself, does it actually feel better or worse?\n\nMost people find that widening the lens — even slightly, even toward one other person — reduces suffering rather than adding to it. Not because your problems disappear, but because they get context.",
      "options": null,
      "target": "SUMMARY_BRIDGE",
      "signal": "axis3:self"
    },

    {
      "id": "SUMMARY_BRIDGE",
      "parentId": null,
      "type": "bridge",
      "text": "You've looked at three things: how you handled today, what you gave, and how wide your lens was. Let's bring it together.",
      "options": null,
      "target": "SUMMARY",
      "signal": null
    },

    {
      "id": "SUMMARY",
      "parentId": "SUMMARY_BRIDGE",
      "type": "summary",
      "text": "Today you described it as \"{A1_OPEN.answer}\".\n\nOn agency: you leaned {axis1.dominant}. {axis1.summary}\n\nOn contribution: you leaned {axis2.dominant}. {axis2.summary}\n\nOn your radius: you leaned {axis3.dominant}. {axis3.summary}\n\n{overall_reflection}",
      "options": null,
      "target": "END",
      "signal": null,
      "summaryTemplates": {
        "axis1": {
          "internal": "You saw your hand in how things went — including the hard parts.",
          "external": "The circumstances were loud today. The quieter question is where you had a choice."
        },
        "axis2": {
          "contribution": "You gave something today that wasn't required. That's the stuff that actually builds workplaces.",
          "entitlement": "You were watching the scoreboard more than the game. Worth noticing — not judging."
        },
        "axis3": {
          "others": "You moved through today with others genuinely in view.",
          "self": "Today was mostly yours. Tomorrow, try leaving one window open for someone else."
        },
        "overall": {
          "internal_contribution_others": "Three internal indicators: you owned your day, you gave freely, and you kept others in mind. That's not a small thing.",
          "internal_contribution_self": "You owned your day and contributed — that's strong. The one area to stretch: widening the lens to include others.",
          "internal_entitlement_others": "You stayed in the driver's seat and kept others in mind. The middle tension — contribution vs expectation — is worth watching.",
          "internal_entitlement_self": "You held agency today, but the orientation was mostly inward — toward what you earned and what you needed. That's not wrong. It's just a tight radius.",
          "external_contribution_others": "You gave and you stayed connected to others — that matters. The agency piece is the unlock: when you see your hand in outcomes, your giving goes further.",
          "external_contribution_self": "You gave today even while feeling like things were outside your control. That takes something.",
          "external_entitlement_others": "A mixed day — friction in how things felt, some score-keeping, but others were in your awareness. That last part is worth building on.",
          "external_entitlement_self": "Today felt like it moved without you, and the orientation was mostly toward what you needed. Rest if you need to. But tomorrow, try picking one thing you can fully own."
        }
      }
    },

    {
      "id": "END",
      "parentId": "SUMMARY",
      "type": "end",
      "text": "That's it for today. See you tomorrow.",
      "options": null,
      "target": null,
      "signal": null
    }

  ],

  "routingLogic": {
    "description": "How the runtime should evaluate decision nodes and summary interpolation.",
    "decisionEvaluation": "Evaluate each condition in the options array in order. Use the first match. Conditions reference: (1) the direct answer to the parent question node using 'answer=value', (2) accumulated axis signals using 'axis1.dominant', 'axis2.dominant', 'axis3.dominant' which resolve to whichever pole has the higher tally, (3) raw signal counts like 'axis2.entitlement>=2'.",
    "stateTallying": "Each time a node with a signal is reached, increment the relevant counter: e.g. signal 'axis1:internal' increments state.axis1.internal by 1. The dominant pole is whichever side has the higher count. On a tie, use the most recent signal.",
    "answerStorage": "Store every answer by node ID. Use '{nodeId.answer}' syntax in text fields to interpolate. The runtime replaces these before rendering.",
    "summaryInterpolation": "The SUMMARY node uses '{axis1.dominant}', '{axis2.dominant}', '{axis3.dominant}' for the pole labels, '{axis1.summary}' etc. for the matching template sentence from summaryTemplates, and '{overall_reflection}' for the combined key matching pattern 'axis1.dominant_axis2.dominant_axis3.dominant' from summaryTemplates.overall.",
    "signalInheritance": "When a reflection node is reached via a decision node, the signal on the reflection node is recorded even if the path to it came through an intermediate decision with no signal. Each node's signal is recorded when that node is rendered/visited."
  },

  "possiblePaths": {
    "description": "All distinct conversation paths through the tree. Each path is a sequence of non-decision node IDs.",
    "count": 8,
    "paths": [
      {
        "id": "path_victor_contribution_altrocentric",
        "label": "Victor / Contribution / Altrocentric",
        "nodes": ["START","A1_OPEN(Productive|Mixed)","A1_Q_AGENCY_HIGH(prepared|adapted)","A1_Q_SETBACK_INT","A1_R_INTERNAL","BRIDGE_1_2","A2_OPEN(helped_extra|shared_knowledge)","A2_Q_CONTRIBUTION","A2_Q_DISCRETIONARY","A2_R_CONTRIBUTION","BRIDGE_2_3","A3_OPEN(my_team|specific_person|customer)","A3_Q_OTHERS_NEAR|A3_Q_OTHERS_FAR","A3_Q_TRANSCENDENCE","A3_R_ALTROCENTRIC","SUMMARY_BRIDGE","SUMMARY","END"]
      },
      {
        "id": "path_victim_entitlement_selfcentric",
        "label": "Victim / Entitlement / Self-centric",
        "nodes": ["START","A1_OPEN(Tough|Frustrating)","A1_Q_AGENCY_LOW(wait|stuck)","A1_Q_SETBACK_EXT(others_fault|circumstances|survival)","A1_R_EXTERNAL","BRIDGE_1_2","A2_OPEN(recognition|own_lane)","A2_Q_ENTITLEMENT(yes_aware|probably)","A2_Q_SCOREKEEPING","A2_R_ENTITLEMENT","BRIDGE_2_3","A3_OPEN(just_me)","A3_Q_SELF(independent|underwater)","A3_Q_PERSPECTIVE(no|no_bandwidth)","A3_R_SELF","SUMMARY_BRIDGE","SUMMARY","END"]
      }
    ]
  }
}
;
