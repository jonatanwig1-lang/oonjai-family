# OonJai Family (อุ่นใจ แฟมิลี่)

## Mobile App Design System --- DESIGN.md

**Product:** Premium All-in-One Family Health & Care Companion\
**Market:** Thailand\
**Audience:** Family members aged 10--80, caregivers, and older adults\
**Product promise:** One family. One health hub. One peace of mind.\
**Version:** 1.0 --- Product and UI foundation

------------------------------------------------------------------------

## 1. Product vision

OonJai Family helps a family coordinate everyday health and care in one
calm, trustworthy place. It should make routine care easier while
helping families respond clearly when something goes wrong.

The product is not a replacement for a doctor, hospital, emergency
service, or professional caregiver. It is a coordination and information
tool that helps users organize care, communicate, and access appropriate
help.

### Product principles

1.  **Calm before clever.** Reduce anxiety and cognitive load. Avoid
    noisy dashboards, excessive alerts, and decorative complexity.
2.  **Family-connected, privacy-respecting.** Share only the information
    each person has permission to see.
3.  **Senior-friendly by default.** Readable Thai, large controls, clear
    labels, forgiving interactions, and accessible alternatives.
4.  **Safety-critical actions are unmistakable.** SOS must be visually
    and behaviorally distinct from ordinary actions.
5.  **Useful even when something fails.** Show offline, delayed,
    permission-denied, and unavailable states honestly.
6.  **Human care stays central.** Automation supports family decisions;
    it does not diagnose or make high-stakes medical decisions.

------------------------------------------------------------------------

## 2. Audience and roles

### Primary audiences

-   **Family organizer:** Sets up the family circle, invites members,
    manages permissions, and coordinates care.
-   **Caregiver:** Helps a member with medication, appointments,
    check-ins, and follow-up.
-   **Older adult:** Uses a simplified home screen, reminders, one-tap
    confirmations, and emergency help.
-   **Teen / younger member:** Uses age-appropriate access and only the
    health information shared with them or their guardian.
-   **Health professional (future/limited role):** May receive
    information or appointment requests only through an explicitly
    authorized workflow.

### Role and access model

Use explicit, revocable permissions rather than assuming that family
relationship means unrestricted access.

-   **Owner / Family admin:** Manages family circle, invitations, and
    access settings.
-   **Member:** Manages their own profile and chooses what to share,
    subject to applicable guardian rules.
-   **Caregiver:** Receives only the permissions needed for assigned
    care tasks.
-   **Guardian:** Manages an eligible minor's account and sharing
    according to applicable law and product policy.
-   **Emergency contact:** Receives SOS alerts and location only when
    the user has enabled and authorized that workflow.

Every sensitive action should record who performed it and when. Provide
a visible way to review and revoke access.

------------------------------------------------------------------------

## 3. Information architecture

### Recommended primary navigation

Keep the bottom navigation to **four destinations**:

1.  **Home** --- family overview, today's priorities, urgent alerts.
2.  **Health** --- medications, vitals, conditions, allergies, health
    records.
3.  **Family** --- member profiles, care assignments, permissions,
    check-ins.
4.  **Care** --- appointments, telehealth entry points, care plans,
    providers.

Place **SOS** as a persistent, clearly separated action rather than a
fifth ordinary navigation destination. The SOS entry should be available
from key screens without competing with routine buttons.

### Home screen hierarchy

1.  Greeting and selected family / member context.
2.  **Needs attention** --- missed medication, urgent follow-up,
    unresolved SOS, or important appointment changes.
3.  Today's care timeline --- medication and appointments.
4.  Family health snapshot --- concise, permission-aware indicators.
5.  Quick actions --- Add medication, record vital, book / manage
    appointment, check in.
6.  Recent family activity --- only if the user has permission to view
    it.

Do not show every metric on the home screen. Prioritize tasks that
require action.

------------------------------------------------------------------------

## 4. Design language

### Visual direction

**Warm Quiet Luxury meets Friendly Healthcare.**

The interface should feel composed, reassuring, premium, and human. Use
warm neutrals, restrained color, generous spacing, rounded surfaces, and
subtle depth. Avoid clinical coldness, neon gradients, dense dashboards,
and decorative charts without a clear purpose.

### Color tokens

  -------------------------------------------------------------------------
  Token                     Hex                     Usage
  ------------------------- ----------------------- -----------------------
  `color-bg`                `#FAF8F5`               Main warm cream
                                                    background

  `color-surface`           `#FFFFFF`               Cards, sheets, dialogs

  `color-border`            `#EDE8E0`               Warm separators and
                                                    outlines

  `color-primary`           `#1F5E4B`               Primary brand,
                                                    navigation, primary
                                                    actions

  `color-primary-pressed`   `#174A3B`               Pressed / active
                                                    primary state

  `color-accent`            `#E06A4B`               Secondary CTA and warm
                                                    highlights

  `color-sos`               `#D9383A`               SOS and confirmed
                                                    emergency states only

  `color-text`              `#242A27`               Primary text

  `color-text-muted`        `#6F7771`               Supporting text

  `color-success`           `#2F7A5B`               Completed / healthy
                                                    status

  `color-warning`           `#B87928`               Attention needed

  `color-info`              `#467A91`               Informational status

  `color-disabled`          `#B9BDB9`               Disabled controls
  -------------------------------------------------------------------------

**Color rules**

-   Crimson is reserved strictly for SOS, active emergency states, and
    emergency-specific confirmations.
-   Terracotta is not an emergency color. Use it for secondary actions
    and non-critical highlights.
-   Never communicate status by color alone; pair color with a label
    and, where useful, an icon.
-   Check text/background contrast, especially for small Thai text and
    disabled states.

### Typography

Preferred typefaces: **Prompt** or **Plus Jakarta Sans**. Use a
consistent font family with full Thai glyph support. If using Plus
Jakarta Sans, verify Thai fallback rendering on all supported devices.

  ---------------------------------------------------------------------------
  Style                 Suggested size               Weight Usage
  --------------- -------------------- -------------------- -----------------
  Display                    30--34 px             600--700 Rare hero /
                                                            welcome heading

  H1                         26--28 px             600--700 Screen title

  H2                         21--24 px                  600 Section title

  H3                         18--20 px                  600 Card title

  Body large                 17--18 px             400--500 Senior-friendly
                                                            primary content

  Body                           16 px             400--500 Default body

  Label                      14--15 px             500--600 Field labels and
                                                            metadata

  Caption                    13--14 px             400--500 Secondary
                                                            metadata; avoid
                                                            for critical
                                                            instructions
  ---------------------------------------------------------------------------

Use generous line height (about 1.45--1.6 for Thai body copy). Avoid
long all-caps English labels. Use plain Thai wording and familiar terms.

### Spacing and shape

-   Base spacing unit: **4 px**.
-   Common spacing: 8, 12, 16, 20, 24, 32 px.
-   Screen horizontal padding: 20 px (increase on larger devices where
    appropriate).
-   Card padding: 16--20 px.
-   Card radius: 20--24 px.
-   Input / button radius: 14--18 px.
-   Pill radius: fully rounded, for short status chips only.
-   Border: 1 px warm border `#EDE8E0`.
-   Shadows: soft, diffused, low opacity; avoid heavy floating-card
    shadows.

### Iconography

Use a consistent rounded icon family. Icons should be paired with text
for important actions. Avoid ambiguous icons for medication, emergency,
permissions, or health status.

------------------------------------------------------------------------

## 5. Core components

### Buttons

-   Primary: forest sage fill, white text.
-   Secondary: white surface, warm border, forest sage text.
-   Tertiary: text action; use sparingly.
-   Destructive: reserved for destructive non-emergency actions, never
    styled like SOS.
-   SOS: crimson, explicit "ขอความช่วยเหลือฉุกเฉิน" label and emergency
    icon.

Minimum touch target: **48 × 48 dp**; prefer 52--56 dp for senior-facing
primary actions. Keep sufficient spacing between adjacent actions.

### Cards

Use white elevated cards with warm borders. A card should contain one
clear purpose and a visible hierarchy: title, key information, status,
next action. Avoid stacking too many chips and tiny metrics.

### Status chips

Use concise text labels such as "ยืนยันแล้ว", "รอยืนยัน", "เลยเวลา",
"ต้องติดตาม". Include an icon or text so the meaning is not
color-dependent.

### Forms

-   One question per field group.
-   Persistent labels; do not rely on placeholder text alone.
-   Thai examples and clear date/time formats.
-   Explain why sensitive information is requested.
-   Validate inline and preserve entered data after recoverable errors.
-   Use step-by-step flows for complex tasks.

### Charts and health metrics

-   Show units, date/time, and context.
-   Use readable labels and a clear time range.
-   Avoid implying diagnosis from a single reading.
-   Include "ข้อมูลนี้ไม่ใช่การวินิจฉัย" where interpretation could be
    misunderstood.
-   Offer a simple list view for users who find charts difficult.

------------------------------------------------------------------------

## 6. Feature map and recommendations

The screenshot already establishes six useful concepts: Family Care
Home, Medication Schedule, Family Profiles, Care & Appointments, Senior
Mode Home, and SOS Active. Retain these as the foundation, then extend
them in a phased way.

### A. Existing foundation --- refine

#### Family Care Home

-   Family overview and today's care tasks.
-   Vitals snapshot and care status.
-   Appointment preview.
-   Quick access to telehealth and SOS.

**Improve:** Add a clear "Needs attention" section, last-updated
timestamps, and a member filter. Do not mix routine reminders with
emergency alerts.

#### Medication Schedule

-   Daily medication timeline.
-   Dose, time, instructions, and taken / not taken confirmation.
-   Add / edit medication.

**Add:** medication start and end dates, refill reminders, prescription
photo / document attachment, medication history, caregiver confirmation
permissions, and missed-dose escalation rules configurable by the user.
Do not tell users to double a missed dose; direct them to the
prescription instructions or a qualified professional.

#### Family Profiles

-   Member identity and relationship.
-   Blood type, allergy, condition, and basic health information.

**Improve:** Add emergency medical summary, current medication list,
relevant history, preferred hospital / provider, primary caregiver, and
consent / sharing settings. Mark unverified information as unverified
and show the last update.

#### Care & Appointments

-   Appointment list and status.
-   Telehealth entry point.
-   Directions / reschedule actions.

**Add:** appointment preparation checklist, documents to bring,
reminders, post-visit notes, follow-up tasks, and a way to record the
clinician's instructions in the user's own words.

#### Senior Mode

-   Simplified daily view.
-   Large medication confirmation.
-   Call caregiver and SOS actions.

**Improve:** persistent large text controls, voice-assisted reading,
fewer choices per screen, clear back navigation, high-contrast option,
and an optional trusted-person setup flow.

#### SOS Active

-   Emergency activation.
-   GPS location sharing.
-   Medical ID and emergency contact information.
-   Direct call action.

**Improve:** explicit activation feedback, alert delivery status,
responder acknowledgement, location freshness, battery / network
limitations, and a clear cancel / false-alarm process. Do not claim that
emergency services have been contacted unless an actual supported
integration confirms it.

### B. High-priority features to add (P0 / MVP)

These close the most important gaps in everyday care and safety.

1.  **Family invitation and permission management**
    -   Invite by phone / link with verification.
    -   Assign owner, member, caregiver, and guardian roles.
    -   Per-member and per-data-category sharing.
    -   Revoke access and review activity history.
2.  **Care task and caregiver coordination**
    -   Assign tasks such as medication, appointment transport, and
        check-in.
    -   Task owner, due time, status, and handover note.
    -   Prevent duplicate work by showing who has accepted a task.
3.  **Medication safety workflow**
    -   Clear scheduled / taken / skipped / missed states.
    -   Dose and instruction details.
    -   Reminder acknowledgement and configurable escalation.
    -   Medication list visible on the emergency summary, subject to
        permissions.
4.  **Emergency readiness**
    -   Emergency contacts and preferred response instructions.
    -   Medical ID with allergies, conditions, medications, and
        important notes.
    -   Location permission and location freshness indicator.
    -   Test mode that cannot accidentally send a real SOS.
    -   Delivery / acknowledgement states and fallback instructions.
5.  **Health record and document vault**
    -   Upload prescriptions, lab results, discharge summaries, and
        visit documents.
    -   Categorize by member and date.
    -   Search and share a selected document with explicit permission.
    -   Clearly distinguish uploaded documents from verified clinical
        records.
6.  **Notifications and quiet hours**
    -   Separate routine, important, and emergency notification
        categories.
    -   Per-member and per-event preferences.
    -   Quiet hours for routine alerts, never silently suppressing an
        active emergency workflow.
    -   In-app notification history and delivery state where available.
7.  **Accessibility and Senior Mode settings**
    -   Text size, contrast, reduced motion, and screen-reader support.
    -   Large tap targets and plain-language labels.
    -   Optional trusted caregiver shortcut.
    -   Do not make Senior Mode a separate product with missing
        features; it should be an accessible presentation of the same
        core capabilities.

### C. Useful next-stage features (P1)

1.  **Vitals tracking:** blood pressure, heart rate, temperature, oxygen
    saturation, weight, and blood glucose where relevant. Let users add
    readings manually first; device integrations can follow.
2.  **Health trends:** weekly / monthly views, personal notes, and
    exportable summaries for appointments.
3.  **Care plans:** recurring tasks for chronic or post-discharge care,
    with professional guidance entered by the user or care team.
4.  **Refill and supply management:** medication refill dates and basic
    care supplies.
5.  **Family check-in:** "ถึงบ้านแล้ว", "ทานข้าวแล้ว", "สบายดี" with
    configurable frequency and privacy.
6.  **Appointment follow-up:** reminders for tests, referrals, and
    repeat visits.
7.  **Telehealth workflow:** provider discovery, booking, consent, call
    troubleshooting, and post-consultation notes. Availability depends
    on actual provider partnerships.
8.  **Thai calendar and date clarity:** Buddhist Era display where
    appropriate, with unambiguous date storage and clear time zone
    handling.
9.  **Caregiver handover:** structured notes for shift changes or when
    another family member takes over.
10. **Multi-language support:** Thai first, English next; keep language
    switching easy.

### D. Advanced / later roadmap (P2)

-   Wearable and connected medical device integrations.
-   OCR to extract medication or document details, always requiring user
    confirmation before saving.
-   AI-assisted summaries of user-entered records, with source
    references and clear uncertainty.
-   Family care insights based on recorded data, without diagnosis or
    treatment recommendations.
-   Provider / clinic portal and authorized care-team collaboration.
-   Insurance and benefits information, if reliable partners and consent
    flows are available.
-   Medication interaction or clinical decision support only with
    qualified clinical governance, validated data, and appropriate
    regulatory review.

------------------------------------------------------------------------

## 7. Critical user journeys

### Journey 1 --- Add a family member

1.  Owner taps **Add family member**.
2.  Enters name and relationship; chooses whether the person will create
    their own account or be assisted.
3.  Sends invitation using a verified channel.
4.  Invitee accepts and reviews the requested permissions.
5.  Owner assigns caregiver / guardian responsibilities where
    appropriate.
6.  Both can review and change sharing permissions later.

**Success criteria:** no member is silently added to another person's
private health data; invitation and consent states are visible.

### Journey 2 --- Medication reminder

1.  User receives a reminder with medication name, dose, and scheduled
    time.
2.  Opens the reminder and sees the instructions.
3.  Taps **ยืนยันว่าทานแล้ว**, **ข้าม**, or **เตือนอีกครั้ง**.
4.  The app records the actor and timestamp.
5.  If not acknowledged, follow the user's configured escalation policy.
6.  Caregiver sees only the status they are authorized to see.

**Success criteria:** no ambiguous confirmation; no automatic assumption
that a medicine was taken because a notification was opened.

### Journey 3 --- SOS

1.  User taps the clearly labelled SOS action.
2.  App presents a deliberate confirmation step appropriate to the
    user's setup, with an accessible countdown / cancel option where
    suitable.
3.  On confirmation, app starts the configured alert workflow.
4.  Shows whether the alert was sent, delivery is pending, or sending
    failed.
5.  Shares location only if permission and connectivity allow; show the
    timestamp and accuracy / freshness when available.
6.  Notifies configured contacts and offers a direct call action.
7.  Responder acknowledges; the user sees acknowledgement status.
8.  User can close the incident with a clear resolution flow.

**Safety requirements:** SOS must not be triggered by accidental taps;
avoid unnecessary friction during genuine emergencies; support low
connectivity; never present a failed delivery as success.
Emergency-service calling or dispatch requires a separately verified,
supported integration.

### Journey 4 --- Prepare for an appointment

1.  User opens an upcoming appointment.
2.  Reviews date, time, location / call link, and provider details.
3.  Sees a checklist of documents and questions.
4.  Selects the records they want to share.
5.  After the appointment, records instructions and follow-up actions.
6.  Adds a reminder for the next step.

------------------------------------------------------------------------

## 8. Screen specifications

### Home

-   Family selector and member context.
-   Needs-attention panel.
-   Today's medication and appointment timeline.
-   Health snapshot with units and last updated.
-   Quick actions.
-   Emergency action remains visible but visually separate.

### Medication detail

-   Medication name and optional photo.
-   Dose, route, schedule, instructions, start / end date.
-   Prescriber / source and last verified date if known.
-   Reminder settings.
-   History of taken / skipped / missed events.
-   Edit and discontinue controls with confirmation.

### Member profile

-   Personal details and relationship.
-   Emergency medical summary.
-   Conditions, allergies, medications, and health records.
-   Caregiver and emergency contacts.
-   Permissions and sharing controls.
-   Last updated / verification labels.

### Appointment detail

-   Provider, date, time, location / call access.
-   Status and reminder settings.
-   Preparation checklist and attached documents.
-   Questions to ask.
-   Follow-up instructions and tasks.

### SOS screen

-   Strong crimson emergency banner.
-   Plain-language status.
-   Location state and timestamp.
-   Medical ID summary.
-   Emergency contacts and direct call actions.
-   Cancel / resolve flow with appropriate safeguards.

------------------------------------------------------------------------

## 9. Notifications

Use concise, actionable notifications. Example copy:

-   Medication: **ถึงเวลาทานยาแล้ว** --- "Am... 5 mg ตามตารางเวลา 08:00
    น."
-   Appointment: **มีนัดหมายพรุ่งนี้** --- "ตรวจสุขภาพกับ Dr. Somchai เวลา 09:30
    น."
-   Care task: **มีงานดูแลรอยืนยัน** --- "คุณได้รับมอบหมายให้ช่วยพาคุณแม่ไปพบแพทย์"
-   Missed reminder: **ยังไม่ได้ยืนยันการทานยา** ---
    "ต้องการเปิดดูรายละเอียดหรือแจ้งผู้ดูแลไหม?"
-   SOS: **มีการส่งสัญญาณขอความช่วยเหลือ** --- show recipient and delivery
    state; never imply receipt without confirmation.

Do not expose sensitive medical details in lock-screen previews by
default. Let users choose preview privacy.

------------------------------------------------------------------------

## 10. Privacy, security, and trust

Health information is sensitive. Build privacy into the product from the
beginning.

-   Design for Thailand's Personal Data Protection Act (PDPA) and obtain
    qualified legal review before launch.
-   Collect only data needed for a clearly explained purpose.
-   Use explicit consent and age-appropriate guardian processes where
    applicable.
-   Provide access, correction, export, and deletion workflows as
    legally and operationally appropriate.
-   Encrypt data in transit and at rest.
-   Use secure authentication, session management, and account recovery.
-   Apply role-based and record-level access controls.
-   Log sensitive access and changes.
-   Do not put health details in analytics events, crash logs, or
    notification previews unnecessarily.
-   Provide clear retention and deletion policies.
-   Verify third-party providers and integrations before sharing data.
-   Separate emergency access policy from routine family sharing; make
    the policy transparent.

------------------------------------------------------------------------

## 11. Accessibility and inclusive design (ages 10--80)

-   Support dynamic text sizing without clipping or hiding actions.
-   Minimum 48 dp touch targets; aim for 52--56 dp for critical senior
    actions.
-   High contrast and non-color status indicators.
-   Screen reader labels for icons, charts, and controls.
-   Avoid gestures as the only way to complete a task.
-   Keep primary actions in predictable positions.
-   Use short sentences and familiar Thai terms.
-   Provide clear confirmation and undo where safe.
-   Support reduced motion and avoid flashing / rapidly pulsing
    elements.
-   Test with older adults, people with low vision, and users with
    limited digital confidence.
-   For minors, use age-appropriate copy, privacy, and guardian
    controls.

------------------------------------------------------------------------

## 12. Reliability and non-functional requirements

-   Show offline / poor-network state and last successful sync time.
-   Queue safe, non-urgent updates for retry; never imply an SOS was
    delivered while it is pending.
-   Handle notification permission denial gracefully.
-   Handle location permission denial with a clear alternative, such as
    direct call and manually shared location.
-   Prevent duplicate medication confirmations and duplicate task
    assignment where possible.
-   Keep an audit trail for medication events, permission changes, and
    SOS state transitions.
-   Use local time for display and a consistent time-zone strategy for
    storage.
-   Support Thai Buddhist Era display without corrupting date
    calculations.
-   Provide backup / recovery and account security procedures.
-   Monitor crashes and service health without collecting unnecessary
    health content.

------------------------------------------------------------------------

## 13. Product metrics

Measure usefulness and safety, not just screen engagement.

-   Percentage of invited family members who successfully join.
-   Medication reminder acknowledgement rate and missed-reminder
    follow-up rate.
-   Appointment attendance / reminder completion.
-   Care tasks completed and handover success.
-   Time to acknowledge an SOS alert (only where the workflow supports
    measurement).
-   Failed / pending SOS delivery rate.
-   Accessibility task success among older adults.
-   Permission comprehension and revocation success.
-   User-reported confidence and reduced coordination burden.

Do not optimize for more notifications or more time spent in the app.

------------------------------------------------------------------------

## 14. Suggested delivery roadmap

### Phase 1 --- Safe, usable MVP

-   Core family circle and permission model.
-   Home dashboard and member profiles.
-   Medication schedule and confirmation history.
-   Appointment reminders and details.
-   Emergency contacts, medical ID, and carefully scoped SOS workflow.
-   Senior Mode / accessibility settings.
-   Notification preferences and audit history.

### Phase 2 --- Coordinated care

-   Caregiver task assignment and handover.
-   Document vault.
-   Vitals tracking and trends.
-   Appointment preparation and follow-up.
-   Family check-ins and refill reminders.

### Phase 3 --- Connected ecosystem

-   Device integrations.
-   Telehealth and provider partnerships.
-   OCR-assisted record entry.
-   Carefully governed AI summaries and care insights.
-   Authorized provider / care-team collaboration.

**Release principle:** Do not launch a feature that appears to provide
emergency dispatch, clinical advice, or verified medical data until the
supporting service, governance, and operational process are real and
tested.

------------------------------------------------------------------------

## 15. Definition of done

A feature is ready when:

-   Its purpose and primary action are clear to a first-time user.
-   It works with Thai text and larger font settings.
-   Touch targets and contrast meet accessibility goals.
-   Loading, empty, error, offline, and permission-denied states are
    designed.
-   Sensitive data visibility follows the permission model.
-   User actions are confirmed and recorded where appropriate.
-   Emergency and medical wording has been reviewed by relevant
    specialists.
-   It has been tested with both younger and older users.
-   Analytics do not expose unnecessary health information.

------------------------------------------------------------------------

## 16. Final product recommendation

The strongest differentiator for OonJai Family should be **family care
coordination**, not simply a collection of health tools.

Prioritize these three capabilities above adding many more screens:

1.  **Shared care tasks with clear ownership** --- everyone knows who is
    doing what.
2.  **Reliable medication and appointment follow-through** ---
    reminders, confirmation, history, and appropriate escalation.
3.  **A trustworthy emergency readiness system** --- medical ID,
    contacts, location state, acknowledgement, and honest delivery
    status.

Keep the experience visually quiet and the information architecture
simple. Put advanced capabilities behind progressive disclosure so that
a person who only needs to confirm a medicine or call a caregiver can do
so in one or two obvious actions.
