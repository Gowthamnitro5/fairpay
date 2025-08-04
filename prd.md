# **📅 FairPay User Journey (Web/App \& Kiosk) - MVP Clickable Flow Document**



🔎 Idea Pitch: FairPay - Bharat's Inclusive Labor Trust Stack



🔄 Problem



Over 500 million Indian informal workers face a triple crisis:



Fragmented Job Access – Jobs are scattered across informal brokers, WhatsApp, posters, and city contractors.



Digital Exclusion – Majority are not smartphone-savvy, lack digital identity or access to job platforms.



Labor Exploitation – No contracts, no grievance support, no payment protection, no work history.



🛍️ Opportunity



Despite India being the fastest-growing gig economy, current platforms (Apna, Urban Company, etc.) fail to include:



Rural workers



Women seeking local/safe work



Migrants without smartphones



Elderly or illiterate jobseekers



A voice-first, trust-verified, hyperlocal labor platform can bridge this digital labor divide and enable safe, scalable, and dignified employment across Bharat.



🌟 Solution: FairPay



FairPay is a multilingual, voice-first job platform that allows Bharat's underserved workforce to:



Onboard using voice/text in local language



Discover verified, nearby jobs



Sign contracts via voice consent



Verify identity via DigiLocker



Raise complaints via mic or kiosk



Track job history and build trust score



🤝 Key Integrations:



DigiLocker for KYC



ElevenLabs for multilingual contract narration



Deepvue.tech for rapid app building



SAP Analytics Cloud for impact visualization



📅 Product Requirements Document (PRD) – MVP Scope



👤 Target User:



Blue/grey collar informal workers (18–55)



Women in Tier 2/3 towns



Migrants from rural districts



Panchayat officers \& kiosk operators (secondary users)



🔹 Goals \& Success Metrics



Goal



Metric



Enable voice-based onboarding



>80% complete onboarding using voice



Connect to verified jobs



Min 2 job matches per user



Ensure legal-lite contracts



70% jobs use audio contract



Record grievances efficiently



Avg complaint resolution < 72 hrs



Build scalable worker profile



60% users with 2+ jobs done on platform



🔗 Core Features



1\. 🛋 Welcome \& Language Selector



Language dropdown (Hindi, Kannada, Tamil, English)



Store preference in localStorage



2\. 🔐 OTP Login



Firebase OTP Auth



3\. 📅 Profile Creation (Voice/Text)



Name, Age, Gender, District, Skills



Optional: Speak skills to convert to text (Whisper STT)



4\. 💼 KYC Verification



Use DigiLocker API (sandbox first)



Fetch Aadhaar details



5\. 🌐 Job Discovery



Search/filter based on job category, pay, location



"Listen to job summary" via ElevenLabs TTS



6\. 📍 Voice-Based Contracting



ElevenLabs reads out job terms



User records "yes I accept" voice



Store as signed agreement



7\. 💪 Grievance Redressal



Dropdown categories (payment, harassment)



Option to record voice complaint



Tag to worker ID + job ID



8\. 📈 Worker Wallet (Static v1)



Total earnings, referrals, trust badge



🚀 Tech Stack



Layer



Tools



Frontend



reactnative / react using next js



Voice Input



Whisper STT (or Google)



Voice Output



ElevenLabs API



Backend



Firebase Auth + Firestore



KYC



DigiLocker API



Analytics



SAP Analytics Cloud



Storage



Cloudinary or Firebase Storage



Hosting



Firebase Hosting





