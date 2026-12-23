# Android builds

The Capacitor 9 shell bundles the report locally. Use Node 24, JDK 21, Android SDK Platform 37.0, Build Tools 36.0.0 and 37.0.0, and Platform Tools. Install them with Android Studio and point ANDROID_HOME to your SDK. Review the [Capacitor setup guide](https://capacitorjs.com/docs/getting-started/environment-setup).

## Test on a device

```sh
npm ci
npm run android
cd android
chmod +x gradlew
./gradlew assembleDebug
adb install -r app/build/outputs/apk/debug/app-debug.apk
```

On Windows use gradlew.bat. Alternatively run `npx cap open android` at the project root after sync. Run sync again after web edits.

The Android Gradle plugin generates the standard debug keystore in your Android user directory on first use. Debug builds use `io.raeark.faultline.debug`. Release builds use `io.raeark.faultline`. Fresh CI runners may use different debug certificates. If an update fails with a signature mismatch, uninstall the previous test copy first. This removes its local data.

To update test installs across trusted main builds, optionally set the repository secret `DEBUG_KEYSTORE_BASE64` to a Base64 copy of a standard Android debug keystore. Use a development identity exclusively for testing. Pull requests use a fresh runner key. Never reuse the upload or release key for debug builds.

## Set up a signed release

Choose a permanent application ID before your first distribution. Protect release tags and configure required reviewers for the **android-release** GitHub environment. Only approve trusted commits. Keep an encrypted backup of the upload key and credentials outside Git.

For a new app, generate a dedicated key outside the checkout. For an existing app use its registered signing credentials.

```sh
keytool -genkeypair -keystore "$HOME/faultline-upload.jks" -storetype JKS \
  -alias faultline -keyalg RSA -keysize 3072 -validity 10000
```

Create these environment secrets in **Settings → Environments → android-release**.

| Secret | Value |
| --- | --- |
| `RELEASE_STORE_BASE64` | Entire keystore encoded as one Base64 line |
| `RELEASE_STORE_PASSWORD` | Keystore password |
| `RELEASE_KEY_ALIAS` | Key alias, e.g. faultline |
| `RELEASE_KEY_PASSWORD` | Private key password |

With GitHub CLI authenticated, run from the checkout to upload the keystore directly. Base64 is reversible. Never commit the encoded value.

```sh
openssl base64 -A -in "$HOME/faultline-upload.jks" | gh secret set RELEASE_STORE_BASE64 --env android-release
```

Push a reviewed version tag to publish a GitHub Release.

```sh
git tag v1.0.0
git push origin v1.0.0
```

The workflow removes the leading v and derives versionCode from major × 1,000,000 + minor × 1,000 + patch. Minor and patch must each be below 1,000. Verify the new code exceeds the highest code already published. Preserve monotonically increasing codes when migrating workflows. It verifies signatures and publishes an APK, AAB, an npm CycloneDX inventory and SHA256SUMS. Store submission remains separate. If Play App Signing uses a different distribution key, a sideloaded APK cannot update a Play installation signed by that key.

See [Android signing](https://developer.android.com/studio/publish/app-signing).
