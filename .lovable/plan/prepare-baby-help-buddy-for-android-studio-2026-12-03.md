# Prepare Baby Help Buddy for Android Studio

## Deliverables
- Add a repeatable static web-asset packaging step that provides Capacitor with the app entry page and built assets.
- Generate the native Android Studio project and use the existing app icon.
- Document import, local build, signing, and Google Play release steps, including the current target-API requirement.
- Verify the app tests and packaging configuration; clearly list any release actions that require the owner.

## Technical details
- Keep the existing TanStack Start app and enable its static SPA shell for Capacitor's `dist` web directory.
- Use Capacitor 9 and its Android API 37 target, which exceeds Google Play's API 36 requirement for new apps and updates in 2026.
- Start with `com.babyhelpbuddy.app` as a replaceable package ID unless the owner supplies their permanent ID.
- Prepare the native project for Android Studio, but do not claim a signed or published release without the owner's Android SDK, signing key, and Play Console access.
