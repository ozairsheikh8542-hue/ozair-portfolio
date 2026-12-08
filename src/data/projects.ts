import hospitalWhatsappBookingChatImg from '../assets/images/projects/hospital-whatsapp-booking-chat.jpg'
import hospitalWhatsappCrmSheetImg from '../assets/images/projects/hospital-whatsapp-crm-sheet.jpg'
import hospitalWhatsappDiagnosticsCancelChatImg from '../assets/images/projects/hospital-whatsapp-diagnostics-cancel-chat.jpg'
import hospitalWhatsappN8nWorkflowImg from '../assets/images/projects/hospital-whatsapp-n8n-workflow.jpg'
import hospitalWhatsappRagReminderChatImg from '../assets/images/projects/hospital-whatsapp-rag-reminder-chat.jpg'
import primeNestContentWorkflowImg from '../assets/images/projects/primenest-content-workflow.jpg'
import primeNestGhlDashboardImg from '../assets/images/projects/primenest-ghl-dashboard.jpg'
import primeNestLeadWorkflowImg from '../assets/images/projects/primenest-lead-workflow.jpg'
import type { ProjectCaseStudyData } from '../types/project'

export const FEATURED_PROJECTS: readonly ProjectCaseStudyData[] = [
  {
    id: 'hospital-ai-receptionist',
    indexNumber: '01',
    name: 'Hospital AI Receptionist System',
    category: 'AI Receptionist & Healthcare Automation',
    buildStatusLabel: 'Portfolio & Practice Prototype',
    buildDisclaimer:
      'Independently developed and tested as a portfolio/practice system for a simulated clinic ("Sunrise Multi-Specialist Hospital"). Not a deployed clinical production system.',
    shortDescription:
      'An AI-powered clinic receptionist concept designed to support patient conversations, clinic information retrieval and appointment management.',
    cardHighlights: [
      'Live Vapi voice call tested end-to-end with n8n MCP tool execution',
      'Synced Google Sheets CRM records + Google Calendar event rescheduling',
      'Safe handoff from Receptionist to bounded AI Health Info Assistant',
    ],
    cardTechnologies: [
      'Vapi',
      'n8n',
      'Model Context Protocol (MCP)',
      'OpenAI GPT-4.1',
      'Google Sheets',
      'Google Calendar',
    ],
    media: {
      type: 'video',
      src: '/videos/hospital-ai-receptionist-demo.mp4',
      aspectLabel: '05:56 Recorded System Walkthrough',
      caption:
        'Unedited walkthrough showing the n8n MCP Server (7 sub-workflows), Google Sheets CRM, Vapi configuration, and a live end-to-end voice call registering, booking, rescheduling, and handing off a caller.',
      chapters: [
        {
          id: 'mcp-gateway',
          timestampLabel: '00:00',
          seconds: 0,
          title: 'n8n MCP Server Gateway (7 Tools)',
          summary:
            'Single MCP Server Trigger exposing 01 Patient Lookup through 07 Cancel Appointment directly to Vapi.',
        },
        {
          id: 'crm-sheet',
          timestampLabel: '00:28',
          seconds: 28,
          title: 'Hospital CRM Database (Google Sheets)',
          summary:
            'Centralized sheet tracking patient records, appointment statuses, clinical demand metrics, and Calendar IDs.',
        },
        {
          id: 'vapi-config',
          timestampLabel: '00:51',
          seconds: 51,
          title: 'Vapi Assistant & Safety Config',
          summary:
            'Dual-assistant setup pairing Soniox STT RT v5, OpenAI GPT-4.1, and strict non-diagnostic clinician prompts.',
        },
        {
          id: 'registration',
          timestampLabel: '00:55',
          seconds: 55,
          title: 'Live Call: Consent & Patient Creation',
          summary:
            'Captures caller details, obtains explicit consent, and executes n8n-02 Create Patient (PAT-1008).',
        },
        {
          id: 'booking',
          timestampLabel: '02:02',
          seconds: 122,
          title: 'Slot Availability & Appointment Booking',
          summary:
            'Executes n8n-03 Check Availability and n8n-04 Book Appointment to create APT-2026-1149 for General Consultation.',
        },
        {
          id: 'reschedule',
          timestampLabel: '03:00',
          seconds: 180,
          title: 'Rescheduling & Calendar Sync',
          summary:
            'Runs n8n-05 Lookup Appointment and n8n-06 Reschedule Appointment, updating both Google Sheets and Google Calendar.',
        },
        {
          id: 'handoff',
          timestampLabel: '04:11',
          seconds: 251,
          title: 'Warm Handoff to AI Clinician',
          summary:
            'Executes Handoff Tool from Receptionist ("Sarah") to AI Health Info Assistant ("James") with clear medical disclaimers.',
        },
      ],
    },
    overview:
      'Hospital AI Receptionist System is an independently built portfolio prototype demonstrating how a voice AI front desk can orchestrate structured clinic operations. Using Vapi for low-latency speech interaction and an n8n MCP Server as the backend tool bus, the system handles patient consent, registration, slot availability discovery, appointment booking, rescheduling, and safe escalation to a separate AI health-information assistant.',
    businessProblem:
      'Front-desk staff at outpatient clinics routinely handle repetitive phone inquiries—registering new visitors, checking appointment windows, updating calendar bookings when plans change, and fielding general health questions—creating wait times and manual CRM synchronization errors across spreadsheets and calendars.',
    projectObjective:
      'Design a structured, testable prototype for a simulated clinic ("Sunrise Multi-Specialist Hospital") that connects conversational voice turns directly to deterministic backend workflows via Model Context Protocol (MCP), while enforcing explicit patient consent and clear clinical disclaimers.',
    featureBreakdown: [
      {
        title: 'Consent-Gated Patient Registration & CRM Creation',
        detail:
          'Voice receptionist collects caller name and phone number, requests explicit registration consent, and calls n8n-02 Create Patient to insert row PAT-1008 in Google Sheets.',
        status: 'implemented',
      },
      {
        title: 'Live Slot Discovery & Appointment Booking',
        detail:
          'n8n-03 Check Availability retrieves three General Consultation time windows; caller selection triggers n8n-04 Book Appointment, logging APT-2026-1149 and storing its Google_Calendar_Event_ID.',
        status: 'implemented',
      },
      {
        title: 'In-Call Rescheduling Synchronized Across Sheet & Calendar',
        detail:
          'n8n-05 Lookup Appointment + n8n-06 Reschedule Appointment locate the active booking and move it from 09:00 AM to 10:30 AM across both Google Sheets and Google Calendar.',
        status: 'implemented',
      },
      {
        title: 'Multi-Assistant Handoff with Safety Disclaimers',
        detail:
          'Handoff Tool transfers the live call from Receptionist ("Sarah") to AI Health Information Assistant ("James"), who explicitly states non-doctor limits and flags emergency symptoms before answering.',
        status: 'implemented',
      },
      {
        title: 'Patient Lookup (01) & Cancel Appointment (07) Tool Nodes',
        detail:
          'Both sub-workflows are wired into the n8n MCP Server Trigger canvas and offered verbally by the receptionist, though the recorded test session exercised registration, booking, rescheduling, and clinician handoff.',
        status: 'prototype',
      },
      {
        title: 'Vector RAG Knowledge Base & Automated Reminders',
        detail:
          'Appointments CRM includes a Reminder_Sent (FALSE) tracking column ready for future WhatsApp/SMS reminders; Pinecone vector retrieval for clinic policies is planned to complement Google Sheets service lookup.',
        status: 'planned',
      },
    ],
    proposedAndImplementedSolution:
      'The implemented solution separates real-time conversational dialogue (Vapi) from transactional data execution (n8n MCP Server). Instead of cramming business logic into one prompt, a single n8n MCP Server Trigger exposes seven single-purpose workflows to the voice agent, keeping Google Sheets CRM rows and Google Calendar events aligned via stored event IDs. For general medical questions, a dedicated Handoff Tool passes context to a second Vapi assistant configured solely for bounded health education.',
    architecture: {
      summary:
        'Verified execution path captured in the project walkthrough, distinguishing active tool paths from wired prototype nodes and planned knowledge/reminder extensions.',
      primaryFlowLabel: 'Verified Voice-to-CRM Execution Path',
      nodes: [
        {
          id: 'caller',
          title: 'Caller / Patient',
          subtitle: 'Live Web Voice Call',
          layer: 'Voice Channel',
          status: 'implemented',
        },
        {
          id: 'vapi-platform',
          title: 'Vapi Dual-Assistant Squad',
          subtitle: 'Hospital AI Receptionist <-> Handoff Tool <-> AI Clinician (GPT-4.1 · Soniox STT)',
          layer: 'Conversational Layer',
          status: 'implemented',
        },
        {
          id: 'n8n-mcp',
          title: 'n8n MCP Server Trigger',
          subtitle: '7 Tool Endpoints (01–07 Sub-Workflows)',
          layer: 'MCP Orchestration',
          status: 'implemented',
        },
        {
          id: 'google-sheets-crm',
          title: 'Google Sheets Hospital CRM',
          subtitle: 'Patients (PAT-1008), Appointments (APT-2026-1149), KPI Dashboard',
          layer: 'CRM & State',
          status: 'implemented',
        },
        {
          id: 'google-calendar',
          title: 'Google Calendar',
          subtitle: 'Slot Availability & Synced Event IDs',
          layer: 'Scheduling',
          status: 'implemented',
        },
      ],
      connections: [
        {
          fromLabel: 'Caller / Patient',
          toLabel: 'Vapi Dual-Assistant Squad',
          protocolOrAction: 'Real-time voice audio + transcript',
          status: 'implemented',
        },
        {
          fromLabel: 'Vapi Dual-Assistant Squad',
          toLabel: 'n8n MCP Server Trigger',
          protocolOrAction: 'MCP tool invocations (02 Create, 03 Availability, 04 Book, 05 Lookup, 06 Reschedule)',
          status: 'implemented',
        },
        {
          fromLabel: 'n8n MCP Server Trigger',
          toLabel: 'Google Sheets Hospital CRM',
          protocolOrAction: 'Patient & Appointment CRUD + Event ID storage',
          status: 'implemented',
        },
        {
          fromLabel: 'n8n MCP Server Trigger',
          toLabel: 'Google Calendar',
          protocolOrAction: 'Slot read + create/move event (returns Google_Calendar_Event_ID)',
          status: 'implemented',
        },
        {
          fromLabel: 'n8n MCP Server Trigger',
          toLabel: '01 Patient Lookup & 07 Cancel Appointment',
          protocolOrAction: 'Wired MCP tool endpoints (prototype nodes; not triggered in recorded call)',
          status: 'prototype',
        },
      ],
      plannedExtensions: [
        {
          title: 'Pinecone Vector Store (RAG Clinic Knowledge Base)',
          connectionLabel: 'Planned: Vapi / n8n -> Pinecone',
          rationale:
            'In the recorded demo, clinical services and records are stored in structured Google Sheets CRM tables; Pinecone vector retrieval is planned for unstructured clinic policies and FAQ documents.',
        },
        {
          title: 'WhatsApp / SMS Reminder Automation',
          connectionLabel: 'Planned: Google Sheets (Reminder_Sent = FALSE) -> Messaging Workflow',
          rationale:
            'The Appointments tab tracks Reminder_Sent flags, providing a direct hook for a future scheduled reminder workflow once messaging channels are connected.',
        },
      ],
    },
    workflowExplanation: [
      {
        stepNumber: '01',
        title: 'Call Greeting & New-Patient Triage',
        detail:
          'Hospital AI Receptionist ("Sarah") greets the caller, checks whether they are an existing or first-time visitor, and collects contact details.',
      },
      {
        stepNumber: '02',
        title: 'Consent Verification & Record Creation',
        detail:
          'Before writing to the database, the receptionist requests explicit registration consent, then executes n8n-02 Create Patient to create record PAT-1008 in Google Sheets.',
      },
      {
        stepNumber: '03',
        title: 'Availability Lookup & Booking Confirmation',
        detail:
          'After asking for the requested department (General Consultation), n8n-03 Check Availability proposes three open slots and n8n-04 Book Appointment logs APT-2026-1149 with its Google Calendar Event ID.',
      },
      {
        stepNumber: '04',
        title: 'Appointment Lookup & Coordinated Rescheduling',
        detail:
          'When the caller asks to shift the booking two hours later, n8n-05 Lookup Appointment and n8n-06 Reschedule Appointment locate the record and update both Google Sheets and the Google Calendar event (10:30 AM–11:00 AM).',
      },
      {
        stepNumber: '05',
        title: 'Safety Disclosure & Warm Clinician Handoff',
        detail:
          'When the caller asks to speak to a doctor, Sarah clarifies the assistant is non-medical and triggers Vapi Handoff Tool to transfer cleanly to AI Clinician ("James"), who reinforces non-diagnostic boundaries before discussing general headache guidance.',
      },
    ],
    technologiesUsed: [
      {
        name: 'Vapi',
        category: 'Voice Platform',
        role: 'Real-time call orchestration, squad handoff tool, and Elliot V2 voice synthesis.',
      },
      {
        name: 'n8n',
        category: 'Workflow Automation',
        role: 'Hosts the MCP Server Trigger gateway and seven modular backend clinic workflows.',
      },
      {
        name: 'Model Context Protocol (MCP)',
        category: 'Tool Interface',
        role: 'Exposes patient lookup, creation, availability, booking, rescheduling, and cancellation as unified tools.',
      },
      {
        name: 'OpenAI API (GPT-4.1)',
        category: 'LLM Engine',
        role: 'Drives dialogue reasoning, parameter extraction, consent flow, and safety adherence inside Vapi.',
      },
      {
        name: 'Soniox STT RT v5',
        category: 'Speech-to-Text',
        role: 'Configured inside Vapi for real-time English voice transcription.',
      },
      {
        name: 'Google Sheets',
        category: 'Clinic CRM & State',
        role: 'Stores Patients, Appointments, service catalog metrics, Reminder_Sent flags, and Calendar event IDs.',
      },
      {
        name: 'Google Calendar',
        category: 'Scheduling Engine',
        role: 'Checks open consultation slots and applies synchronized create/reschedule event updates.',
      },
    ],
    testingAndValidation: [
      'Executed a full 5-minute live Vapi voice call test recorded in real time alongside Google Sheets and Google Calendar.',
      'Observed live MCP tool completion confirmations inside Vapi chat logs: n8n-02 Create Patient, n8n-03 Check Availability, n8n-04 Book Appointment, n8n-05 Lookup Appointment, n8n-06 Reschedule Appointment, and Handoff Tool.',
      'Verified newly inserted caller record PAT-1008 in the Patients sheet and confirmed appointment APT-2026-1149 updated to 10:30 AM with Dr. Emily Hayes and linked Google_Calendar_Event_ID.',
      'Confirmed Google Calendar event "General Consultation - Uzair" moved cleanly to 10:30 AM–11:00 AM on Wednesday, 11 November 2026.',
    ],
    technicalChallenges: [
      'Keeping conversational turns fast while chaining multiple backend tool calls (consent -> create -> availability check -> confirmation -> booking) without repeating prompts.',
      'Synchronizing Google Sheets rows with Google Calendar updates reliably by persisting the returned Google_Calendar_Event_ID directly inside the spreadsheet record.',
      'Designing strict assistant boundaries so clinical education never crosses into diagnosis and acute symptom mentions trigger clear urgent-care warnings.',
    ],
    futureImprovements: [
      'Integrate Pinecone vector search (RAG) for unstructured hospital FAQ documents, preparation instructions, and insurance policies.',
      'Connect WhatsApp Business API / SMS reminders triggered automatically when Reminder_Sent equals FALSE ahead of scheduled visits.',
      'Record dedicated regression test cases validating existing-patient lookup (01 Patient Lookup) and cancellation cleanup (07 Cancel Appointment).',
    ],
    omittedOrUnverifiedNotes: [
      'Built and demonstrated on a simulated clinic workspace ("Sunrise Multi-Specialist Hospital"), not deployed in a live healthcare facility.',
      'Pinecone vector RAG indexing and WhatsApp reminder messaging are not active in the recorded workflows and are explicitly categorized as planned work.',
      'No clinical accuracy rates, patient satisfaction scores, or production call volumes are claimed.',
    ],
  },
  {
    id: 'prime-nest-realty',
    indexNumber: '02',
    name: 'Prime Nest Realty Automation System',
    category: 'Real Estate Lead Management & Automation',
    buildStatusLabel: 'Independently Developed & Tested',
    buildDisclaimer:
      'Independently built and tested in n8n Cloud and a GoHighLevel sandbox location (19 open test opportunities at £0 pipeline value). Not a paid client deployment.',
    shortDescription:
      'An independently developed real estate automation project designed to organize incoming leads, support lead qualification and manage follow-up processes.',
    cardHighlights: [
      'Webhook capture -> normalization -> code validation -> Sheets deduplication',
      'OpenAI qualification -> JSON validator -> HTTP sync & Hot/Warm/Cold routing',
      'GoHighLevel Sales Pipeline tracking alongside companion AI Content workflow',
    ],
    cardTechnologies: [
      'n8n',
      'GoHighLevel',
      'OpenAI API',
      'Webhooks',
      'Google Sheets',
      'Gmail',
      'WordPress',
    ],
    media: {
      type: 'gallery',
      caption:
        'Three verified system views from the Prime-nest-GHL-project workspace: the published Main lead-qualification workflow, the companion AI Content Publishing workflow, and the GoHighLevel PrimeNest Realty pipeline dashboard.',
      items: [
        {
          id: 'main-workflow',
          src: primeNestLeadWorkflowImg,
          title: 'n8n Main Workflow — Lead Capture, Qualification & Temperature Routing',
          stageLabel: 'Workflow 01 · n8n',
          caption:
            'Published workflow showing Webhook capture, Normalize & Validate Lead Data, Google Sheets deduplication (If row does not exist / Insert row -> Restore Original Lead Data), OpenAI Message a model, Parse & Validate AI Qualification, HTTP Request, and Route Leads by AI Temperature across Hot, Warm, and Cold branches with Gmail alerts and Sheet completion tracking.',
          alt: 'Screenshot of n8n Main workflow inside Prime-nest-GHL-project showing webhook capture, data validation, Google Sheets deduplication, OpenAI qualification, HTTP request sync, and 3-way Hot, Warm, and Cold lead routing branches.',
        },
        {
          id: 'content-workflow',
          src: primeNestContentWorkflowImg,
          title: 'n8n Companion Workflow — PrimeNest AI Content Publishing',
          stageLabel: 'Workflow 02 · n8n',
          caption:
            'Published companion module triggered by an Article Request Form -> Generate Real Estate Article (OpenAI) -> Parse AI Article JSON -> Validate Article Quality -> WordPress Create a post -> Update WordPress Excerpt -> Generate Featured Image (Gemini) -> Upload & Attach Featured Image -> Notify Content Reviewer (Gmail).',
          alt: 'Screenshot of n8n PrimeNest AI Content Publishing workflow showing form trigger, OpenAI article generation, JSON and quality validation nodes, WordPress post creation, Gemini featured image generation, and reviewer email alert.',
        },
        {
          id: 'ghl-dashboard',
          src: primeNestGhlDashboardImg,
          title: 'GoHighLevel Dashboard — PrimeNest Realty Sales Pipeline',
          stageLabel: 'CRM View · GHL',
          caption:
            'GoHighLevel workspace for PrimeNest Realty displaying the PrimeNest Realty Sales Pipeline funnel ("New Lead" -> "AI Qualified...") with 19 open prototype opportunities (£0 total revenue / 0% won conversion in test environment).',
          alt: 'Screenshot of GoHighLevel PrimeNest Realty dashboard showing 19 open opportunities, £0 revenue test metrics, and PrimeNest Realty Sales Pipeline funnel from New Lead to AI Qualified.',
        },
      ],
    },
    overview:
      'Prime Nest Realty Automation System is an independently developed real estate automation architecture built across n8n Cloud and GoHighLevel. Rather than relying on manual spreadsheet sorting, its Main workflow ingests incoming webhook leads, normalizes and validates fields, checks Google Sheets to prevent duplicates, runs OpenAI lead qualification with JSON validation, sends qualified updates via HTTP Request toward GoHighLevel ("PrimeNest Realty Sales Pipeline"), and splits notifications into dedicated Hot, Warm, and Cold follow-up tracks.',
    businessProblem:
      'Real estate inquiries coming from forms or widgets often arrive with inconsistent formatting, risk creating duplicate CRM/sheet rows, and require rapid triage so high-intent buyers ("Hot" leads) get immediate attention while "Warm" and "Cold" inquiries still receive structured tracking without slipping through the cracks.',
    projectObjective:
      'Build a reliable, validation-first lead automation pipeline connecting webhook capture to AI qualification and GoHighLevel CRM visibility—while testing a companion AI content-publishing pipeline inside the same n8n project to automate WordPress real estate articles and media generation.',
    featureBreakdown: [
      {
        title: 'Webhook Lead Capture, Normalization & Schema Validation',
        detail:
          'Main workflow starts at Webhook -> Normalize Lead Data -> Validate Lead Data ({} Code node) so downstream integrations only receive clean, structured lead fields.',
        status: 'implemented',
      },
      {
        title: 'Google Sheets Deduplication & Context Merge',
        detail:
          'Branches through "If row does not exist" -> "Insert row" and merges back via "Restore Original Lead Data" (Combine) before calling OpenAI, preventing duplicate sheet records.',
        status: 'implemented',
      },
      {
        title: 'OpenAI Qualification with Parse & Validation Guard',
        detail:
          '"Message a model" evaluates the lead and passes output through "Parse & Validate AI Qualification" ({} Code node) before dispatching via "HTTP Request" to external/GHL pipeline.',
        status: 'implemented',
      },
      {
        title: '3-Way Temperature Routing (Hot, Warm & Cold Tracks)',
        detail:
          '"Route Leads by AI Temperature" splits flows into distinct Hot, Warm, and Cold branches—each preparing tailored payloads, sending Gmail alerts, and updating Google Sheets completion status.',
        status: 'implemented',
      },
      {
        title: 'GoHighLevel Sales Pipeline Visibility & Companion Content Workflow',
        detail:
          'GHL workspace tracks the "PrimeNest Realty Sales Pipeline" ("New Lead" -> "AI Qualified") with 19 open test records, paired with the published "PrimeNest - AI Content Publishing" WordPress + Gemini image workflow.',
        status: 'prototype',
      },
      {
        title: 'Timed Multi-Step Cold Re-Engagement & SMS/WhatsApp Cadence',
        detail:
          'Cold leads are currently categorized and alerted via Gmail + Sheet status completion; automated multi-day drip wait steps and WhatsApp/SMS re-engagement messages are planned extensions.',
        status: 'planned',
      },
    ],
    proposedAndImplementedSolution:
      'The implemented system treats data validation and state hygiene as first-class steps inside n8n. Before any AI call or CRM write executes, incoming webhooks pass through Set normalization, Code validation, and an idempotent Google Sheets existence check joined via a Merge ("Combine") node. AI qualification output is separately parsed and validated in Code before invoking the CRM HTTP Request and routing down temperature-specific alert and tracking branches.',
    architecture: {
      summary:
        'Verified node graph reconstructed directly from the three Prime-nest-GHL-project n8n and GoHighLevel screenshots.',
      primaryFlowLabel: 'Verified Lead Qualification & Routing Architecture',
      nodes: [
        {
          id: 'webhook-intake',
          title: 'Webhook Intake & Hygiene',
          subtitle: 'Webhook -> Normalize Lead Data -> Validate Lead Data',
          layer: 'Capture & Validation',
          status: 'implemented',
        },
        {
          id: 'sheets-dedupe',
          title: 'Google Sheets Deduplication',
          subtitle: 'If row does not exist -> Insert row -> Restore Original Lead Data (Combine)',
          layer: 'State Guard',
          status: 'implemented',
        },
        {
          id: 'openai-qualify',
          title: 'OpenAI Qualification & Parser',
          subtitle: 'Message a model -> Parse & Validate AI Qualification',
          layer: 'AI Classification',
          status: 'implemented',
        },
        {
          id: 'ghl-crm',
          title: 'HTTP Request -> GoHighLevel CRM',
          subtitle: 'PrimeNest Realty Sales Pipeline (New Lead -> AI Qualified)',
          layer: 'CRM Pipeline',
          status: 'implemented',
        },
        {
          id: 'temperature-router',
          title: 'Route Leads by AI Temperature',
          subtitle: '3 Switch Branches (Hot / Warm / Cold) -> Gmail Alert -> Mark Completed in Sheets',
          layer: 'Follow-Up Routing',
          status: 'implemented',
        },
      ],
      connections: [
        {
          fromLabel: 'Webhook Intake & Hygiene',
          toLabel: 'Google Sheets Deduplication',
          protocolOrAction: 'Validated lead payload checked before AI processing',
          status: 'implemented',
        },
        {
          fromLabel: 'Google Sheets Deduplication',
          toLabel: 'OpenAI Qualification & Parser',
          protocolOrAction: 'Merged original lead context + sheet row state',
          status: 'implemented',
        },
        {
          fromLabel: 'OpenAI Qualification & Parser',
          toLabel: 'HTTP Request -> GoHighLevel CRM',
          protocolOrAction: 'Validated AI qualification payload synced via HTTP API',
          status: 'implemented',
        },
        {
          fromLabel: 'HTTP Request -> GoHighLevel CRM',
          toLabel: 'Route Leads by AI Temperature',
          protocolOrAction: 'Switch splits leads into Prepare/Send/Mark Hot, Warm, and Cold tracks',
          status: 'implemented',
        },
        {
          fromLabel: 'PrimeNest - AI Content Publishing',
          toLabel: 'WordPress + Gemini + Gmail Reviewer',
          protocolOrAction: 'Companion n8n module in same project: Form -> OpenAI -> Validators -> WP Post & Image',
          status: 'prototype',
        },
      ],
      plannedExtensions: [
        {
          title: 'Automated Multi-Step Cold Lead Re-Engagement Sequences',
          connectionLabel: 'Planned: Cold Lead Branch / GHL AI Qualified -> Timed SMS & WhatsApp Drips',
          rationale:
            'Current Cold Lead routing prepares and sends email alerts and marks sheet completion; time-delayed follow-up sequences and WhatsApp nurture are planned next steps.',
        },
      ],
    },
    workflowExplanation: [
      {
        stepNumber: '01',
        title: 'Webhook Trigger & Payload Normalization',
        detail:
          'Main workflow listens on a Webhook endpoint, maps raw incoming lead fields via Normalize Lead Data, and runs Validate Lead Data before touching downstream stores.',
      },
      {
        stepNumber: '02',
        title: 'Sheet Lookup, Insert & Context Restore',
        detail:
          'Checks Google Sheets ("If row does not exist") to insert new lead records only once, then combines original normalized lead fields with sheet status in Restore Original Lead Data.',
      },
      {
        stepNumber: '03',
        title: 'AI Qualification & Strict Output Parsing',
        detail:
          'OpenAI "Message a model" evaluates the lead and routes output through "Parse & Validate AI Qualification" to ensure predictable temperature classification before CRM updates.',
      },
      {
        stepNumber: '04',
        title: 'HTTP API Integration & Temperature Branching',
        detail:
          'Sends an HTTP Request update and switches via "Route Leads by AI Temperature" into Hot, Warm, or Cold tracks—each generating a Gmail alert and marking completion in Google Sheets.',
      },
      {
        stepNumber: '05',
        title: 'GoHighLevel Pipeline & Companion Publishing Module',
        detail:
          'GoHighLevel reflects the "PrimeNest Realty Sales Pipeline" ("New Lead" -> "AI Qualified"), while the companion "PrimeNest - AI Content Publishing" workflow automates validated WordPress posts with Gemini featured images.',
      },
    ],
    technologiesUsed: [
      {
        name: 'n8n',
        category: 'Workflow Orchestration',
        role: 'Powers both the Main lead qualification router and the companion AI Content Publishing pipeline.',
      },
      {
        name: 'GoHighLevel',
        category: 'CRM & Pipeline',
        role: 'Manages the PrimeNest Realty Sales Pipeline stages (New Lead, AI Qualified) and opportunity tracking.',
      },
      {
        name: 'OpenAI API',
        category: 'AI Qualification & Copy',
        role: 'Generates structured lead temperature classifications and real estate article drafts.',
      },
      {
        name: 'Webhooks & HTTP Request',
        category: 'API Integration',
        role: 'Captures incoming form/widget payloads and syncs validated qualification results externally.',
      },
      {
        name: 'Google Sheets',
        category: 'Deduplication & Log',
        role: 'Performs existence checks, new-row inserts, and per-temperature completion status updates.',
      },
      {
        name: 'Gmail',
        category: 'Internal Notification',
        role: 'Dispatches separated Hot, Warm, and Cold lead alert messages plus content review notifications.',
      },
      {
        name: 'WordPress & Google Gemini',
        category: 'Companion Content Ops',
        role: 'Automates WordPress post/excerpt creation paired with Gemini featured-image generation in Workflow 02.',
      },
    ],
    testingAndValidation: [
      'Published both "Main workflow" and "PrimeNest - AI Content Publishing" inside the Prime-nest-GHL-project workspace on n8n Cloud.',
      'Included dedicated JavaScript Code validation gates at intake (Validate Lead Data), qualification (Parse & Validate AI Qualification), and content output (Parse AI Article JSON, Validate Article Quality).',
      'Verified GoHighLevel location dashboard ("PrimeNest Realty") with 19 Open test opportunities flowing into the PrimeNest Realty Sales Pipeline (£0 test revenue, confirming sandbox verification state).',
    ],
    technicalChallenges: [
      'Retaining complete webhook attributes after a conditional spreadsheet check/insert step—resolved with a Combine merge node ("Restore Original Lead Data").',
      'Preventing downstream CRM HTTP failures or broken email routing if an LLM returns malformed fields—resolved via explicit Code-node parsing and schema validation.',
      'Maintaining clean separation between urgent Hot alerts, standard Warm alerts, and Cold tracking without duplicating sheet state.',
    ],
    futureImprovements: [
      'Add time-delayed multi-touch SMS/WhatsApp follow-up sequences inside GoHighLevel for Cold leads routed out of n8n.',
      'Expose explicit dead-letter error handling and retry alert branches if HTTP Request or WordPress API calls fail.',
      'Document transparent numeric weighting criteria alongside the AI temperature classification labels.',
    ],
    omittedOrUnverifiedNotes: [
      'Independently built and tested in a sandbox workspace (19 open test opportunities, £0 revenue, 0% conversion); no paid client metrics or conversion improvements are claimed.',
      'Exact JavaScript logic, field mappings inside the collapsed Code/HTTP Request nodes, and multi-day cold re-engagement drip sequences are not visible in the screenshots and are omitted/listed as future work.',
    ],
  },
  {
    id: 'hospital-whatsapp-assistant',
    indexNumber: '03',
    name: 'AI WhatsApp Assistant for Hospital',
    category: 'Healthcare Messaging & RAG Automation',
    buildStatusLabel: 'Independent Portfolio System',
    buildDisclaimer:
      'Built independently to explore AI agents in healthcare operations using WhatsApp Cloud API test chats and a simulated clinic ("Sunrise Multispeciality Hospital") sheet CRM. Not a live clinical rollout.',
    shortDescription:
      'A Clinic AI Assistant built with n8n, WhatsApp Cloud API, and Pinecone RAG to automate patient chats, Calendar bookings, reminders, escalations, and Google Sheets CRM records.',
    cardHighlights: [
      'WhatsApp AI Agent checking Google Calendar slots, booking & cancelling visits',
      'Pinecone vector RAG answering clinic timings from synced Google Drive docs',
      '8-tab Google Sheets CRM tracking queues, escalations & scheduled triggers',
    ],
    cardTechnologies: [
      'n8n',
      'WhatsApp Cloud API',
      'Pinecone',
      'RAG',
      'LLMs',
      'Google Calendar',
      'Google Sheets',
    ],
    media: {
      type: 'gallery',
      caption:
        'Five system captures from the Hospital AI System build: the published AI Hospital Assistant n8n workflow, the 8-tab Google Sheets Operations Control Center, and three WhatsApp Cloud API test interactions.',
      items: [
        {
          id: 'wa-n8n-workflow',
          src: hospitalWhatsappN8nWorkflowImg,
          title: 'n8n Workflow — AI Hospital Assistant & RAG Ingestion',
          stageLabel: '01 · n8n Flow',
          caption:
            'Published n8n workflow ("Hospital AI System / AI Hospital Assistant") connecting WhatsApp Trigger, ConversationState lookup/merge, an AI Agent with OpenAI Chat Model + Pinecone Vector Store, Google Drive knowledge ingestion, Switch intent routing, Google Calendar booking/cancellation, scheduled reminders, and post-visit feedback triggers.',
          alt: 'Screenshot of n8n AI Hospital Assistant published workflow showing WhatsApp Trigger, AI Agent, Pinecone Vector Store, Google Drive ingestion, intent routing Switch, Google Calendar, Google Sheets logging, and scheduled triggers.',
        },
        {
          id: 'wa-crm-dashboard',
          src: hospitalWhatsappCrmSheetImg,
          title: "HOSPITAL's CRM — Operations Control Center Dashboard",
          stageLabel: '02 · CRM Hub',
          caption:
            'Multi-tab Google Sheets CRM (Dashboard, Patients, Appointments, ConversationState, FollowUps, Escalations, InteractionLog, Settings) tracking confirmed test appointments (APT-364, APT-377), cancellation share (33.3%), pending intents, and Active Escalations (ESC-393 complaint -> Doctor; ESC-403 emergency -> Emergency Team).',
          alt: 'Screenshot of HOSPITAL CRM Google Sheets dashboard showing upcoming appointments, status summary, conversation state summary, and active complaint/emergency escalations queue.',
        },
        {
          id: 'wa-booking-flow',
          src: hospitalWhatsappBookingChatImg,
          title: 'WhatsApp Conversation — Intake & Appointment Booking',
          stageLabel: '03 · Booking Chat',
          caption:
            'Test conversation on WhatsApp Business (+1 555-186-5790) collecting patient name, department preference, reason for visit, and preferred date/time while recognizing the caller phone automatically, then confirming October 5, 2026 at 10:00 AM IST.',
          alt: 'WhatsApp chat screenshot with Sunrise Multispeciality Hospital bot asking 4 booking questions and confirming appointment for Monday October 5, 2026 at 10:00 AM IST.',
        },
        {
          id: 'wa-rag-reminder',
          src: hospitalWhatsappRagReminderChatImg,
          title: 'WhatsApp Conversation — Pinecone RAG FAQ & Reminder Confirm',
          stageLabel: '04 · RAG & Confirm',
          caption:
            'Patient asks "What are the hospital timings" and receives exact OPD, registration desk, diagnostics, and emergency policy hours via RAG; later receives scheduled reminder ("Reply CONFIRM to confirm") and confirms via WhatsApp.',
          alt: 'WhatsApp chat screenshot showing clinic timings RAG answer, scheduled appointment reminder prompt, and patient Confirm response.',
        },
        {
          id: 'wa-diagnostics-cancel',
          src: hospitalWhatsappDiagnosticsCancelChatImg,
          title: 'WhatsApp Conversation — Second Booking & Live Cancellation',
          stageLabel: '05 · Cancel Flow',
          caption:
            'Patient books a Full Body Diagnostics appointment for October 6, 2026 at 12:00 PM IST and subsequently requests "I want to cancel my 1st appointment", triggering instant Google Calendar event deletion and sheet status update.',
          alt: 'WhatsApp chat screenshot showing booking for Full Body Diagnostics on October 6 at 12:00 PM IST followed by live cancellation of the October 5 morning appointment.',
        },
      ],
    },
    overview:
      'AI WhatsApp Assistant for Hospital is an independently developed healthcare workflow system built using n8n, WhatsApp Cloud API, Pinecone vector search (RAG), OpenAI LLMs, Google Calendar, and Google Sheets. Designed around a simulated clinic ("Sunrise Multispeciality Hospital"), it handles natural multi-turn patient messaging across appointment booking, slot availability checks, cancellations, clinic FAQ retrieval, scheduled reminders, escalation triage, and post-visit follow-up orchestration.',
    businessProblem:
      'Clinics managing patient enquiries over messaging channels often juggle manual appointment lookups, calendar double-booking checks, repetitive questions about timings or departments, missed appointment confirmations, and urgent complaints scattered across chats without centralized state tracking.',
    projectObjective:
      'Explore and validate how a single state-aware n8n orchestration pipeline can unify WhatsApp Cloud API messaging, vector-backed clinic knowledge retrieval (Pinecone RAG), Google Calendar slot synchronization, scheduled reminder/feedback triggers, and an auditable multi-tab Google Sheets CRM.',
    featureBreakdown: [
      {
        title: 'WhatsApp Conversational Booking & Google Calendar Sync',
        detail:
          'Captures caller phone automatically, gathers missing fields across turns (name, department, visit reason, date/time), checks Google Calendar availability, creates events, and logs APT-364 / APT-377 into Google Sheets.',
        status: 'implemented',
      },
      {
        title: 'Appointment Cancellation & Calendar Event Cleanup',
        detail:
          'When a patient requests cancellation via WhatsApp ("I want to cancel my 1st appointment"), n8n locates the calendar event, deletes it, updates the CRM status breakdown (Cancelled: 1), and confirms cancellation.',
        status: 'implemented',
      },
      {
        title: 'Pinecone Vector Store RAG + Google Drive Knowledge Sync',
        detail:
          'Google Drive Trigger ingests clinic policy documents using OpenAI Embeddings into Pinecone; the AI Agent queries Pinecone to answer OPD, registration, diagnostics, and Sunday service timings accurately.',
        status: 'implemented',
      },
      {
        title: 'Stateful Conversation Tracking & Multi-Tab Operations CRM',
        detail:
          'Reads and upserts ConversationState in Google Sheets alongside Patients, Appointments, FollowUps, Escalations, and InteractionLog tabs to maintain multi-turn memory and live dashboard KPIs.',
        status: 'implemented',
      },
      {
        title: 'Scheduled Appointment Reminders & Emergency/Complaint Escalation',
        detail:
          'Reminder Schedule Trigger filters due visits and sends "Reply CONFIRM to confirm" WhatsApp prompts; complaint and emergency intents log priority open escalation tickets (ESC-393 Doctor; ESC-403 Emergency Team).',
        status: 'implemented',
      },
      {
        title: 'Post-Visit Feedback Schedule Flow',
        detail:
          'PostVisit Schedule Trigger, candidate filter, feedback request sender, and sheet status update nodes are built and published on the n8n canvas, though live patient survey replies were not shown in the captured chat screenshots.',
        status: 'prototype',
      },
    ],
    proposedAndImplementedSolution:
      'The workflow pairs a conversational AI Agent (OpenAI LLM + short-term conversation memory + Pinecone Vector Store retrieval) with deterministic n8n routing ("Route by Intent") and persistent spreadsheet state ("Get Conversation State" / "Upsert Conversation State"). Separate Google Drive -> Pinecone document indexing ensures clinic policies stay separated from booking logic, while independent cron triggers automate appointment reminders and post-visit follow-ups.',
    architecture: {
      summary:
        'Verified end-to-end WhatsApp messaging, RAG indexing, scheduling, and CRM operations architecture captured across the published n8n canvas and CRM dashboard.',
      primaryFlowLabel: 'WhatsApp Patient Workflow & CRM Architecture',
      nodes: [
        {
          id: 'wa-cloud-trigger',
          title: 'WhatsApp Cloud API & Conversation State',
          subtitle: 'WhatsApp Trigger -> Get Conversation State -> Pending Reminder / Follow-up Checks',
          layer: 'Messaging Channel',
          status: 'implemented',
        },
        {
          id: 'wa-ai-rag',
          title: 'AI Agent & Pinecone RAG Knowledge Base',
          subtitle: 'AI Agent (OpenAI LLM + Memory) <- Pinecone Vector Store <- Google Drive Ingestion',
          layer: 'Reasoning & Retrieval',
          status: 'implemented',
        },
        {
          id: 'wa-intent-router',
          title: 'n8n Intent Router & Calendar Scheduling',
          subtitle: 'Switch Intent -> Check Availability -> Google Calendar Create / Find / Delete Event',
          layer: 'Orchestration & Calendar',
          status: 'implemented',
        },
        {
          id: 'wa-crm-sheets',
          title: "Google Sheets HOSPITAL's CRM (8 Tabs)",
          subtitle: 'Appointments, Patients, ConversationState, Escalations (ESC-393 / ESC-403), FollowUps, Logs',
          layer: 'CRM & Escalation Queue',
          status: 'implemented',
        },
        {
          id: 'wa-cron-triggers',
          title: 'Scheduled Reminder & Post-Visit Automation',
          subtitle: 'Reminder Schedule Trigger (Confirm Loop) & PostVisit Schedule Trigger (Feedback)',
          layer: 'Proactive Messaging',
          status: 'prototype',
        },
      ],
      connections: [
        {
          fromLabel: 'WhatsApp Cloud API & Conversation State',
          toLabel: 'AI Agent & Pinecone RAG Knowledge Base',
          protocolOrAction: 'Restores sheet state so multi-turn booking & CONFIRM replies keep context',
          status: 'implemented',
        },
        {
          fromLabel: 'Google Drive Trigger -> OpenAI Embeddings',
          toLabel: 'Pinecone Vector Store',
          protocolOrAction: 'Chunks & embeds clinic timings and policy docs for grounded answers',
          status: 'implemented',
        },
        {
          fromLabel: 'AI Agent & Pinecone RAG Knowledge Base',
          toLabel: 'n8n Intent Router & Calendar Scheduling',
          protocolOrAction: 'Structured intent triggers slot availability, Calendar create/delete, or FAQ reply',
          status: 'implemented',
        },
        {
          fromLabel: 'n8n Intent Router & Calendar Scheduling',
          toLabel: "Google Sheets HOSPITAL's CRM (8 Tabs)",
          protocolOrAction: 'Updates appointments, conversation state, and complaint/emergency escalation tickets',
          status: 'implemented',
        },
        {
          fromLabel: 'Scheduled Reminder & Post-Visit Automation',
          toLabel: 'WhatsApp Cloud API & Conversation State',
          protocolOrAction: 'Sends due appointment reminders (tested) and post-visit feedback messages (wired)',
          status: 'prototype',
        },
      ],
      plannedExtensions: [
        {
          title: 'Confirmed-Date Template Formatting Hardening',
          connectionLabel: 'Refinement: Reminder Confirm Branch -> Appointment Date Interpolation',
          rationale:
            'Screenshot testing surfaced an "appointment on undefined" interpolation gap on the CONFIRM reply path; tightening field mapping prevents missing dates in follow-up confirmations.',
        },
      ],
    },
    workflowExplanation: [
      {
        stepNumber: '01',
        title: 'Inbound WhatsApp Normalization & State Restoration',
        detail:
          'WhatsApp Trigger receives patient messages, loads any open record from ConversationState, and checks if the message is a reminder "Confirm" or pending follow-up before entering free-form AI triage.',
      },
      {
        stepNumber: '02',
        title: 'Grounded AI Triage & Google Drive -> Pinecone RAG',
        detail:
          'Clinic documents dropped into Google Drive are embedded via OpenAI into Pinecone; the AI Agent retrieves clinic timings and policy answers directly from Pinecone while extracting booking/cancellation fields.',
      },
      {
        stepNumber: '03',
        title: 'Intent Routing, Calendar Availability & Event Sync',
        detail:
          'The Route by Intent Switch validates complete booking parameters, verifies open Google Calendar slots, creates or deletes calendar events, and replies cleanly on WhatsApp with localized date/time summaries.',
      },
      {
        stepNumber: '04',
        title: 'Multi-Tab Operations CRM & Escalation Dispatch',
        detail:
          'Every interaction updates the Google Sheets Dashboard, Appointments schedule (APT-364, APT-377), and Active Escalations Queue—routing complaints (high -> Doctor) and emergencies (critical -> Emergency Team).',
      },
      {
        stepNumber: '05',
        title: 'Scheduled Reminder & Post-Visit Loops',
        detail:
          'Dedicated cron triggers periodically scan due appointments for WhatsApp CONFIRM reminders and post-visit feedback outreach, marking reminder/feedback completion back to the CRM sheet.',
      },
    ],
    technologiesUsed: [
      {
        name: 'n8n',
        category: 'Workflow Engine',
        role: 'Hosts the published AI Hospital Assistant orchestrator, cron triggers, Switch router, and RAG pipeline.',
      },
      {
        name: 'WhatsApp Cloud API',
        category: 'Messaging Channel',
        role: 'Handles real-time patient chat triggers, structured replies, booking confirmations, and reminders.',
      },
      {
        name: 'Pinecone & RAG',
        category: 'Knowledge Retrieval',
        role: 'Indexes Google Drive clinic documentation via OpenAI Embeddings for factual clinic Q&A.',
      },
      {
        name: 'LLMs (OpenAI Chat Model)',
        category: 'AI Reasoning',
        role: 'Powers conversational understanding, slot detail collection, intent classification, and escalation detection.',
      },
      {
        name: 'Google Calendar',
        category: 'Scheduling API',
        role: 'Validates open consultation slots, creates booking events, and removes cancelled visits.',
      },
      {
        name: 'Google Sheets CRM',
        category: 'Operations Control Center',
        role: 'Maintains 8 operational sheets tracking appointments, patients, conversation state, escalations, and logs.',
      },
    ],
    testingAndValidation: [
      'Published and executed the n8n "AI Hospital Assistant" workflow (404 workspace executions tracked on n8n Cloud).',
      'Validated end-to-end WhatsApp booking across multiple turns: Oct 5 General consultation (APT-364) and Oct 6 Full Body Diagnostics (APT-377) recorded in HOSPITAL CRM.',
      'Verified live Pinecone RAG clinic timings retrieval ("What are the hospital timings") returning OPD, registration desk, diagnostics, and emergency notices.',
      'Tested live appointment cancellation ("I want to cancel my 1st appointment"), updating the CRM status summary to Cancelled: 1 (33.3%) and sending confirmation.',
      'Verified reminder prompt dispatch ("Reply CONFIRM to confirm") and Active Escalations logging for ESC-393 (complaint -> Doctor) and ESC-403 (emergency -> Emergency Team).',
    ],
    technicalChallenges: [
      'Maintaining seamless conversation state across asynchronous WhatsApp turns so partial booking slots and reminder "CONFIRM" replies resolve cleanly via ConversationState.',
      'Spotting and diagnosing an edge-case variable reference bug ("appointment on undefined") during the Reminder Confirm reply test so template mapping can be hardened.',
      'Routing critical emergency keywords and negative complaints immediately to dedicated escalation queues rather than letting the bot handle urgent clinical issues solo.',
    ],
    futureImprovements: [
      'Resolve the date-variable lookup on the Reminder "Confirm" reply branch so confirmed reminder messages always echo the formatted appointment date.',
      'Capture and validate live patient survey responses flowing through the published PostVisit Schedule Trigger into FollowUps.',
      'Migrate spreadsheet storage to a transactional database and enforce healthcare compliance controls before any clinical deployment.',
    ],
    omittedOrUnverifiedNotes: [
      'Independently built portfolio project tested with simulated clinic data ("Sunrise Multispeciality Hospital", test caller "Zarhaam", WhatsApp test line +1 555-186-5790); not a deployed client or HIPAA production environment.',
      'No clinical diagnostic metrics, response-time SLAs, or real patient outcome percentages are claimed.',
    ],
  },
]
