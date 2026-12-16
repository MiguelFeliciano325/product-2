<!--
  Product 2 Spec Template
  Copy everything in this file into the README.md of your Product 2 repository.
  Walkthrough, examples, and AI prompts: https://github.com/464squad/IEL/tree/main/projects/product-2
  Delete these instructions and the italic hints as you fill each section in.
  Privacy: no customer names, contact info, prices/revenue, or anything your partner asked to keep private.
-->

# [Product Name]

> One line: what this is, and who it helps.

**Partner:** Gas station with a convenience store inside and a Subway · **Partner's role:** Manager
**Team:** Miguel Feliciano · **Course:** CMP 464/343 Product 2 · **Last updated:** 12/15/26
**Live demo:** [deployment URL, video link, or "see Demo section"]

---

## 1. About the Partner

A Subway restaurant located inside a conveniece store. Their customers are local residents who lives in the area, students, nurses, and people stopping by at the convenience store.

The manager is currently short on workers and is trying to improve employee scheduling, staffing, and shift coverage. She struggles when employees go on vacation, request time off, or change their availability. Because of the limited number of workers, she often has to contact employees individually, ask them to work longer hours or double shifts, or cover shifts herself. She wants to improve scheduling efficiency, maintain adequate staffing, reduce her workload, and provide consistent customer service.

---

## 2. Discovery Log


### Conversation #1 · 12/13/26 · in person · with manager
- **Their goals:**
    Improve employee scheduling and shift coverage.
    Have enough workers throughout the week despite being short-staffed.
    Avoid having to cover shifts herself or ask employees to work longer hours.

- **How the work happens today:**
    Em
- **Pain points** (how often · what it costs):
    Employee shortages: ongoing, especially during vacation periods, difficulty maintaining enough workers and increased workload
    Schedule changes: whenever employees request time off or become unavailable , additional time and effort spent adjusting schedules
    Finding replacements: whenever a shift needs coverage , time spoent individually contacting employees.
    Extended and double shifts: when replacement workers are unavailable, increased employee fatigue and workload
    Manager covering shifts: when no workers are available, additional working hours and less personal time
- **Tools they use now:**
    Manual coordination of employee availability,vacations and shift coverage
    individual text messages to communicate with employees
- **What they've tried / wish existed:**
    Requiring employees to communicate availability changes by Sunday for next week schedule
    Personally covering shifts when necessary
    A potential improvement would be a centralized  system for viewing employee availabilty, managing schedules, and coordinating shift coverage.
- **Questions for next time:** 
    1. "How many employees do you currently have, and what has happened when you've tried to hire additional workers?"


    2. "Before you started texting employees during that incident, what information did you already have about their availability?"


    3. "During the past four weeks, how many times did you have to find a replacement worker or cover a shift yourself?"

---

## 3. Workflow Map

*Show how the work happens now, step by step. Mark 🔴 slow · 🔁 repetitive · ❌ error-prone · 🕳️ falls through the cracks. Use a Mermaid diagram or a photo.*

```mermaid
flowchart TD
    A["Employee texts manager that they cannot work"] --> B["Manager reviews existing employee schedules"]
    B --> C["🔴 🔁 Manager individually texts employees"]
    C --> D["🔴 🕳️ Manager waits for responses"]
    D --> E{"Is a replacement available?"}

    E -->|Yes| F["Manager assigns replacement worker"]
    E -->|No| G["🔁 Manager asks original employee if they can still work"]

    G --> H{"Can original employee work?"}
    H -->|Yes| I["Keep original shift"]
    H -->|No| J{"Can another employee extend their shift?"}

    J -->|Yes| K["🔴 Employee works extra 1–2 hours or double shift"]
    J -->|No| L["🔴 Manager covers the shift herself"]

    F --> M["🔁 Manager adjusts weekly schedule"]
    K --> M
    L --> M
    I --> N["Shift coverage resolved"]
    M --> N

    classDef pain fill:#fee2e2,stroke:#dc2626,color:#991b1b
    classDef decision fill:#fef3c7,stroke:#d97706,color:#92400e
    classDef complete fill:#dcfce7,stroke:#16a34a,color:#166534

    class C,D,G,K,L,M pain
    class E,H,J decision
    class N complete


```

---

## 4. Problem Statement

> **When** employees request time off or become unavailable for their scheduled shifts
> **Subway manager struggles to** find replacement workers and adjust the weekly schedule,
> **which costs them** additional time and stress. In one incident, she spent approximately 2–3 hours finding coverage, and staffing coverage problems occur around 2–4 times per month.
> **This happens because** the restaurant has only five workers with limited availability, employee retention problems, and an inefficient communication process.
> **Right now they** individually texts employees, asks workers to extend their shifts by 1–2 hours, or covers shifts herself, **but** employees may be unavailable due to school or other commitments, may not respond to messages, and the manager ends up spending additional time coordinating coverage or working extra hours.

**They'll know this is solved when:** The manager can coordinate shift coverage and adjust employee schedules in under 1 hour instead of spending 2–3 hours individually texting employees. She can quickly identify available workers, receive timely responses, and reduce unnecessary follow-ups, while minimizing the number of times she has to cover shifts herself or ask employees to work longer hours.


---

## 5. Existing vs Desired Solutions

| Area | Today (existing) | Desired | Gap |
|---|---|---|---|
|Shift coverage requests |Employees individually text the manager when they cannot work. |Employees submit coverage requests through a centralized application. |No centralized system for managing coverage requests. |
|Finding replacements |The manager individually texts employees and waits for responses. |The system identifies potentially available employees and displays coverage requests to them. |Repetitive manual communication and delayed responses. |
|Response tracking |The manager keeps track of employee responses through text messages. |Employees accept or decline requests through the application. |No centralized view of employee responses. |
|Replacement approval |The manager manually coordinates and confirms replacements. |The manager reviews responses, approves a replacement, and marks the request as resolved. |Manual coordination and additional follow-ups. |

**Solution type:** A mix of automation and a custom web application. *Why does this fit your partner?* A custom web application with workflow automation fits my partner because the restaurant has only five employees and does not require a complicated workforce management system. The application would automate repetitive tasks involved in finding shift coverage while allowing the manager to maintain control over scheduling decisions. It would be built using Next.js and Supabase, focusing on a simple and accessible interface that can be used on both computers and mobile devices.

---

## 6. Features & Benefits

| Feature (what it does) | Benefit for the partner | MVP or Later? |
|---|---|---|
|Shift coverage request form that automatically displays requests to potentially available employees. |Reduces the need for the manager to individually contact employees. |MVP |
|Employee accept or decline functionality. |Collects responses in one place and reduces repetitive follow-ups. |MVP |
|Manager dashboard for reviewing responses, approving replacements, and resolving requests. |Simplifies coordination and allows the manager to maintain control. |MVP |
|Employee availability and vacation management. |Helps identify staffing conflicts before they occur. |Later |
|Automatic weekly schedule updates. |Reduces manual scheduling work. |Later |
|Email or SMS notifications. |Alerts employees without requiring them to constantly check the application. |Later |
|Employee authentication and role-based access. |Protects employee information and prevents unauthorized actions. |Later |

**MVP (2–3 features):**
- Automated shift coverage requests: Employees submit coverage requests, and the system displays them to potentially available employees based on predefined availability.
- Employee response tracking: Employees can accept or decline coverage requests, and their responses are recorded in a centralized database.
- Manager approval dashboard: The manager can review employee responses, approve a replacement, and mark the coverage request as resolved.

**Later:**
- Employee availability and vacation management.
- Automatic weekly schedule updates.
- Email and SMS notifications.
- Secure employee and manager accounts.
- Automatic reminders for unanswered requests.
- Analytics for staffing shortages and coverage history.

**Not doing:**
- Payroll and salary management.
- Employee recruitment and hiring.
- AI-generated employee schedules.
- Employee attendance and time-clock tracking.
- Fully automatic shift assignments without manager approval.
- Native iOS or Android applications.

---

## 7. Tech Stack & Architecture

### Surface
- **Surface:** Web application with workflow automation.
- **Why:** The manager and employees can access the application through their phones or computers without downloading additional software. Employees can submit and respond to shift coverage requests from anywhere, while the manager can review responses and approve replacements through a centralized dashboard.

### Stack
| Piece | Choice | Why |
|---|---|---|
| Front end / interface |Next.js, React, Tailwind CSS |Provides a simple, responsive interface accessible on phones and computers. |
| Back end / automation logic |Next.js, JavaScript |Handles coverage requests, checks employee availability, processes responses, and manages replacement approvals. |
| Data |Supabase (PostgreSQL) |	Stores employee profiles, availability, coverage requests, responses, and request statuses. |
| Outside services / APIs |Supabase API |Allows the application to retrieve, insert, and update database records without building a separate database server. |
| Hosting / where it runs |Vercel and Supabase |Vercel hosts the web application, while Supabase hosts the database. |

### Architecture
*Show how a trigger or request flows through the system.*

```mermaid
flowchart TD
    A["Employee submits coverage request"] --> B["Next.js / React Interface"]
    B --> C["JavaScript Automation Logic"]
    C --> D["Supabase API"]
    D --> E[("Supabase Database")]

    E --> F["Retrieve employee availability"]
    F --> G["Check eligible employees"]
    G --> H["Display coverage request"]

    H --> I["Employees accept or decline"]
    I --> J["Save responses to Supabase"]
    J --> K["Manager reviews responses"]
    K --> L["Manager approves replacement"]
    L --> M["Update request status in Supabase"]
    M --> N["Coverage request resolved"]

    classDef interface fill:#dbeafe,stroke:#2563eb,color:#1e40af
    classDef logic fill:#fef3c7,stroke:#d97706,color:#92400e
    classDef database fill:#dcfce7,stroke:#16a34a,color:#166534

    class A,B,H,I,K,L interface
    class C,F,G logic
    class D,E,J,M database
    class N database

```

---

## 8. Solution Brief (for your partner)

*One page, written in **plain language**: no tech jargon. You should be able to hand this to your partner.*

**The problem we heard:** When an employee cannot work, you have to text other employees individually to find someone who can cover the shift. If nobody is available, you have to ask employees to work longer hours or cover the shift yourself, which takes away from your personal time.

**What we're building:** We're building a simple website where employees can request shift coverage and other available employees can accept or decline the request. You will be able to see everyone's responses in one place and approve a replacement without having to manage multiple text conversations.

**How it will help:** 

Potentially save 60–90 minutes per difficult shift coverage incident.

Reduce repetitive text messages and follow-ups.

Make it easier to keep track of employee responses.

Reduce confusion about who is covering a shift.

Reduce the stress involved in finding replacements.

**What you'll need to do:** Employees will need to submit a request whenever they cannot work and check the website for available shifts. You will only need to review their responses, approve a replacement, and confirm that the shift is covered.

**What it won't do (yet):** The website will not hire new employees, automatically create weekly schedules, manage payroll, or send text message notifications. It will not guarantee that a replacement is available or assign employees to shifts without your approval.

The first version will use fictional employee information so we can test the process together before using it in the restaurant.

---

## 9. Demo

*Screenshots, a GIF, a video (under 2 min), or a live link. For automations, show the whole flow from trigger to result.*

![Screenshot](screenshot.png)

---

## 10. Partner Feedback

**Date and format:** [in person / video call]

- "Quote 1"
- "Quote 2"

**What worked:**
**What didn't / was confusing:**
**What they'd want next:**

---



## 12. What We Learned

*What you didn't know at first, how you figured it out (which tools, tutorials and AI), where the AI got it wrong, and what you'd do differently.*