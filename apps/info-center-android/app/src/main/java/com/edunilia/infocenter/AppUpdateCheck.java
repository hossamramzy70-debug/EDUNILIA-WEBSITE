package com.edunilia.infocenter;

import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.pm.Signature;
import android.net.Uri;
import android.os.Build;
import android.os.SystemClock;
import android.view.View;

import androidx.appcompat.app.AppCompatActivity;
import androidx.lifecycle.Lifecycle;

import com.google.android.material.snackbar.Snackbar;

import org.json.JSONException;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.Locale;
import java.util.function.Consumer;

import javax.net.ssl.HttpsURLConnection;

/** Offers optional updates for this APK from the Information Center's existing HTTPS host. */
final class AppUpdateCheck {
    private static final String RELEASE_DIRECTORY = "https://" + BuildConfig.APP_HOST + "/app/android-updates/";
    private static final int MAX_METADATA_BYTES = 4096;
    private static final long CHECK_INTERVAL_MS = 10 * 60 * 1000L;

    private long lastCheckAt = -CHECK_INTERVAL_MS;
    private int offeredVersion;

    void check(AppCompatActivity activity, View anchor, Consumer<Uri> openDownload) {
        long now = SystemClock.elapsedRealtime();
        if (now - lastCheckAt < CHECK_INTERVAL_MS) return;
        lastCheckAt = now;
        new Thread(() -> {
            int version = findCompatibleVersion(activity.getPackageManager());
            activity.runOnUiThread(() -> {
                if (version <= offeredVersion || !anchor.isShown()
                        || !activity.getLifecycle().getCurrentState().isAtLeast(Lifecycle.State.RESUMED)
                        || activity.isFinishing() || activity.isDestroyed()) return;
                offeredVersion = version;
                Uri apk = Uri.parse(RELEASE_DIRECTORY + "InfoCenter-Khosous-" + version + ".apk");
                Snackbar.make(anchor, "تحديث متاح لتطبيق مركز المعلومات", 12000)
                        .setAction("تحديث التطبيق", view -> openDownload.accept(apk))
                        .show();
            });
        }, "infocenter-apk-update").start();
    }

    private static int findCompatibleVersion(PackageManager packages) {
        try {
            JSONObject release = readRelease();
            if (release == null || !BuildConfig.APPLICATION_ID.equals(release.getString("applicationId"))) return 0;
            int version = release.getInt("versionCode");
            int minSdk = release.getInt("minSdk");
            if (version <= BuildConfig.VERSION_CODE || minSdk < 1 || minSdk > Build.VERSION.SDK_INT) return 0;
            return installedSignerMatches(packages, release.getString("signerSha256")) ? version : 0;
        } catch (IOException | JSONException | PackageManager.NameNotFoundException | NoSuchAlgorithmException e) {
            // The release feed is optional. A missing or invalid feed must never block the app.
            return 0;
        }
    }

    private static JSONObject readRelease() throws IOException, JSONException {
        HttpsURLConnection connection = (HttpsURLConnection) new URL(RELEASE_DIRECTORY + "latest.json").openConnection();
        try {
            connection.setInstanceFollowRedirects(false);
            connection.setConnectTimeout(4000);
            connection.setReadTimeout(4000);
            connection.setUseCaches(false);
            connection.setRequestProperty("Accept", "application/json");
            if (connection.getResponseCode() != HttpsURLConnection.HTTP_OK) return null;
            try (InputStream in = connection.getInputStream();
                 ByteArrayOutputStream body = new ByteArrayOutputStream()) {
                byte[] buffer = new byte[1024];
                int count;
                while ((count = in.read(buffer)) != -1) {
                    if (body.size() + count > MAX_METADATA_BYTES) return null;
                    body.write(buffer, 0, count);
                }
                return new JSONObject(new String(body.toByteArray(), StandardCharsets.UTF_8));
            }
        } finally {
            connection.disconnect();
        }
    }

    @SuppressWarnings("deprecation")
    private static boolean installedSignerMatches(PackageManager packages, String expected)
            throws PackageManager.NameNotFoundException, NoSuchAlgorithmException {
        if (!expected.matches("[a-fA-F0-9]{64}")) return false;
        Signature[] signers;
        if (Build.VERSION.SDK_INT >= 28) {
            PackageInfo info = packages.getPackageInfo(BuildConfig.APPLICATION_ID, PackageManager.GET_SIGNING_CERTIFICATES);
            signers = info.signingInfo == null ? null : info.signingInfo.getApkContentsSigners();
        } else {
            signers = packages.getPackageInfo(BuildConfig.APPLICATION_ID, PackageManager.GET_SIGNATURES).signatures;
        }
        if (signers == null || signers.length != 1) return false;
        byte[] fingerprint = MessageDigest.getInstance("SHA-256").digest(signers[0].toByteArray());
        StringBuilder hex = new StringBuilder(64);
        for (byte value : fingerprint) hex.append(String.format(Locale.ROOT, "%02x", value & 0xff));
        return expected.equalsIgnoreCase(hex.toString());
    }
}
