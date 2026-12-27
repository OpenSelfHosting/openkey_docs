---
layout: page
sidebar: false
aside: false
title: সেলফ-হোস্টেড পাসওয়ার্ড ম্যানেজার
description: OpenKey একটি সেলফ-হোস্টেড, এন্ড-টু-এন্ড এনক্রিপ্টেড পাসওয়ার্ড ম্যানেজার। ভল্ট ডেটা আপনার ডিভাইসে এনক্রিপ্ট হয় এবং ঐচ্ছিক সিঙ্ক সার্ভার শুধু সাইফারটেক্সট রাখে।
---

<div class="ok-home">

<HomeHero
  tagline="সেল্ফ-হোস্টেড পাসওয়ার্ড ম্যানেজার। সার্ভারে শুধু সিফারটেক্সট।"
  cta-primary="ডাউনলোড"
  cta-secondary="শুরু করুন"
  download-link="/bn/guide/download"
  quick-start-link="/bn/guide/quick-start"
/>

<HomeSections
  features-title="কেন OpenKey"
  :features="[
    { title: 'শুধু সিফারটেক্সট', body: 'ডিভাইসে Argon2id। সার্ভার আপনার মাস্টার পাসওয়ার্ড বা ভল্ট কী কখনো দেখে না।', href: '/bn/guide/security', linkLabel: 'নিরাপত্তা মডেল' },
    { title: 'সেল্ফ-হোস্ট বা Nearby', body: 'Docker API দিয়ে সিঙ্ক — অথবা QR দিয়ে LAN-এ ডিভাইস পেয়ার, সার্ভার লাগে না।', href: '/bn/guide/nearby', linkLabel: 'Nearby গাইড' },
    { title: 'Autofill ও passkeys', body: 'সিস্টেম Autofill সহ ব্রাউজার এক্সটেনশন, ফিল শর্টকাট ও WebAuthn।', href: '/bn/guide/extension', linkLabel: 'ব্রাউজার এক্সটেনশন' },
    { title: 'টিমও জিরো-নলেজ', body: 'অর্গ ও শেয়ার এমন কী দিয়ে এনক্রিপ্ট যা সার্ভার আনর‍্যাপ করতে পারে না।', href: '/bn/guide/sharing', linkLabel: 'শেয়ারিং ও অর্গ' }
  ]"
  platforms-title="যেখানে আপনি কাজ করেন"
  :platforms="['Android', 'iOS', 'macOS', 'Windows', 'Linux', 'Chrome / Firefox', 'Docker সার্ভার', 'CLI']"
  how-title="সিঙ্ক কীভাবে জিরো-নলেজ থাকে"
  :how-steps="['Argon2id দিয়ে ইমেইল + মাস্টার পাসওয়ার্ড থেকে কী তৈরি', 'লগইনে শুধু auth hash পাঠান', 'আপলোডের আগে নাম, এন্ট্রি ও অ্যাটাচমেন্ট এনক্রিপ্ট', 'সার্ভার অস্বচ্ছ সিফারটেক্সট রাখে — ভল্ট কী কখনো নয়']"
  cta-title="নিজের ইনফ্রায় শুরু করুন"
  cta-body="অ্যাপ ডাউনলোড করুন, সার্ভারে সংযুক্ত করুন, বা LAN-only সিঙ্কের জন্য Nearby পেয়ার করুন।"
  cta-primary="ডাউনলোড"
  cta-secondary="শুরু করুন"
  cta-security="থ্রেট মডেল পড়ুন"
  download-link="/bn/guide/download"
  quick-start-link="/bn/guide/quick-start"
  security-link="/bn/guide/security"
/>

</div>
