package com.edunilia.infocenter;

import android.Manifest;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
import android.util.Base64;
import android.webkit.CookieManager;

import androidx.annotation.NonNull;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import androidx.work.Constraints;
import androidx.work.ExistingPeriodicWorkPolicy;
import androidx.work.ExistingWorkPolicy;
import androidx.work.NetworkType;
import androidx.work.OneTimeWorkRequest;
import androidx.work.PeriodicWorkRequest;
import androidx.work.WorkManager;
import androidx.work.Worker;
import androidx.work.WorkerParameters;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;

/**
 * Phase 2 notifications (no server change, no Firebase): about every 15 minutes the app asks the Information
 * Center's existing mobile route (/api/mobile/v1/inbox) what is new for the signed-in account, and shows a phone
 * notification for new announcements, new incoming mail (الوارد الإلكتروني) and new messages.
 *
 * It uses the same sign-in the user already made inside the app (the web session the server gave the app), so the
 * app holds no password, server key or secret of its own. When that sign-in ends (12 hours after the app was last
 * opened, as on the website), checks stop quietly until the user opens the app again.
 */
public class InboxNotifier extends Worker {

    static final String EXTRA_OPEN = "infocenter.open";
    static final String OPEN_ANNOUNCEMENTS = "announcements";
    static final String OPEN_INCOMING = "incoming";
    static final String OPEN_MESSAGES = "messages";

    private static final String PERIODIC = "infocenter-inbox-check";
    private static final String NOW = "infocenter-inbox-check-now";
    private static final String CH_ANNOUNCE = "announcements";
    private static final String CH_INCOMING = "incoming";
    private static final String CH_MESSAGES = "messages";
    private static final String PREFS = "infocenter-notify";
    private static final int MAX_SEEN = 400;
    private static final Set<String> HIDDEN_STATUS = new LinkedHashSet<>(Arrays.asList("مرفوض", "محذوف"));

    public InboxNotifier(@NonNull Context context, @NonNull WorkerParameters params) { super(context, params); }

    /** Called when the app opens: keeps one 15-minute check running (Android's shortest), and runs one check now. */
    static void schedule(Context ctx) {
        createChannels(ctx);
        Constraints net = new Constraints.Builder().setRequiredNetworkType(NetworkType.CONNECTED).build();
        WorkManager wm = WorkManager.getInstance(ctx);
        wm.enqueueUniquePeriodicWork(PERIODIC, ExistingPeriodicWorkPolicy.KEEP,
                new PeriodicWorkRequest.Builder(InboxNotifier.class, 15, TimeUnit.MINUTES).setConstraints(net).build());
        wm.enqueueUniqueWork(NOW, ExistingWorkPolicy.REPLACE,
                new OneTimeWorkRequest.Builder(InboxNotifier.class).setConstraints(net)
                        .setInitialDelay(20, TimeUnit.SECONDS).build());
    }

    static void createChannels(Context ctx) {
        if (Build.VERSION.SDK_INT < 26) return;
        NotificationManager nm = ctx.getSystemService(NotificationManager.class);
        if (nm == null) return;
        nm.createNotificationChannel(new NotificationChannel(CH_ANNOUNCE, ctx.getString(R.string.ch_announcements), NotificationManager.IMPORTANCE_HIGH));
        nm.createNotificationChannel(new NotificationChannel(CH_INCOMING, ctx.getString(R.string.ch_incoming), NotificationManager.IMPORTANCE_HIGH));
        nm.createNotificationChannel(new NotificationChannel(CH_MESSAGES, ctx.getString(R.string.ch_messages), NotificationManager.IMPORTANCE_DEFAULT));
    }

    @NonNull @Override public Result doWork() {
        Context ctx = getApplicationContext();
        SharedPreferences p = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        String token = sessionToken();
        if (token == null) { p.edit().putString("last", "no-session " + System.currentTimeMillis()).apply(); return Result.success(); }
        String account = accountOf(token);
        try {
            HttpURLConnection c = (HttpURLConnection) new URL("https://" + BuildConfig.APP_HOST + "/api/mobile/v1/inbox").openConnection();
            c.setConnectTimeout(20000);
            c.setReadTimeout(30000);
            c.setRequestProperty("Authorization", "Bearer " + token);
            c.setRequestProperty("Accept", "application/json");
            c.setRequestProperty("User-Agent", "EduniliaInfoCenterAndroid/" + BuildConfig.VERSION_NAME + " (notifications)");
            int code = c.getResponseCode();
            if (code == 401) { c.disconnect(); p.edit().putString("last", "signed-out " + System.currentTimeMillis()).apply(); return Result.success(); }
            if (code != 200) { c.disconnect(); p.edit().putString("last", "http-" + code + " " + System.currentTimeMillis()).apply(); return Result.retry(); }
            JSONObject body;
            try (InputStream in = c.getInputStream()) { body = new JSONObject(readAll(in)); }
            c.disconnect();
            handle(ctx, p, account, body.optJSONArray("items"));
            p.edit().putString("last", "ok " + System.currentTimeMillis()).apply();
            return Result.success();
        } catch (Exception e) {
            p.edit().putString("last", "error " + System.currentTimeMillis()).apply();
            return Result.retry();
        }
    }

    private void handle(Context ctx, SharedPreferences p, String account, JSONArray items) {
        if (items == null) return;
        String seenKey = "seen:" + account;
        boolean firstTime = !p.contains(seenKey);
        Set<String> seen = new LinkedHashSet<>(Arrays.asList(p.getString(seenKey, "").split("\n")));
        seen.remove("");
        List<JSONObject> announce = new ArrayList<>(), incoming = new ArrayList<>(), messages = new ArrayList<>();
        for (int i = 0; i < items.length(); i++) {
            JSONObject it = items.optJSONObject(i);
            if (it == null) continue;
            String id = it.optString("id");
            if (id.isEmpty() || seen.contains(id)) continue;
            seen.add(id);
            if (firstTime) continue; // first check for this account only remembers what is already there, so no flood
            String kind = it.optString("kind");
            if (HIDDEN_STATUS.contains(it.optString("status"))) continue;
            if ("announcement".equals(kind)) announce.add(it);
            else if (!it.optBoolean("unread", true)) continue;
            else if ("incomingCircular".equals(kind)) incoming.add(it);
            else messages.add(it);
        }
        // keep only the newest ids so the list stays small
        List<String> keep = new ArrayList<>(seen);
        if (keep.size() > MAX_SEEN) keep = keep.subList(keep.size() - MAX_SEEN, keep.size());
        p.edit().putString(seenKey, String.join("\n", keep)).apply();

        if (Build.VERSION.SDK_INT >= 33 && ctx.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) return;
        notifyGroup(ctx, CH_ANNOUNCE, 101, announce, R.string.n_announce_one, R.string.n_announce_many, OPEN_ANNOUNCEMENTS);
        notifyGroup(ctx, CH_INCOMING, 102, incoming, R.string.n_incoming_one, R.string.n_incoming_many, OPEN_INCOMING);
        notifyGroup(ctx, CH_MESSAGES, 103, messages, R.string.n_message_one, R.string.n_message_many, OPEN_MESSAGES);
    }

    private void notifyGroup(Context ctx, String channel, int id, List<JSONObject> list, int oneTitle, int manyTitle, String open) {
        if (list.isEmpty()) return;
        Intent i = new Intent(ctx, MainActivity.class).putExtra(EXTRA_OPEN, open)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        PendingIntent pi = PendingIntent.getActivity(ctx, id, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        String title, text;
        if (list.size() == 1) {
            JSONObject it = list.get(0);
            title = ctx.getString(oneTitle);
            boolean confidential = !"عادي".equals(it.optString("confidentiality", "عادي")) && !it.optString("confidentiality").isEmpty();
            text = confidential ? ctx.getString(R.string.n_confidential) : it.optString("subject", "");
            String from = it.optString("from");
            if (!confidential && !from.isEmpty()) text = text + " — " + from;
        } else {
            title = ctx.getString(manyTitle, list.size());
            text = ctx.getString(R.string.n_open_app);
        }
        // On a locked screen only the generic line shows, never the subject.
        NotificationCompat.Builder pub = new NotificationCompat.Builder(ctx, channel)
                .setSmallIcon(R.drawable.ic_stat_notify).setContentTitle(ctx.getString(R.string.app_name))
                .setContentText(ctx.getString(R.string.n_locked));
        NotificationCompat.Builder b = new NotificationCompat.Builder(ctx, channel)
                .setSmallIcon(R.drawable.ic_stat_notify)
                .setColor(ctx.getColor(R.color.ic_blue))
                .setContentTitle(title)
                .setContentText(text)
                .setStyle(new NotificationCompat.BigTextStyle().bigText(text))
                .setVisibility(NotificationCompat.VISIBILITY_PRIVATE)
                .setPublicVersion(pub.build())
                .setNumber(list.size())
                .setAutoCancel(true)
                .setContentIntent(pi);
        try { NotificationManagerCompat.from(ctx).notify(id, b.build()); } catch (SecurityException ignored) { }
    }

    /** The app's own sign-in: the khosous_session cookie the server set inside the app. Read on the main thread. */
    private static String sessionToken() {
        final String[] out = new String[1];
        CountDownLatch done = new CountDownLatch(1);
        new Handler(Looper.getMainLooper()).post(() -> {
            try { out[0] = CookieManager.getInstance().getCookie("https://" + BuildConfig.APP_HOST + "/"); } catch (Exception ignored) { }
            done.countDown();
        });
        try { if (!done.await(15, TimeUnit.SECONDS)) return null; } catch (InterruptedException e) { return null; }
        if (out[0] == null) return null;
        for (String part : out[0].split(";")) {
            String s = part.trim();
            if (s.startsWith("khosous_session=")) {
                String v = s.substring("khosous_session=".length()).trim();
                return v.isEmpty() ? null : v;
            }
        }
        return null;
    }

    /** Which account the session belongs to (from the token's public part), so each account keeps its own list. */
    private static String accountOf(String token) {
        try {
            String payload = token.split("\\.")[0];
            JSONObject o = new JSONObject(new String(Base64.decode(payload, Base64.URL_SAFE | Base64.NO_WRAP | Base64.NO_PADDING), StandardCharsets.UTF_8));
            String u = o.optString("username", "");
            return u.isEmpty() ? "unknown" : u;
        } catch (Exception e) { return "unknown"; }
    }

    private static String readAll(InputStream in) throws java.io.IOException {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        byte[] buf = new byte[8192];
        int n;
        while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
        return out.toString(StandardCharsets.UTF_8.name());
    }
}
