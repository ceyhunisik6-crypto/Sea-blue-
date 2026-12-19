# CepSohbet Android

Turkish Android chat app using a WebView shell and Supabase Auth, Postgres and Realtime.

## Build
GitHub Actions workflow `.github/workflows/ceps-sohbet-apk.yml` builds a debug APK from this directory. Download the `CepSohbet-debug-apk` artifact from the completed workflow run.

## Current scope
Email/password accounts, username profiles, direct chats, group chats and live message updates. Messages are stored on Supabase. This first release does not implement end-to-end encryption, voice/video calls, push notifications, message read receipts or media uploads. Do not treat it as equivalent to WhatsApp security.

Supabase project is in the user's account, region eu-central-1. Only the publishable client key is embedded in the app; never embed service-role keys.
