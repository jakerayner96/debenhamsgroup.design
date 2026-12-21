# PLT OTP login (app, mobile web, desktop)

**Live:** jakerayner96.github.io/debenhamsgroup.design/projects/plt-app-otp/ (built 18 Dec 2026)

## Brief
Dan Gwynne, Slack 18 Dec: OTP login on the native app, build tomorrow. A screen that shows once the customer enters their email and password.
Jake: base it on the Checkout 2026 OTP designs (WChEtDPH0LcErdYFS9SESn 1970:51862 to 1970:51894, "Confirm It's You"), restyled for PLT, app only.

## Flow
1. Sign in: email + password, Sign in (spinner in the button while the password is checked).
2. The Confirm It's You sheet comes up over the sign in screen with the iOS number pad. The From Messages suggestion fills the code in one tap.
3. Six digits in: "Signing in..." with the spinner.
4. Right code (123456 in the prototype): the sheet closes, the customer is back in the app, toast "You're signed in".
5. Wrong code: red boxes and "The code you entered is not valid. Check it and try again." in the sheet. Typing again starts a fresh code.
6. Resend wait: a code can't be resent for 60 seconds after it's generated, so the sheet opens on "Resend code in 0:59", counting down, then Resend code becomes a link. Resending starts the wait again.
7. Resend code: "Sending a new code...", then fresh boxes and "We've sent a new code. It will expire in 15 minutes".
8. Expired code: the red banner on top, the code entry stays, Resend code.
9. Email or text (21 Dec, Best App Ever 2806:1083): the code goes to the email first. The link row is Resend code | Send code to +44******1372. Send code to the phone is there straight away (no wait). On text the copy reads "We've sent a 6-digit code to +44******1372", the keyboard suggests From Messages (From Mail for email) and there are no links: no route to resend. An expired text code says close this and sign in again.
10. Web + app (21 Dec): App = glass chrome + number pad. Mobile web = the DS PLT header and footer, the same slide up modal + number pad. Desktop = header, the sign in card on the sunken page, the centred 512 modal (fade).
Close (16px X) or tapping the dimmed screen drops the sheet and leaves the form filled.

## DS
- 21 Dec: .otp link row (Resend code | Send code to phone), .otp-to--inline, DG_appKeyboard({from}), catalogue variants.
- New: One-time code `.otp` (C-19 Sign in, catalogue `otp-code`), iOS number pad `DG_appKeyboard` / `.app-kbd`, `.sheet--kbd`.
- Changed: toast.js lifts above the app tab bar. Fixed: `.auth-x` is the DS 16px close.
- Reused: app-chrome.js (title nav bar, home header, PLT tab bar), `.auth`, `.fld`, `.fld--pw`, `.lnk-row`, `.lnk-pair`, `.bd`, `.spin`, `.msg--error`, `.sheet--auto` + `.mdl` + `.modal-hd` / `.modal-x`, DG_toast.

## Figma
Best App Ever HoBuVNEhf1qpL61XFipy0f, page "OTP Login - 18 Dec" (2762:1509).
