import type { Metadata } from "next"
import { email } from "@/constants/socials"
import {
  YUWI_LEGAL_EFFECTIVE_DATE,
  YUWI_LEGAL_VERSION,
  YUWI_SUPPORT_EMAIL,
  yuwiPrivacy,
  yuwiTerms,
} from "@/constants/yuwiLegal"

export const developer = {
  name: "Richie Christian De Guzman",
  email,
  location: "Antipolo, Rizal, Philippines",
  twitter: "@ChichiCode0",
}

export type PolicySection = {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
}

export type PublishedApp = {
  slug: string
  name: string
  tagline: string
  description: string
  icon: string
  // Phone screenshots (portrait, 1:2), shown in order on the app page.
  screenshots: { src: string; alt: string }[]
  category: string
  packageName: string
  // Anything but "live" hides the Play Store button until the listing is public.
  status: "live" | "testing" | "coming-soon"
  // Shown as a "Platforms" list on the app page, e.g. Android: Closed testing.
  platforms?: { name: string; status: string }[]
  // Wide store graphic shown under the hero (1024x500).
  banner?: { src: string; alt: string; width: number; height: number }
  // Support address for this app if it differs from developer.email.
  supportEmail?: string
  playStoreUrl: string
  sourceUrl?: string
  minAndroid: string
  features: { title: string; body: string }[]
  permissions: { name: string; why: string }[]
  dataSafety: { label: string; value: string }[]
  // ISO date. Bump it whenever the policy text changes.
  policyUpdated: string
  privacy: PolicySection[]
  // Overrides the generated intro line on the privacy page.
  privacyIntro?: string
  // e.g. "Version 3": shown next to the date on the legal pages.
  legalVersion?: string
  extraTerms?: PolicySection[]
  // App-specific terms that replace baseTerms() entirely (the in-app copy must match).
  terms?: { title: string; intro?: string; sections: PolicySection[] }
  // intro is app-specific on purpose: Google reviews the deletion page.
  deletion: { intro: string; steps: string[]; notes: string[] }
}

export const apps: PublishedApp[] = [
  {
    slug: "seishin",
    name: "Seishin",
    tagline: "Your calendar, tasks and notes, with an AI assistant that lives on your phone.",
    description:
      "Seishin is an offline-first life manager for Android. Plan your day on a timeline, keep tasks and notes in one place, scan printed schedules with the camera, and ask an AI assistant to add things for you. There is no account and no Seishin server: everything you create stays on your device.",
    icon: "/apps/seishin/icon.png",
    screenshots: [
      { src: "/apps/seishin/screenshots/03-tasks.png", alt: "Tasks grouped into Overdue, Today and Upcoming" },
      { src: "/apps/seishin/screenshots/02-agenda.png", alt: "Agenda view listing today's tasks and events" },
      { src: "/apps/seishin/screenshots/09-upcoming.png", alt: "Upcoming view with tasks and the next events" },
      { src: "/apps/seishin/screenshots/04-add-task.png", alt: "Adding a task with Today, Tomorrow and Next week chips" },
      { src: "/apps/seishin/screenshots/05-task-detail.png", alt: "A checklist task with progress and reminder settings" },
      { src: "/apps/seishin/screenshots/06-notes.png", alt: "Coloured notes grid with a pinned note" },
      { src: "/apps/seishin/screenshots/07-alarm.png", alt: "Full-screen event alarm with Snooze and Dismiss" },
      { src: "/apps/seishin/screenshots/08-themes.png", alt: "Theme and accent colour settings" },
    ],
    category: "Productivity",
    packageName: "com.seishin.app",
    status: "coming-soon",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.seishin.app",
    sourceUrl: "https://github.com/rylsherdamz-rgb/Seishin",
    minAndroid: "Android 6.0+",
    features: [
      {
        title: "Calendar that thinks in days",
        body: "Timeline, agenda and upcoming views with recurring events, all-day items and quick add like “Gym tomorrow 6pm for 1h”.",
      },
      {
        title: "Tasks that won't let you forget",
        body: "Due dates, priorities and persistent reminders you can mark done or snooze right from the notification.",
      },
      {
        title: "Notes with attachments",
        body: "Colored notes with photos and files, plus YouTube summaries from a pasted link.",
      },
      {
        title: "Scan a schedule",
        body: "Point the camera at a printed timetable or flyer. Text is read on the device and turned into events.",
      },
      {
        title: "AI assistant, your choice of brain",
        body: "Run a local model completely offline, or plug in your own NVIDIA NIM key for a cloud model. The assistant can add events, tasks and notes for you.",
      },
      {
        title: "Widgets and sync",
        body: "Five home-screen widgets, two-way sync with your phone's calendars, and optional Notion, Todoist and ICS feed connectors.",
      },
    ],
    permissions: [
      { name: "Camera & photos", why: "Scan schedules and attach images to notes. Only used when you start a scan or pick a photo." },
      { name: "Calendar", why: "Optional two-way sync with the calendars already on your phone (Google, Outlook, Samsung)." },
      { name: "Notifications", why: "Show event alarms and task reminders." },
      { name: "Alarms & reminders (exact alarms)", why: "Fire reminders at the exact minute you set, not whenever the system gets around to it." },
      { name: "Run at startup", why: "Re-schedule your reminders after the phone restarts." },
      { name: "Display over other apps", why: "Show the full-screen alarm when an event starts." },
      { name: "Notification access (optional)", why: "If you turn it on, Seishin reads incoming notifications so it can suggest events from them. Off by default." },
      { name: "Internet", why: "Only for features you turn on: cloud AI, connectors, calendar feeds and YouTube summaries." },
    ],
    dataSafety: [
      { label: "Account required", value: "No" },
      { label: "Data collected by the developer", value: "None" },
      { label: "Ads", value: "None" },
      { label: "Analytics or tracking", value: "None" },
      { label: "Where your data lives", value: "On your device" },
      { label: "Sent to third parties", value: "Only services you connect yourself" },
      { label: "Delete everything", value: "Settings → Factory reset, or uninstall" },
    ],
    policyUpdated: "2026-10-22",
    privacy: [
      {
        heading: "The short version",
        paragraphs: [
          "Seishin has no account system and no backend server. I (the developer) do not collect, receive, store, sell or share any of your personal data. Your events, tasks, notes, attachments and settings are stored only on your device.",
          "Some optional features talk to outside services. They only run if you turn them on, and the data goes directly from your phone to that service, never through me. Each one is described below.",
        ],
      },
      {
        heading: "Data stored on your device",
        bullets: [
          "Events, tasks, notes, attachments, assistant chat history and app settings, stored in the app's private storage.",
          "API keys and connector tokens you enter (NVIDIA NIM, Notion, Todoist), stored encrypted in the Android Keystore.",
          "Any local AI model file you load, kept in the app's storage.",
          "This data is removed when you use Factory reset or uninstall the app. Seishin doesn't send it to any cloud backup; a backup only exists if you export one yourself.",
        ],
      },
      {
        heading: "Camera, photos and text recognition",
        paragraphs: [
          "When you scan a schedule or attach a photo, Seishin uses the camera or your photo library only for that action. Text is read on the device using Google ML Kit's on-device text recognition; the image is not uploaded by Seishin. Google may collect limited diagnostic information about ML Kit's performance as described in Google's ML Kit terms.",
        ],
      },
      {
        heading: "Calendar access",
        paragraphs: [
          "If you enable calendar sync, Seishin reads and writes events in the calendars on your phone so the two stay in step. Those calendars may in turn be synced by their own provider (for example Google Calendar) under that provider's policy. Seishin does not send calendar data anywhere else.",
        ],
      },
      {
        heading: "Notification access (optional)",
        paragraphs: [
          "Android lets you grant Seishin access to your notifications. This is off unless you turn it on in system settings. When on, Seishin reads the title, text and app name of incoming notifications to detect dates and suggest events. Those items are kept in Seishin's on-device inbox and are not transmitted. You can revoke access at any time in Android Settings → Notifications → Device & app notifications.",
        ],
      },
      {
        heading: "AI assistant",
        bullets: [
          "Local model: when you use an on-device model, your prompts and the context the assistant reads (such as your events, tasks and notes) are processed entirely on your phone.",
          "Cloud model (optional): if you add your own NVIDIA NIM API key, your prompts and the context needed to answer them are sent to NVIDIA's API (or the custom endpoint you set) to generate a reply. That processing is governed by NVIDIA's privacy policy and your agreement with them. Do not include information in a prompt that you don't want shared with that provider.",
        ],
      },
      {
        heading: "Connectors and feeds (optional)",
        bullets: [
          "Notion and Todoist: using the token you provide, Seishin reads and updates your items directly through their official APIs. Their privacy policies apply to data held on their side.",
          "Calendar feeds (ICS): Seishin downloads the feed URLs you add. The feed host sees a normal web request from your phone.",
          "YouTube summaries: when you paste a link, Seishin fetches that video's details and transcript from YouTube. If you use the cloud model, the transcript is sent to it for summarising.",
        ],
      },
      {
        heading: "Backups",
        paragraphs: [
          "Back up now creates a file containing your Seishin data and hands it to the Android share sheet, so you choose where it goes (your device, Google Drive, an SD card, and so on). The file is not encrypted, so store it somewhere you trust. Restoring reads a backup file you pick.",
        ],
      },
      {
        heading: "What I don't do",
        bullets: [
          "No advertising and no advertising IDs.",
          "No analytics, crash reporting or tracking SDKs.",
          "No selling or sharing of data, because I never receive any.",
        ],
      },
      {
        heading: "Children",
        paragraphs: [
          "Seishin is a general productivity app and is not directed at children under 13. Since no personal data is collected, none is knowingly collected from children.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: [
          "Because your data is only on your device, you already have full control: you can view, edit, export and delete all of it inside the app. If you are in the Philippines, the Data Privacy Act of 2012 (RA 10173) applies; elsewhere, your local data-protection law applies. Either way, you can contact me with any privacy question using the details below.",
        ],
      },
      {
        heading: "Changes to this policy",
        paragraphs: [
          "If Seishin starts handling data differently, this page will be updated before that version is released and the date at the top will change. Significant changes will also be noted in the Play Store release notes.",
        ],
      },
    ],
    extraTerms: [
      {
        heading: "AI output",
        paragraphs: [
          "The assistant can be wrong. It may misread a schedule, pick the wrong date or summarise a video inaccurately. Check anything important before relying on it. When you use a cloud model, you are responsible for complying with that provider's terms and for any costs on your API key.",
        ],
      },
      {
        heading: "Reminders",
        paragraphs: [
          "Seishin does its best to fire reminders on time, but delivery depends on Android, your device's battery optimisation and the permissions you grant. Don't rely on Seishin as the only reminder for anything critical, such as medication or safety-related tasks.",
        ],
      },
    ],
    deletion: {
      intro: "Seishin keeps your data on your device. Here's how to remove all of it.",
      steps: [
        "Open Seishin and go to the Settings tab.",
        "Tap Factory reset.",
        "Confirm. All events, tasks, notes, attachments, chat history, saved keys and tokens, and settings are erased from the device.",
      ],
      notes: [
        "Uninstalling Seishin also deletes all of its data from your device.",
        "Backup files you exported yourself are not touched. Delete them from wherever you saved them.",
        "Data you synced to your phone's calendars, Notion or Todoist stays in those services. Remove it there, and revoke the tokens you created for Seishin in their settings.",
        "There is no Seishin account and no server copy, so there is nothing for me to delete on my side. You can still email me and I'll confirm that.",
      ],
    },
  },
  {
    slug: "yuwi",
    name: "Yuwi",
    tagline: "Turn your notes into quizzes & flashcards.",
    description:
      "Yuwi is a study app that takes the material you already have, like lecture slides, textbook pages, PDFs or your own typed notes, and turns it into quizzes and flashcards. Snap a photo, open a PDF or paste text, pick how many questions you want, and review with spaced repetition. No account required.",
    icon: "/apps/yuwi/icon.png",
    screenshots: [],
    banner: {
      src: "/apps/yuwi/feature-graphic.png",
      alt: "Yuwi: Turn your notes into quizzes & flashcards",
      width: 1024,
      height: 500,
    },
    category: "Education",
    packageName: "com.rylsherdamz.yuwi",
    status: "testing",
    platforms: [
      { name: "Android", status: "Closed testing" },
      { name: "iPhone & iPad", status: "Coming soon" },
    ],
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.rylsherdamz.yuwi",
    sourceUrl: "https://github.com/rylsherdamz-rgb/Yuwi",
    minAndroid: "Android 7.0+",
    supportEmail: YUWI_SUPPORT_EMAIL,
    features: [
      {
        title: "Capture from anywhere",
        body: "Scan a page with the camera, pick photos from your gallery or open a PDF. Text recognition runs on your device, then flows straight into generation. You can also just paste your notes.",
      },
      {
        title: "Quizzes and flashcards",
        body: "Choose the question count and difficulty and generate a quiz, a flashcard deck or both from the same source, in the foreground or in the background.",
      },
      {
        title: "Spaced-repetition review",
        body: "Cards come back on a schedule so you review just before you forget. Study decks, run a flashcard quiz or mix decks together, and see what's sticking.",
      },
      {
        title: "Your choice of AI",
        body: "Yuwi Cloud includes a small free monthly allowance, with more through the optional Yuwi Pro subscription. On Android you can also run a downloaded on-device model, free and unlimited, or bring your own key for Gemini, Groq, OpenRouter, Mistral, NVIDIA NIM or any OpenAI-compatible service.",
      },
      {
        title: "Read aloud",
        body: "Audiobook mode reads text from your PDFs aloud, and review can read questions and answers to you, with play, pause, skip and speed controls.",
      },
      {
        title: "Streaks and XP",
        body: "Earn XP every session and keep a study streak going. Your history, decks and settings stay on your device.",
      },
    ],
    permissions: [
      { name: "Camera", why: "Scan pages for text. Only used when you choose to scan; images are read on the device and never uploaded." },
      { name: "Photos (system photo picker)", why: "Yuwi only sees the specific images you pick. There is no access to your whole library." },
      { name: "Notifications", why: "Tell you when a quiz finishes generating in the background or a model download completes. Created on the device; no push service." },
      { name: "Internet", why: "Cloud AI requests, your own provider key if you add one, the on-device model catalog and downloads, and subscription checks." },
      { name: "Google Play billing", why: "Only for the optional Yuwi Pro subscription. Payment is handled by Google Play." },
    ],
    dataSafety: [
      { label: "Account required", value: "No" },
      { label: "Ads, analytics or tracking", value: "None" },
      { label: "Quizzes, decks and history", value: "Stored on your device" },
      { label: "Photos and PDFs", value: "Read on the device, never uploaded" },
      { label: "On-device AI", value: "Nothing leaves your phone" },
      { label: "Yuwi Cloud", value: "Your text is processed, not stored" },
      { label: "Your own API key", value: "Sent only to the provider you chose" },
      { label: "Payments", value: "Google Play (or the App Store)" },
      { label: "Delete everything", value: "Settings → Privacy & Legal → Delete All Data" },
    ],
    // Effective date of the in-app legal text (LEGAL_EFFECTIVE_DATE).
    policyUpdated: new Date(`${YUWI_LEGAL_EFFECTIVE_DATE} UTC`).toISOString().slice(0, 10),
    legalVersion: `Version ${YUWI_LEGAL_VERSION}`,
    privacyIntro: yuwiPrivacy.summary,
    privacy: yuwiPrivacy.sections,
    terms: { title: "Terms of Service", intro: yuwiTerms.summary, sections: yuwiTerms.sections },
    deletion: {
      intro:
        "Yuwi has no account. Your study material lives on your device, so you can erase it yourself in seconds.",
      steps: [
        "Open Yuwi and go to Settings → Privacy & Legal.",
        "Tap Delete All Data and confirm.",
        "Your quizzes, flashcard decks, review history, XP and streaks, saved API key, downloaded models and settings are erased from the device.",
      ],
      notes: [
        "Uninstalling Yuwi also removes all of its data from the device.",
        "Yuwi never stores your study material on a server. Cloud AI usage counters are deleted automatically after about two months. To have them deleted sooner, email the Support ID shown in Settings → Cloud AI.",
        "Deleting data or uninstalling does not cancel Yuwi Pro. Cancel in Google Play → Payments & subscriptions (or on iPhone and iPad in Settings → your name → Subscriptions).",
        "Subscription records are kept by Google Play or the App Store and by RevenueCat as required for billing, tax and refunds.",
      ],
    },
  },
]

// Next replaces the root openGraph/twitter objects wholesale, so every /apps page
// sets its own, including the image (the generated app/opengraph-image is only
// attached automatically when a page doesn't set openGraph).
const shareImage = { url: "/opengraph-image", width: 1200, height: 630 }

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: developer.name,
      type: "website",
      locale: "en_PH",
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: developer.twitter,
      images: [shareImage.url],
    },
  }
}

export function getApp(slug: string) {
  return apps.find((a) => a.slug === slug)
}

// Bump when the shared terms below change; the terms page shows the later of
// this and the app's own policyUpdated.
export const baseTermsUpdated = "2026-10-22"

export function baseTerms(app: PublishedApp): PolicySection[] {
  return [
    {
      heading: "Agreement",
      paragraphs: [
        `By downloading or using ${app.name}, you agree to these terms. If you don't agree, please don't use the app. ${app.name} is made by ${developer.name}, an independent developer based in ${developer.location}.`,
      ],
    },
    {
      heading: "License",
      paragraphs: [
        `You may install and use ${app.name} on devices you own or control for personal or work use. Don't resell it, misrepresent it as your own, or use it to break the law or harm others.`,
      ],
    },
    {
      heading: "Your content",
      paragraphs: [
        `Everything you create in ${app.name} belongs to you. It's stored on your device, so keeping backups is your responsibility. How data is handled is described in the privacy policy.`,
      ],
    },
    {
      heading: "Third-party services",
      paragraphs: [
        "Optional features may connect to services run by other companies. Your use of those services is governed by their own terms, and I'm not responsible for their availability or behaviour.",
      ],
    },
    {
      heading: "No warranty",
      paragraphs: [
        `${app.name} is provided “as is”, without warranties of any kind. I work to keep it reliable, but I can't promise it will be error-free or always available.`,
      ],
    },
    {
      heading: "Limitation of liability",
      paragraphs: [
        `To the fullest extent allowed by law, I'm not liable for any indirect or consequential loss, including lost data, missed appointments or lost profits, arising from your use of ${app.name}.`,
      ],
    },
    ...(app.extraTerms ?? []),
    {
      heading: "Changes and termination",
      paragraphs: [
        `These terms may be updated as the app changes; the date at the top will reflect the latest version. You can stop using ${app.name} at any time by uninstalling it.`,
      ],
    },
    {
      heading: "Governing law",
      paragraphs: [
        "These terms are governed by the laws of the Republic of the Philippines, without overriding any consumer protections you have where you live.",
      ],
    },
  ]
}
