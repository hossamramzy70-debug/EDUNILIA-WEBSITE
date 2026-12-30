package com.edunilia.infocenter;

import android.annotation.SuppressLint;
import android.app.Dialog;
import android.app.DownloadManager;
import android.content.ActivityNotFoundException;
import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.graphics.Color;
import android.net.ConnectivityManager;
import android.net.NetworkCapabilities;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.os.Handler;
import android.os.Looper;
import android.os.Message;
import android.print.PrintAttributes;
import android.print.PrintManager;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.Manifest;
import android.content.pm.PackageManager;
import android.webkit.CookieManager;
import android.webkit.GeolocationPermissions;
import android.webkit.MimeTypeMap;
import android.webkit.URLUtil;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.animation.AnimatorSet;
import android.animation.ObjectAnimator;
import android.animation.ValueAnimator;
import android.view.animation.DecelerateInterpolator;
import android.view.animation.OvershootInterpolator;
import android.widget.Button;
import android.widget.ImageView;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.TextView;
import android.widget.Toast;

import androidx.activity.OnBackPressedCallback;
import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.contract.ActivityResultContracts;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.content.FileProvider;
import androidx.core.splashscreen.SplashScreen;
import androidx.webkit.WebViewCompat;
import androidx.webkit.WebViewFeature;

import org.json.JSONObject;

import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.HashSet;
import java.util.Set;

/**
 * مركز معلومات إدارة الخصوص التعليمية for Android: opens the live Information Center link inside the app, so every
 * page, account, permission and update stays exactly as on the web (the server and data stay where they are).
 * Adds what a browser gives for free: printing, saving files, choosing files to upload, opening outside links,
 * popups, back button and an offline screen.
 */
public class MainActivity extends AppCompatActivity {

    /** The host the app itself shows. Everything else (Google Drive/Docs, WhatsApp, phone, other sites) opens outside. */
    private static final String APP_HOST = BuildConfig.APP_HOST;
    /** If the hosting asks to sign in with ChatGPT first, that sign-in has to stay inside the app so the session comes back here. */
    private static final String[] SIGN_IN_HOSTS = {"chatgpt.com", "auth.openai.com", "openai.com"};
    private static final int LOCATION_REQUEST = 41;
    private static final int NOTIFY_REQUEST = 42;
    /** Which screen a tapped notification asked for (announcements / incoming / messages), opened once the page is ready. */
    private String pendingOpen;
    private GeolocationPermissions.Callback geoCallback;
    private String geoOrigin;

    private WebView web;
    private View offline;
    private ProgressBar progress;
    private Dialog popupDialog;
    private WebView popupWeb;
    private ValueCallback<Uri[]> fileCallback;
    private long lastBack;
    private boolean splashDone;
    private View intro;
    private ImageView introLogo;
    private AnimatorSet introSpin;
    private long introStart;
    private boolean pageReady;
    private String bridgeJs = "";
    private final AppUpdateCheck appUpdateCheck = new AppUpdateCheck();

    private final ActivityResultLauncher<Intent> filePicker = registerForActivityResult(
            new ActivityResultContracts.StartActivityForResult(), result -> {
                if (fileCallback == null) return;
                fileCallback.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(result.getResultCode(), result.getData()));
                fileCallback = null;
            });

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        SplashScreen splash = SplashScreen.installSplashScreen(this);
        super.onCreate(savedInstanceState);
        // The system splash goes away at once; the app's own 3D intro covers loading instead.
        splash.setKeepOnScreenCondition(() -> false);

        bridgeJs = readAsset("infocenter-bridge.js");
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(getColor(R.color.ic_sky));
        web = new WebView(this);
        root.addView(web, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        progress = new ProgressBar(this, null, android.R.attr.progressBarStyleHorizontal);
        progress.setMax(100);
        progress.setProgressTintList(android.content.res.ColorStateList.valueOf(getColor(R.color.ic_blue)));
        root.addView(progress, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(3), Gravity.TOP));
        offline = buildOffline();
        root.addView(offline, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        intro = buildIntro();
        root.addView(intro, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        setContentView(root);
        if (savedInstanceState == null) startIntro(); else intro.setVisibility(View.GONE);
        pendingOpen = getIntent() == null ? null : getIntent().getStringExtra(InboxNotifier.EXTRA_OPEN);
        // Phase 2: new announcements / incoming mail / messages show as phone notifications (checked every ~15 min).
        InboxNotifier.schedule(this);

        setupWebView(web, false);
        if (savedInstanceState != null) web.restoreState(savedInstanceState);
        else loadApp();

        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override public void handleOnBackPressed() { onBack(); }
        });
    }

    private void loadApp() {
        if (!isOnline()) { showOffline(true); splashDone = true; onPageReady(); return; }
        showOffline(false);
        web.loadUrl(BuildConfig.APP_URL);
    }

    @SuppressLint("SetJavaScriptEnabled")
    private void setupWebView(WebView w, boolean isPopup) {
        WebSettings s = w.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setGeolocationEnabled(true);
        s.setLoadWithOverviewMode(true);
        s.setUseWideViewPort(true);
        s.setSupportZoom(true);
        s.setBuiltInZoomControls(true);
        s.setDisplayZoomControls(false);
        s.setMediaPlaybackRequiresUserGesture(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(true);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        // Lets the site tell it's running inside the installed Android app (not a browser).
        s.setUserAgentString(s.getUserAgentString() + " EduniliaInfoCenterAndroid/" + BuildConfig.VERSION_NAME);
        s.setJavaScriptCanOpenWindowsAutomatically(true);
        s.setSupportMultipleWindows(true);
        w.setBackgroundColor(getColor(R.color.ic_sky));
        CookieManager.getInstance().setAcceptCookie(true);
        CookieManager.getInstance().setAcceptThirdPartyCookies(w, true);

        // The bridge runs only in the Information Center's own pages (its host), never in other sites' frames.
        Set<String> origins = new HashSet<>();
        origins.add("https://" + APP_HOST);
        if (WebViewFeature.isFeatureSupported(WebViewFeature.WEB_MESSAGE_LISTENER)) {
            WebViewCompat.addWebMessageListener(w, "InfoCenterNative", origins,
                    (view, message, sourceOrigin, isMainFrame, replyProxy) -> onBridge(view, message.getData()));
        }
        if (WebViewFeature.isFeatureSupported(WebViewFeature.DOCUMENT_START_SCRIPT)) {
            WebViewCompat.addDocumentStartJavaScript(w, bridgeJs, origins);
        }

        w.setDownloadListener((url, ua, contentDisposition, mime, length) -> {
            if (url.startsWith("blob:") || url.startsWith("data:")) return; // handled by the bridge
            downloadHttp(url, ua, contentDisposition, mime);
        });

        w.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                Uri u = req.getUrl();
                if (isInside(u)) return false;
                openOutside(u);
                String cur = view.getUrl();
                if (isPopup && (cur == null || cur.isEmpty() || cur.startsWith("about:"))) closePopup();
                return true;
            }
            @Override public void onPageFinished(WebView view, String url) {
                if (!isPopup) {
                    splashDone = true;
                    CookieManager.getInstance().flush();
                    onPageReady();
                    openPending();
                    registerNotify();
                    if (APP_HOST.equals(Uri.parse(url).getHost()) && isOnline()) {
                        appUpdateCheck.check(MainActivity.this, view, MainActivity.this::openOutside);
                    }
                }
            }
            @Override public void onReceivedError(WebView view, WebResourceRequest req, WebResourceError err) {
                if (!isPopup && req.isForMainFrame()) { showOffline(true); splashDone = true; onPageReady(); }
            }
        });

        w.setWebChromeClient(new WebChromeClient() {
            @Override public void onProgressChanged(WebView view, int p) {
                if (isPopup) return;
                progress.setProgress(p);
                progress.setVisibility(p >= 100 ? View.GONE : View.VISIBLE);
            }
            @Override public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> cb, FileChooserParams params) {
                if (fileCallback != null) fileCallback.onReceiveValue(null);
                fileCallback = cb;
                Intent i = params.createIntent();
                i.addCategory(Intent.CATEGORY_OPENABLE);
                if (params.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE) i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
                try { filePicker.launch(i); } catch (ActivityNotFoundException e) { fileCallback = null; return false; }
                return true;
            }
            @Override public boolean onCreateWindow(WebView view, boolean isDialog, boolean userGesture, Message resultMsg) {
                openPopup(resultMsg);
                return true;
            }
            @Override public void onCloseWindow(WebView window) { if (window == popupWeb) closePopup(); }
            @Override public void onGeolocationPermissionsShowPrompt(String origin, GeolocationPermissions.Callback cb) {
                // Location only for the Information Center itself (guidance visit check-in), never for other sites.
                Uri o = Uri.parse(origin);
                if (!"https".equals(o.getScheme()) || o.getHost() == null || !o.getHost().equalsIgnoreCase(APP_HOST)) { cb.invoke(origin, false, false); return; }
                if (checkSelfPermission(Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED
                        || checkSelfPermission(Manifest.permission.ACCESS_COARSE_LOCATION) == PackageManager.PERMISSION_GRANTED) {
                    cb.invoke(origin, true, false); return;
                }
                geoCallback = cb; geoOrigin = origin;
                requestPermissions(new String[]{Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION}, LOCATION_REQUEST);
            }
        });
    }

    /* ---------- popups (print previews, reports) ---------- */
    private void openPopup(Message resultMsg) {
        closePopup();
        popupWeb = new WebView(this);
        setupWebView(popupWeb, true);
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setBackgroundColor(Color.WHITE);
        Button close = new Button(this);
        close.setText(R.string.close);
        close.setOnClickListener(v -> closePopup());
        box.addView(close, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        box.addView(popupWeb, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f));
        popupDialog = new Dialog(this, android.R.style.Theme_Material_Light_NoActionBar);
        popupDialog.setContentView(box);
        popupDialog.setOnDismissListener(d -> destroyPopup());
        popupDialog.show();
        WebView.WebViewTransport transport = (WebView.WebViewTransport) resultMsg.obj;
        transport.setWebView(popupWeb);
        resultMsg.sendToTarget();
    }

    private void closePopup() { if (popupDialog != null) popupDialog.dismiss(); }

    private void destroyPopup() {
        if (popupWeb != null) { popupWeb.destroy(); popupWeb = null; }
        popupDialog = null;
    }

    /* ---------- messages from the page ---------- */
    private void onBridge(WebView from, String raw) {
        try {
            JSONObject o = new JSONObject(raw);
            switch (o.optString("t")) {
                case "print": print(from, o.optString("title", getString(R.string.app_name))); break;
                case "print-popup": print(popupWeb != null ? popupWeb : from, o.optString("title", getString(R.string.app_name))); break;
                case "save": saveBase64(o.optString("name"), o.optString("mime"), o.optString("data")); break;
                case "download": downloadHttp(o.optString("url"), null, null, null); break;
                case "notify-token": InboxNotifier.saveDeviceToken(this, o.optString("token"), o.optString("account")); break;
                case "notify-unsupported": InboxNotifier.markServerUnsupported(this); break;
                default: break;
            }
        } catch (Exception ignored) { }
    }

    private void print(WebView w, String title) {
        PrintManager pm = (PrintManager) getSystemService(Context.PRINT_SERVICE);
        String job = (title == null || title.isEmpty() ? getString(R.string.app_name) : title);
        pm.print(job, w.createPrintDocumentAdapter(job), new PrintAttributes.Builder().setMediaSize(PrintAttributes.MediaSize.ISO_A4).build());
    }

    /* ---------- saving files the app generates (Excel, CSV, JSON backups, PDF) ---------- */
    private void saveBase64(String name, String mime, String data) {
        try {
            byte[] bytes = Base64.decode(data, Base64.DEFAULT);
            String file = cleanName(name, mime);
            Uri uri;
            if (Build.VERSION.SDK_INT >= 29) {
                ContentValues v = new ContentValues();
                v.put(MediaStore.Downloads.DISPLAY_NAME, file);
                v.put(MediaStore.Downloads.MIME_TYPE, mime);
                v.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/InfoCenter");
                uri = getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, v);
                if (uri == null) throw new IllegalStateException();
                try (OutputStream out = getContentResolver().openOutputStream(uri)) { out.write(bytes); }
            } else {
                File dir = getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS);
                if (dir != null && !dir.exists()) dir.mkdirs();
                File f = uniqueFile(dir, file);
                try (FileOutputStream out = new FileOutputStream(f)) { out.write(bytes); }
                uri = FileProvider.getUriForFile(this, getPackageName() + ".files", f);
            }
            final Uri done = uri;
            final String mt = mime;
            runOnUiThread(() -> offerOpen(done, mt, file));
        } catch (Exception e) {
            runOnUiThread(() -> Toast.makeText(this, R.string.save_failed, Toast.LENGTH_LONG).show());
        }
    }

    private void offerOpen(Uri uri, String mime, String file) {
        com.google.android.material.snackbar.Snackbar.make(web, getString(R.string.saved_to_downloads, file), 6000)
                .setAction(R.string.open, v -> {
                    Intent i = new Intent(Intent.ACTION_VIEW).setDataAndType(uri, mime).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                    try { startActivity(i); } catch (ActivityNotFoundException e) { Toast.makeText(this, R.string.no_app_for_link, Toast.LENGTH_SHORT).show(); }
                }).show();
    }

    private void downloadHttp(String url, String ua, String disposition, String mime) {
        if (url == null || !url.startsWith("https://")) { Toast.makeText(this, R.string.save_failed, Toast.LENGTH_LONG).show(); return; }
        try {
            String name = URLUtil.guessFileName(url, disposition, mime);
            DownloadManager.Request r = new DownloadManager.Request(Uri.parse(url));
            r.setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED);
            r.setDestinationInExternalPublicDir(Environment.DIRECTORY_DOWNLOADS, "InfoCenter/" + name);
            String cookie = CookieManager.getInstance().getCookie(url);
            if (cookie != null) r.addRequestHeader("Cookie", cookie);
            if (ua != null) r.addRequestHeader("User-Agent", ua);
            ((DownloadManager) getSystemService(DOWNLOAD_SERVICE)).enqueue(r);
            Toast.makeText(this, R.string.downloading, Toast.LENGTH_SHORT).show();
        } catch (Exception e) {
            Toast.makeText(this, R.string.save_failed, Toast.LENGTH_LONG).show();
        }
    }

    private static String cleanName(String name, String mime) {
        String n = (name == null ? "" : name).replaceAll("[\\\\/:*?\"<>|\\n\\r]", "_").trim();
        if (n.isEmpty()) n = "InfoCenter-" + System.currentTimeMillis();
        if (!n.contains(".")) {
            String ext = MimeTypeMap.getSingleton().getExtensionFromMimeType(mime);
            if (ext != null) n = n + "." + ext;
        }
        return n;
    }

    private static File uniqueFile(File dir, String name) {
        File f = new File(dir, name);
        int dot = name.lastIndexOf('.');
        String base = dot > 0 ? name.substring(0, dot) : name, ext = dot > 0 ? name.substring(dot) : "";
        for (int i = 1; f.exists(); i++) f = new File(dir, base + " (" + i + ")" + ext);
        return f;
    }

    /* ---------- links, back button, offline ---------- */
    private static boolean isInside(Uri u) {
        if (!"https".equals(u.getScheme()) || u.getHost() == null) return false;
        String h = u.getHost().toLowerCase(java.util.Locale.ROOT);
        if (h.equals(APP_HOST)) return true;
        for (String ok : SIGN_IN_HOSTS) if (h.equals(ok) || h.endsWith("." + ok)) return true;
        return false;
    }

    private void openOutside(Uri u) {
        try {
            Intent i = "intent".equals(u.getScheme()) ? Intent.parseUri(u.toString(), Intent.URI_INTENT_SCHEME) : new Intent(Intent.ACTION_VIEW, u);
            i.addCategory(Intent.CATEGORY_BROWSABLE);
            i.setComponent(null);
            i.setSelector(null);
            startActivity(i);
        } catch (Exception e) {
            Toast.makeText(this, R.string.no_app_for_link, Toast.LENGTH_SHORT).show();
        }
    }

    private void onBack() {
        if (popupDialog != null) { closePopup(); return; }
        if (offline.getVisibility() == View.VISIBLE) { finish(); return; }
        if (web.canGoBack()) { web.goBack(); return; }
        long now = System.currentTimeMillis();
        if (now - lastBack < 2000) { finish(); return; }
        lastBack = now;
        Toast.makeText(this, R.string.press_back_again, Toast.LENGTH_SHORT).show();
    }

    private View buildOffline() {
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setGravity(Gravity.CENTER);
        box.setPadding(dp(28), dp(28), dp(28), dp(28));
        box.setBackgroundColor(getColor(R.color.ic_sky));
        box.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        TextView t = new TextView(this);
        t.setText(R.string.offline_title);
        t.setTextColor(getColor(R.color.ic_blue));
        t.setTextSize(22);
        t.setGravity(Gravity.CENTER);
        TextView b = new TextView(this);
        b.setText(R.string.offline_body);
        b.setTextColor(0xFF17324D);
        b.setTextSize(16);
        b.setGravity(Gravity.CENTER);
        b.setPadding(0, dp(12), 0, dp(20));
        Button r = new Button(this);
        r.setText(R.string.retry);
        r.setOnClickListener(v -> loadApp());
        TextView c = new TextView(this);
        c.setText(R.string.credits);
        c.setTextColor(getColor(R.color.ic_blue));
        c.setTextSize(13);
        c.setGravity(Gravity.CENTER);
        c.setPadding(0, dp(28), 0, 0);
        box.addView(t);
        box.addView(b);
        box.addView(r);
        box.addView(c);
        box.setVisibility(View.GONE);
        return box;
    }

    /* ---------- 3D intro: the HR logo turns in 3D while the app loads ---------- */
    private View buildIntro() {
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setGravity(Gravity.CENTER);
        box.setBackgroundResource(R.drawable.intro_bg);
        box.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        box.setClickable(true);
        introLogo = new ImageView(this);
        introLogo.setImageResource(R.drawable.ic_logo_3d);
        introLogo.setElevation(dp(18));
        introLogo.setCameraDistance(dp(1200));
        box.addView(introLogo, new LinearLayout.LayoutParams(dp(150), dp(150)));
        TextView name = new TextView(this);
        name.setText(R.string.app_name);
        name.setTextColor(getColor(R.color.ic_blue));
        name.setTextSize(26);
        name.setTypeface(name.getTypeface(), android.graphics.Typeface.BOLD);
        name.setGravity(Gravity.CENTER);
        name.setPadding(0, dp(22), 0, dp(4));
        name.setShadowLayer(dp(3), 0, dp(2), 0x550B4F91);
        TextView sub = new TextView(this);
        sub.setText(R.string.intro_sub);
        sub.setTextColor(0xFF17324D);
        sub.setTextSize(15);
        sub.setGravity(Gravity.CENTER);
        TextView credits = new TextView(this);
        credits.setText(R.string.credits);
        credits.setTextColor(0xFFFFFFFF);
        credits.setTextSize(12);
        credits.setGravity(Gravity.CENTER);
        credits.setPadding(dp(16), dp(48), dp(16), 0);
        TextView ver = new TextView(this);
        ver.setText(getString(R.string.app_version_label, BuildConfig.VERSION_NAME));
        ver.setTextColor(0xCCFFFFFF);
        ver.setTextSize(11);
        ver.setGravity(Gravity.CENTER);
        ver.setPadding(0, dp(6), 0, 0);
        box.addView(name);
        box.addView(sub);
        box.addView(credits);
        box.addView(ver);
        return box;
    }

    private void startIntro() {
        introStart = System.currentTimeMillis();
        // Never let the intro hide the app for long, even if the page is slow.
        new Handler(Looper.getMainLooper()).postDelayed(this::hideIntro, 10000);
        boolean calm = android.provider.Settings.Global.getFloat(getContentResolver(), android.provider.Settings.Global.ANIMATOR_DURATION_SCALE, 1f) == 0f;
        if (calm) return; // the phone asked for no animations
        introLogo.setScaleX(0.55f); introLogo.setScaleY(0.55f); introLogo.setAlpha(0f);
        ObjectAnimator in = ObjectAnimator.ofFloat(introLogo, View.ALPHA, 0f, 1f).setDuration(350);
        ObjectAnimator sx = ObjectAnimator.ofFloat(introLogo, View.SCALE_X, 0.55f, 1f).setDuration(700);
        ObjectAnimator sy = ObjectAnimator.ofFloat(introLogo, View.SCALE_Y, 0.55f, 1f).setDuration(700);
        sx.setInterpolator(new OvershootInterpolator(1.6f)); sy.setInterpolator(new OvershootInterpolator(1.6f));
        ObjectAnimator turn = ObjectAnimator.ofFloat(introLogo, View.ROTATION_Y, 0f, 360f).setDuration(1600);
        turn.setRepeatCount(ValueAnimator.INFINITE);
        ObjectAnimator tilt = ObjectAnimator.ofFloat(introLogo, View.ROTATION_X, -12f, 12f).setDuration(800);
        tilt.setRepeatCount(ValueAnimator.INFINITE); tilt.setRepeatMode(ValueAnimator.REVERSE);
        ObjectAnimator lift = ObjectAnimator.ofFloat(introLogo, View.TRANSLATION_Z, 0f, dp(14)).setDuration(800);
        lift.setRepeatCount(ValueAnimator.INFINITE); lift.setRepeatMode(ValueAnimator.REVERSE);
        introSpin = new AnimatorSet();
        introSpin.playTogether(in, sx, sy, turn, tilt, lift);
        introSpin.start();
    }

    private void onPageReady() {
        if (pageReady || intro == null || intro.getVisibility() != View.VISIBLE) { pageReady = true; return; }
        pageReady = true;
        long wait = Math.max(0, 1400 - (System.currentTimeMillis() - introStart));
        new Handler(Looper.getMainLooper()).postDelayed(this::hideIntro, wait);
    }

    private boolean notifyChecked;
    private void hideIntro() {
        if (!notifyChecked) {
            notifyChecked = true;
            boolean askedBefore = getSharedPreferences("infocenter-notify", MODE_PRIVATE).getBoolean("asked", false);
            askNotifyOnce();
            if (askedBefore) new Handler(Looper.getMainLooper()).postDelayed(this::showNotifyHint, 2500);
        }
        if (intro == null || intro.getVisibility() != View.VISIBLE) return;
        if (introSpin != null) introSpin.cancel();
        introLogo.animate().rotationY(0f).rotationX(0f).scaleX(1.35f).scaleY(1.35f).setDuration(380)
                .setInterpolator(new DecelerateInterpolator()).start();
        intro.animate().alpha(0f).setDuration(420).withEndAction(() -> intro.setVisibility(View.GONE)).start();
    }

    /* ---------- notifications (phase 2) ---------- */
    /** Android 13+ asks the user once whether the app may show notifications; if they say no, nothing is shown. */
    private void askNotifyOnce() {
        if (Build.VERSION.SDK_INT < 33) return;
        if (checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED) return;
        android.content.SharedPreferences p = getSharedPreferences("infocenter-notify", MODE_PRIVATE);
        if (p.getBoolean("asked", false)) return;
        p.edit().putBoolean("asked", true).apply();
        requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, NOTIFY_REQUEST);
    }

    @Override protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        String open = intent.getStringExtra(InboxNotifier.EXTRA_OPEN);
        if (open != null) { pendingOpen = open; if (pageReady) openPending(); }
    }

    /** Asks the page (signed in already) to get a notifications-only token from the server when the app needs one. */
    private void registerNotify() {
        if (web == null || !InboxNotifier.needsDeviceToken(this)) return;
        web.evaluateJavascript("window.__icRegisterNotify&&window.__icRegisterNotify()", null);
    }

    /** If notifications are switched off for the app, say so once each time the app opens, with a button to turn them on. */
    private boolean notifyHintShown;
    private void showNotifyHint() {
        if (notifyHintShown || web == null) return;
        notifyHintShown = true;
        boolean on = androidx.core.app.NotificationManagerCompat.from(this).areNotificationsEnabled();
        if (on) return;
        com.google.android.material.snackbar.Snackbar.make(web, R.string.notify_off, 9000)
                .setAction(R.string.notify_turn_on, v -> {
                    Intent i = new Intent(android.provider.Settings.ACTION_APP_NOTIFICATION_SETTINGS)
                            .putExtra(android.provider.Settings.EXTRA_APP_PACKAGE, getPackageName());
                    try { startActivity(i); } catch (ActivityNotFoundException e) { Toast.makeText(this, R.string.no_app_for_link, Toast.LENGTH_SHORT).show(); }
                }).show();
    }

    /** Opens the screen a notification pointed to by pressing the page's own button for it (after sign-in loads). */
    private void openPending() {
        String open = pendingOpen;
        pendingOpen = null;
        if (open == null || web == null) return;
        String ids;
        switch (open) {
            case InboxNotifier.OPEN_ANNOUNCEMENTS: ids = "['mobileAnnouncementsBtn','announcementsBtn']"; break;
            case InboxNotifier.OPEN_INCOMING: ids = "['mobileIncomingMailBtn','incomingMailBtn']"; break;
            case InboxNotifier.OPEN_MESSAGES: ids = "['messageBellBtn']"; break;
            default: return;
        }
        web.evaluateJavascript("(function(){var ids=" + ids + ",n=0,t=setInterval(function(){n++;for(var i=0;i<ids.length;i++){"
                + "var b=document.getElementById(ids[i]);if(b&&b.offsetParent!==null){clearInterval(t);b.click();return;}}"
                + "if(n>40)clearInterval(t);},500);})()", null);
    }

    private void showOffline(boolean on) {
        offline.setVisibility(on ? View.VISIBLE : View.GONE);
        web.setVisibility(on ? View.INVISIBLE : View.VISIBLE);
    }

    private boolean isOnline() {
        ConnectivityManager cm = (ConnectivityManager) getSystemService(CONNECTIVITY_SERVICE);
        if (cm == null) return true;
        NetworkCapabilities c = cm.getNetworkCapabilities(cm.getActiveNetwork());
        return c != null && c.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET);
    }

    private String readAsset(String name) {
        try (InputStream in = getAssets().open(name)) {
            byte[] b = new byte[in.available()];
            int n = in.read(b);
            return new String(b, 0, Math.max(n, 0), StandardCharsets.UTF_8);
        } catch (Exception e) { return ""; }
    }

    private int dp(int v) { return Math.round(v * getResources().getDisplayMetrics().density); }

    @Override public void onRequestPermissionsResult(int code, String[] perms, int[] results) {
        super.onRequestPermissionsResult(code, perms, results);
        if (code != LOCATION_REQUEST || geoCallback == null) return;
        boolean ok = false;
        for (int r : results) if (r == PackageManager.PERMISSION_GRANTED) ok = true;
        geoCallback.invoke(geoOrigin, ok, false);
        geoCallback = null; geoOrigin = null;
    }

    @Override protected void onSaveInstanceState(Bundle out) { super.onSaveInstanceState(out); web.saveState(out); }
    @Override protected void onPause() { super.onPause(); CookieManager.getInstance().flush(); web.onPause(); InboxNotifier.schedule(this); }
    @Override protected void onResume() {
        super.onResume();
        web.onResume();
        String url = web.getUrl();
        if (pageReady && url != null && APP_HOST.equals(Uri.parse(url).getHost()) && isOnline()) {
            appUpdateCheck.check(this, web, this::openOutside);
        }
    }
    @Override protected void onDestroy() { closePopup(); if (web != null) web.destroy(); super.onDestroy(); }
}
