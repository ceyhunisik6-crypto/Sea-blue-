# CepSohbet Android

Turkish Android chat app using a WebView shell and Supabase Phone OTP, Postgres and Realtime.

## Build
GitHub Actions workflow `.github/workflows/ceps-sohbet-apk.yml` builds a debug APK from this directory. Download the `CepSohbet-debug-apk` artifact from the completed workflow run.

## Authentication setup required
The client uses Supabase phone OTP with SMS:
- Enable Phone sign-in in Supabase Dashboard → Authentication → Providers.
- Configure an SMS provider such as Twilio, MessageBird or Vonage in the same Phone provider settings.
- Provider credentials must be added in Supabase Dashboard, not embedded in the Android application.
- SMS provider usage may incur charges.
- WhatsApp-delivered OTP is supported only with Twilio or Twilio Verify; the current app sends SMS OTP.

## Current scope
Phone-number sign in with a six-digit SMS code, username profiles, direct chats, group chats and live message updates. Messages are stored on Supabase. This first release does not implement end-to-end encryption, voice/video calls, push notifications, message read receipts or media uploads. Do not treat it as equivalent to WhatsApp security.

Supabase project is in the user's account, region eu-central-1. Only the publishable client key is embedded in the app; never embed service-role keys.
