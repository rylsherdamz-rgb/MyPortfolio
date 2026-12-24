// Generated from the Yuwi repo's lib/legalContent.ts (LEGAL_VERSION 3).
// That file is the source of truth for the in-app copy; regenerate this one when it changes
// so the hosted policy Google Play links to stays identical to what the app shows.
import type { PolicySection } from "@/constants/apps"

export const YUWI_LEGAL_VERSION = 3
export const YUWI_LEGAL_EFFECTIVE_DATE = "October 8, 2026"
export const YUWI_SUPPORT_EMAIL = "rylsherdamz@gmail.com"

export const yuwiPrivacy: { summary: string; sections: PolicySection[] } = {
  "summary": "Yuwi has no accounts, ads, analytics, or tracking. Your study material stays on your device unless you use Cloud AI, which sends the text you submit either to Yuwi Cloud or, if you add your own key, directly to the provider you chose. Subscriptions are handled by Google Play or the Apple App Store.",
  "sections": [
    {
      "heading": "Who we are",
      "paragraphs": [
        "Yuwi (\"the app\") is developed by Richie Christian De Guzman (\"we\", \"us\"). This policy explains what information the app handles, where it goes, and the choices you have. Contact: rylsherdamz@gmail.com."
      ]
    },
    {
      "heading": "Information stored only on your device",
      "paragraphs": [
        "Quizzes, flashcard decks, review history, spaced-repetition progress, XP and streaks, app settings, and downloaded on-device AI models are stored locally in the app's private storage. We do not receive or have access to this data.",
        "If you add your own API key for an AI provider (Settings → Advanced · Bring Your Own Key), it is stored locally on your device and is only sent to that provider to authenticate your requests."
      ]
    },
    {
      "heading": "Camera, photos, and documents",
      "paragraphs": [
        "The camera is used only when you choose to scan a page. Photos you take or pick, and PDFs you open, are processed on your device to extract text (text recognition runs on-device). Images and files are not uploaded by the app.",
        "Yuwi uses the system photo picker (Android's Photo Picker, Apple's Photos picker on iPhone and iPad), so it only sees the specific images you select and never your whole library."
      ]
    },
    {
      "heading": "Cloud AI (Yuwi Cloud) — optional",
      "paragraphs": [
        "When the Cloud AI engine is selected and you have not added your own key, the text you submit for generation (for example your notes, or text extracted from a photo or PDF) is sent over an encrypted connection to Yuwi's cloud service, hosted on Supabase. The service forwards it to OpenRouter, which routes it to an AI model provider, and returns the generated quiz or flashcards to the app.",
        "Our service does not store your text or the generated content; it only processes it to fulfil your request. We ask OpenRouter to use only model providers that do not store or train on prompts. OpenRouter's privacy policy applies to its processing (https://openrouter.ai/privacy).",
        "To apply your plan's limits, the service keeps a monthly usage count linked to an anonymous app user ID (see \"Subscriptions and usage limits\"), plus a daily counter linked to a one-way, salted hash of your IP address to prevent abuse of the free plan. Raw IP addresses are not stored, and counters are deleted after about two months.",
        "Do not submit sensitive personal information you do not want processed by a third-party AI service. If you prefer that nothing leaves your device, use the On-Device engine instead."
      ]
    },
    {
      "heading": "Using your own API key — optional",
      "paragraphs": [
        "You can connect your own key for Google Gemini, Groq, OpenRouter, Mistral AI, NVIDIA NIM, or another OpenAI-compatible service you specify. When a key is active, Cloud AI requests (the text you generate from, plus the generation instructions) go directly from your device to that provider over HTTPS. They are not sent to us or to Yuwi Cloud.",
        "That provider's own terms and privacy policy then apply, including its age and regional rules. On some free tiers the provider may use your prompts and responses to improve its products, and human reviewers may read them. For example, Google states this for the unpaid Gemini API, and Mistral for its free Experiment plan. The app shows these notes next to each provider. Avoid submitting sensitive personal information when using a free tier.",
        "Privacy policies: Google (Gemini API terms) https://ai.google.dev/gemini-api/terms, Groq https://groq.com/privacy-policy/, OpenRouter https://openrouter.ai/privacy, Mistral AI https://mistral.ai/terms#privacy-policy, NVIDIA https://www.nvidia.com/en-us/about-nvidia/privacy-policy/."
      ]
    },
    {
      "heading": "Subscriptions and usage limits",
      "paragraphs": [
        "Yuwi Pro is sold through Google Play on Android and the Apple App Store on iPhone and iPad. Google or Apple processes your payment; we never receive your card details. Their privacy policies apply (Google: https://policies.google.com/privacy; Apple: https://www.apple.com/legal/privacy/).",
        "We use RevenueCat to manage subscriptions. The app creates an anonymous app user ID (not linked to your name or email) and RevenueCat receives that ID together with your store purchase records (product, purchase token or transaction ID, purchase and expiry dates, country/currency) so it can confirm whether Pro is active. RevenueCat's privacy policy applies (https://www.revenuecat.com/privacy).",
        "Our cloud service uses the same anonymous ID to check your plan with RevenueCat and to count how many cloud generations you used this month."
      ]
    },
    {
      "heading": "On-device AI and Hugging Face",
      "paragraphs": [
        "On-device generation runs entirely on your phone; your material is not sent anywhere.",
        "Browsing the model catalog or downloading a model contacts Hugging Face (huggingface.co), which receives standard request information such as your IP address. Hugging Face's privacy policy applies (https://huggingface.co/privacy). Custom model URLs you enter are downloaded directly from the server you specify."
      ]
    },
    {
      "heading": "Notifications",
      "paragraphs": [
        "Yuwi shows local notifications (for example when a quiz finishes generating in the background or a model download completes). These are created on your device; no push-notification service or device identifier is used."
      ]
    },
    {
      "heading": "What we do not do",
      "paragraphs": [
        "We do not require an account, collect your name, email, contacts, or location, show ads, use analytics or advertising SDKs, track you across apps or websites, or sell your personal information. Data is shared only with the service providers named in this policy, to provide the features you use."
      ]
    },
    {
      "heading": "Reports you send us",
      "paragraphs": [
        "If you use \"Report content\" or \"Contact support\", your email app opens with a pre-filled message that may include the reported AI-generated text. Nothing is sent unless you choose to send that email. We use reports only to investigate and improve the app, and delete them when no longer needed."
      ]
    },
    {
      "heading": "Retention and deletion",
      "paragraphs": [
        "Local data stays on your device until you delete it. You can remove your API key, clear quiz history, or erase everything at once in Settings → Privacy & Legal → Delete All Data. Uninstalling the app also removes all of its data from the device.",
        "We never store your study material on a server. Usage counters are deleted automatically after about two months; to have them deleted sooner, email us the Support ID shown in Settings → Cloud AI. Subscription records are kept by Google Play or the App Store and by RevenueCat as required for billing, tax, and refunds; requests about data held by Google, Apple, RevenueCat, OpenRouter, NVIDIA, or Hugging Face can also be made to them directly."
      ]
    },
    {
      "heading": "Security",
      "paragraphs": [
        "All network requests made by the app use HTTPS. Local data is kept in the app's private, sandboxed storage. No method of storage or transmission is completely secure, so please protect your device with a screen lock."
      ]
    },
    {
      "heading": "Children",
      "paragraphs": [
        "Yuwi is not directed to children under 13, and we do not knowingly collect personal information from them. If you believe a child has provided us information, contact us and we will delete it."
      ]
    },
    {
      "heading": "Changes to this policy",
      "paragraphs": [
        "We may update this policy. The effective date above will change, and for material changes the app will ask you to review and accept the new version."
      ]
    },
    {
      "heading": "Contact",
      "paragraphs": [
        "Questions or requests: rylsherdamz@gmail.com."
      ]
    }
  ]
}

export const yuwiTerms: { summary: string; sections: PolicySection[] } = {
  "summary": "Use Yuwi to study lawfully, check AI-generated answers before relying on them, and follow the terms of any AI service or model you connect. Yuwi Pro is an optional auto-renewing subscription billed by Google Play or the App Store that you can cancel anytime.",
  "sections": [
    {
      "heading": "Agreement",
      "paragraphs": [
        "These Terms govern your use of Yuwi, provided by Richie Christian De Guzman. By using the app you agree to these Terms and to the Privacy Policy. If you do not agree, do not use the app."
      ]
    },
    {
      "heading": "Eligibility",
      "paragraphs": [
        "You must be at least 13 years old, or the minimum age required in your country, to use Yuwi. If you are under the age of majority, you confirm a parent or guardian has agreed to these Terms."
      ]
    },
    {
      "heading": "AI-generated content",
      "paragraphs": [
        "Quizzes, answers, flashcards, and other output are generated automatically by AI models and may be inaccurate, incomplete, or outdated. They are study aids only, not professional, medical, legal, or financial advice. Verify important information against trusted sources.",
        "If you see output that is offensive, harmful, or wrong, use \"Report content\" in the app so we can review it."
      ]
    },
    {
      "heading": "Your content",
      "paragraphs": [
        "You keep all rights to the notes, photos, and documents you use with Yuwi. You are responsible for having the right to use that material, and for not submitting content that is illegal or infringes others' rights."
      ]
    },
    {
      "heading": "Acceptable use",
      "paragraphs": [
        "Do not use Yuwi to create or distribute content that is illegal, sexually explicit involving minors, hateful, harassing, violent extremist, or that promotes self-harm; to infringe intellectual property; to cheat on assessments where that is prohibited; or to interfere with or reverse-engineer the app or the services it connects to."
      ]
    },
    {
      "heading": "Plans and subscriptions",
      "paragraphs": [
        "On-Device AI (where available; currently Android) is free and unlimited. Cloud AI includes a small free monthly allowance, and Yuwi Pro is an optional paid subscription for higher monthly Cloud AI usage. Current prices, billing periods, and any free trial are shown in the app and in the store before you buy, in your local currency.",
        "Subscriptions are purchased, billed, and renewed through your Google Play account (Android) or your Apple ID (iPhone and iPad). They renew automatically at the end of each billing period at the then-current price unless you cancel at least 24 hours before the period ends. You can cancel anytime in Google Play → Payments & subscriptions, or on iPhone and iPad in Settings → your name → Subscriptions; access continues until the end of the paid period. Deleting or uninstalling the app does not cancel a subscription.",
        "If a free trial is offered, you will be charged when it ends unless you cancel before then. Each Google account or Apple ID can use a trial once.",
        "Refunds are handled by Google Play or Apple under their refund policies, except where applicable law gives you additional rights. If we change the price of a subscription, the store will notify you in advance as required, and you can cancel before the new price applies.",
        "On iPhone and iPad, your use of the app is also governed by Apple's Licensed Application End User License Agreement (https://www.apple.com/legal/internet-services/itunes/dev/stdeula/); where these Terms and Apple's EULA conflict on your use of the app, Apple's EULA applies.",
        "Yuwi Pro includes a fair-use limit on Cloud AI generations each month, shown in the app. When you reach it, Cloud AI pauses until the next month while On-Device AI remains available. We may adjust limits or the AI models used to keep the service reliable, without materially reducing what you paid for during a paid period."
      ]
    },
    {
      "heading": "Third-party services and models",
      "paragraphs": [
        "Yuwi Cloud uses third-party AI providers (via OpenRouter) to generate content. If you instead add your own API key (for example Google Gemini, Groq, OpenRouter, Mistral AI, or NVIDIA NIM), your use of that provider is a separate agreement between you and the provider. You must meet its eligibility rules and follow its terms, and any usage limits or charges on your account are your responsibility. Don't use multiple accounts or keys to get around a provider's limits.",
        "On-device models are published by third parties on Hugging Face or other sites. Each model has its own license, and you are responsible for complying with it. We do not control and are not responsible for third-party services, models, or their output."
      ]
    },
    {
      "heading": "The app",
      "paragraphs": [
        "We may change, suspend, or discontinue features at any time; if we discontinue Yuwi Cloud, we will stop renewals and handle any unused paid period as required by Google Play, Apple and applicable law. Yuwi's name, logo, and code remain our property except where open-source licenses apply."
      ]
    },
    {
      "heading": "Disclaimer of warranties",
      "paragraphs": [
        "To the maximum extent permitted by law, Yuwi is provided \"as is\" and \"as available\", without warranties of any kind, including fitness for a particular purpose, accuracy, or uninterrupted availability."
      ]
    },
    {
      "heading": "Limitation of liability",
      "paragraphs": [
        "To the maximum extent permitted by law, we are not liable for any indirect, incidental, or consequential damages, loss of data, or results (including grades or exam outcomes) arising from your use of the app or of AI-generated content. Nothing in these Terms limits liability that cannot be limited under applicable law, or your statutory consumer rights."
      ]
    },
    {
      "heading": "Termination",
      "paragraphs": [
        "You can stop using Yuwi at any time by uninstalling it. We may stop providing the app or restrict use that violates these Terms."
      ]
    },
    {
      "heading": "Changes",
      "paragraphs": [
        "We may update these Terms. For material changes the app will ask you to accept the new version; continuing to use the app afterwards means you accept them."
      ]
    },
    {
      "heading": "Contact",
      "paragraphs": [
        "Questions about these Terms: rylsherdamz@gmail.com."
      ]
    }
  ]
}
