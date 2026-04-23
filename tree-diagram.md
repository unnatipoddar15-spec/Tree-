# Daily Reflection Tree — Visual Diagram

```mermaid
flowchart TD
    START([🌙 START\nGood evening...]) --> A1_OPEN

    subgraph AXIS1 ["⚡ AXIS 1 — Locus: Victim ↔ Victor"]
        A1_OPEN{{"Q: Describe today in one word\nProductive / Tough / Mixed / Frustrating"}}
        A1_D1{{"🔀 DECISION"}}
        A1_Q_AGENCY_HIGH{{"Q: What made things go well?\nprepared / adapted / luck / others_helped"}}
        A1_Q_AGENCY_LOW{{"Q: First instinct when hard?\ncontrol / wait / push / stuck"}}
        A1_D2_HIGH{{"🔀 DECISION"}}
        A1_D2_LOW{{"🔀 DECISION"}}
        A1_Q_SETBACK_INT{{"Q: Could you see your decision in that moment?\nyes_clear / maybe / no / unsure"}}
        A1_Q_SETBACK_EXT{{"Q: What took up mental space?\nothers_fault / circumstances / self_reflection / survival"}}
        A1_D3{{"🔀 DECISION"}}
        A1_R_INTERNAL["💬 REFLECTION: Internal\n'You stayed in the driver's seat...'"]
        A1_R_TURNING["💬 REFLECTION: Turning\n'You just noticed something...'"]
        A1_R_EXTERNAL["💬 REFLECTION: External\n'Today felt like it happened TO you...'"]
    end

    subgraph AXIS2 ["🤝 AXIS 2 — Orientation: Entitlement ↔ Contribution"]
        A2_OPEN{{"Q: Think of an interaction today...\nhelped_extra / own_lane / recognition / shared_knowledge"}}
        A2_D1{{"🔀 DECISION"}}
        A2_Q_CONTRIBUTION{{"Q: When you gave, what was your internal experience?\nnatural / noticed_good / hoped_noticed / gave_anyway"}}
        A2_Q_ENTITLEMENT{{"Q: Were you keeping score?\nyes_aware / probably / not_really / no_expectation"}}
        A2_D2{{"🔀 DECISION"}}
        A2_Q_DISCRETIONARY{{"Q: Did you do anything that wasn't required?\nyes / maybe / no / unsure"}}
        A2_Q_SCOREKEEPING{{"Q: What was underneath that feeling?\nunacknowledged / pattern / comparison / unsure"}}
        A2_D3{{"🔀 DECISION"}}
        A2_R_CONTRIBUTION["💬 REFLECTION: Contribution\n'You gave something today...'"]
        A2_R_ENTITLEMENT["💬 REFLECTION: Entitlement\n'Today you were watching the scoreboard...'"]
        A2_R_MIXED["💬 REFLECTION: Mixed\n'Today was a mix...'"]
    end

    subgraph AXIS3 ["🌍 AXIS 3 — Radius: Self-centric ↔ Altrocentric"]
        A3_OPEN{{"Q: Who came to mind during your biggest challenge?\njust_me / my_team / specific_person / customer"}}
        A3_D1{{"🔀 DECISION"}}
        A3_Q_SELF{{"Q: Was anyone else affected by how today went?\nyes_ripple / maybe / independent / underwater"}}
        A3_Q_OTHERS_NEAR{{"Q: Did awareness of others change how you showed up?\nadjusted / maybe / noticed_not_acted / self_ref"}}
        A3_Q_OTHERS_FAR{{"Q: Did thinking of the customer feel like burden or meaning?\nmeaning / both / pressure / vague"}}
        A3_D2{{"🔀 DECISION"}}
        A3_Q_TRANSCENDENCE{{"Q: Were you genuinely curious about someone else's experience?\nyes / probably / no / unsure"}}
        A3_Q_PERSPECTIVE{{"Q: Was anyone in your orbit who needed a moment of your attention?\nyes_specific / maybe / no / no_bandwidth"}}
        A3_D3{{"🔀 DECISION"}}
        A3_R_ALTROCENTRIC["💬 REFLECTION: Altrocentric\n'You moved through today with others in view...'"]
        A3_R_TURNING["💬 REFLECTION: Turning\n'You caught a glimpse of someone else...'"]
        A3_R_SELF["💬 REFLECTION: Self\n'Today the frame was mostly self-referential...'"]
    end

    BRIDGE_1_2(["🔗 BRIDGE 1→2\n'Now let's shift to what you gave today'"])
    BRIDGE_2_3(["🔗 BRIDGE 2→3\n'Now let's look at who was in the room with you'"])
    SUMMARY_BRIDGE(["🔗 BRIDGE → SUMMARY\n'Let's bring it together'"])
    SUMMARY["📋 SUMMARY\nPersonalized reflection using\ninterpolated answers + axis signals"]
    END(["👋 END\nSee you tomorrow"])

    %% Axis 1 flow
    A1_OPEN --> A1_D1
    A1_D1 -->|"Productive or Mixed"| A1_Q_AGENCY_HIGH
    A1_D1 -->|"Tough or Frustrating"| A1_Q_AGENCY_LOW
    A1_Q_AGENCY_HIGH --> A1_D2_HIGH
    A1_D2_HIGH -->|"prepared or adapted"| A1_Q_SETBACK_INT
    A1_D2_HIGH -->|"luck or others_helped"| A1_Q_SETBACK_EXT
    A1_Q_AGENCY_LOW --> A1_D2_LOW
    A1_D2_LOW -->|"control or push"| A1_Q_SETBACK_INT
    A1_D2_LOW -->|"wait or stuck"| A1_Q_SETBACK_EXT
    A1_Q_SETBACK_INT --> A1_D3
    A1_Q_SETBACK_EXT --> A1_D3
    A1_D3 -->|"signal=internal"| A1_R_INTERNAL
    A1_D3 -->|"external + self_reflection"| A1_R_TURNING
    A1_D3 -->|"signal=external"| A1_R_EXTERNAL
    A1_R_INTERNAL --> BRIDGE_1_2
    A1_R_TURNING --> BRIDGE_1_2
    A1_R_EXTERNAL --> BRIDGE_1_2

    %% Axis 2 flow
    BRIDGE_1_2 --> A2_OPEN
    A2_OPEN --> A2_D1
    A2_D1 -->|"helped_extra or shared_knowledge"| A2_Q_CONTRIBUTION
    A2_D1 -->|"own_lane or recognition"| A2_Q_ENTITLEMENT
    A2_Q_CONTRIBUTION --> A2_D2
    A2_Q_ENTITLEMENT --> A2_D2
    A2_D2 -->|"contribution path"| A2_Q_DISCRETIONARY
    A2_D2 -->|"entitlement: yes/probably"| A2_Q_SCOREKEEPING
    A2_D2 -->|"entitlement: not_really/no"| A2_Q_DISCRETIONARY
    A2_Q_DISCRETIONARY --> A2_D3
    A2_Q_SCOREKEEPING --> A2_D3
    A2_D3 -->|"dominant=contribution"| A2_R_CONTRIBUTION
    A2_D3 -->|"entitlement>=2"| A2_R_ENTITLEMENT
    A2_D3 -->|"entitlement<2"| A2_R_MIXED
    A2_R_CONTRIBUTION --> BRIDGE_2_3
    A2_R_ENTITLEMENT --> BRIDGE_2_3
    A2_R_MIXED --> BRIDGE_2_3

    %% Axis 3 flow
    BRIDGE_2_3 --> A3_OPEN
    A3_OPEN --> A3_D1
    A3_D1 -->|"just_me"| A3_Q_SELF
    A3_D1 -->|"my_team or specific_person"| A3_Q_OTHERS_NEAR
    A3_D1 -->|"customer"| A3_Q_OTHERS_FAR
    A3_Q_SELF --> A3_D2
    A3_Q_OTHERS_NEAR --> A3_D2
    A3_Q_OTHERS_FAR --> A3_D2
    A3_D2 -->|"dominant=others"| A3_Q_TRANSCENDENCE
    A3_D2 -->|"self + yes_ripple/maybe"| A3_Q_TRANSCENDENCE
    A3_D2 -->|"self + independent/underwater"| A3_Q_PERSPECTIVE
    A3_Q_TRANSCENDENCE --> A3_D3
    A3_Q_PERSPECTIVE --> A3_D3
    A3_D3 -->|"dominant=others"| A3_R_ALTROCENTRIC
    A3_D3 -->|"self + yes/probably"| A3_R_TURNING
    A3_D3 -->|"dominant=self"| A3_R_SELF
    A3_R_ALTROCENTRIC --> SUMMARY_BRIDGE
    A3_R_TURNING --> SUMMARY_BRIDGE
    A3_R_SELF --> SUMMARY_BRIDGE

    %% End
    SUMMARY_BRIDGE --> SUMMARY --> END

    %% Styling
    classDef startend fill:#1a1a2e,stroke:#e94560,color:#fff,rx:20
    classDef question fill:#16213e,stroke:#0f3460,color:#a8dadc,stroke-width:2px
    classDef decision fill:#0f3460,stroke:#e94560,color:#fff
    classDef reflection fill:#1a472a,stroke:#52b788,color:#d8f3dc,stroke-width:2px
    classDef bridge fill:#2d1b69,stroke:#9d4edd,color:#e0aaff
    classDef summary fill:#3d0000,stroke:#e63946,color:#ffb3c1,stroke-width:3px

    class START,END startend
    class A1_OPEN,A1_Q_AGENCY_HIGH,A1_Q_AGENCY_LOW,A1_Q_SETBACK_INT,A1_Q_SETBACK_EXT question
    class A2_OPEN,A2_Q_CONTRIBUTION,A2_Q_ENTITLEMENT,A2_Q_DISCRETIONARY,A2_Q_SCOREKEEPING question
    class A3_OPEN,A3_Q_SELF,A3_Q_OTHERS_NEAR,A3_Q_OTHERS_FAR,A3_Q_TRANSCENDENCE,A3_Q_PERSPECTIVE question
    class A1_D1,A1_D2_HIGH,A1_D2_LOW,A1_D3,A2_D1,A2_D2,A2_D3,A3_D1,A3_D2,A3_D3 decision
    class A1_R_INTERNAL,A1_R_TURNING,A1_R_EXTERNAL reflection
    class A2_R_CONTRIBUTION,A2_R_ENTITLEMENT,A2_R_MIXED reflection
    class A3_R_ALTROCENTRIC,A3_R_TURNING,A3_R_SELF reflection
    class BRIDGE_1_2,BRIDGE_2_3,SUMMARY_BRIDGE bridge
    class SUMMARY summary
```

## Node Count Summary

| Type | Count |
|------|-------|
| start | 1 |
| question | 13 |
| decision | 10 |
| reflection | 9 |
| bridge | 3 |
| summary | 1 |
| end | 1 |
| **Total** | **38** |

## 8 Distinct Conversation Paths

Every path is determined by the combination of:
- **Axis 1 pole**: `internal` or `external`  
- **Axis 2 pole**: `contribution` or `entitlement` (with entitlement subdivided by strength)  
- **Axis 3 pole**: `others` or `self`

This yields **8 unique summary reflections** at the end.
