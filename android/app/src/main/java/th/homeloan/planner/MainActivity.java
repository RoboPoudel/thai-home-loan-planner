package th.homeloan.planner;

import android.content.ContentValues;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.speech.RecognizerIntent;
import android.speech.tts.TextToSpeech;
import android.webkit.GeolocationPermissions;
import org.json.JSONObject;
import java.util.ArrayList;
import java.util.Locale;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.print.PrintAttributes;
import android.print.PrintManager;
import android.webkit.WebView;
import android.widget.Toast;

import androidx.activity.OnBackPressedCallback;
import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.contract.ActivityResultContracts;
import androidx.appcompat.app.AppCompatActivity;
import androidx.biometric.BiometricManager;
import androidx.biometric.BiometricPrompt;
import androidx.core.content.ContextCompat;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.webkit.WebViewAssetLoader;
import androidx.webkit.WebViewClientCompat;

import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;

/** Hosts the planner (site/ copied into assets) in a WebView served from a secure https origin. */
public class MainActivity extends AppCompatActivity {
    private static final String HOST = "appassets.androidplatform.net";
    private WebView web;
    private ValueCallback<Uri[]> fileCallback;
    private TextToSpeech tts;
    private boolean ttsReady;
    private String geoOrigin;
    private GeolocationPermissions.Callback geoCallback;
    private final ActivityResultLauncher<Intent> voiceLauncher =
            registerForActivityResult(new ActivityResultContracts.StartActivityForResult(), r -> {
                String text = null;
                if (r.getData() != null) {
                    ArrayList<String> m = r.getData().getStringArrayListExtra(RecognizerIntent.EXTRA_RESULTS);
                    if (m != null && !m.isEmpty()) text = m.get(0);
                }
                web.evaluateJavascript("window.__voiceDone&&window.__voiceDone(" + JSONObject.quote(text == null ? "" : text) + ")", null);
            });
    private final ActivityResultLauncher<String[]> locPerm =
            registerForActivityResult(new ActivityResultContracts.RequestMultiplePermissions(), res -> {
                boolean ok = Boolean.TRUE.equals(res.get(android.Manifest.permission.ACCESS_FINE_LOCATION)) || Boolean.TRUE.equals(res.get(android.Manifest.permission.ACCESS_COARSE_LOCATION));
                if (geoCallback != null) { geoCallback.invoke(geoOrigin, ok, false); geoCallback = null; }
            });
    private final ActivityResultLauncher<String> pickFile =
            registerForActivityResult(new ActivityResultContracts.GetContent(), uri -> {
                if (fileCallback != null) {
                    fileCallback.onReceiveValue(uri == null ? null : new Uri[]{uri});
                    fileCallback = null;
                }
            });

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        web = new WebView(this);
        setContentView(web);
        // Android 15 draws apps edge-to-edge: keep the page clear of the status bar, navigation bar and keyboard
        ViewCompat.setOnApplyWindowInsetsListener(web, (v, insets) -> {
            Insets b = insets.getInsets(WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout() | WindowInsetsCompat.Type.ime());
            v.setPadding(b.left, b.top, b.right, b.bottom);
            return WindowInsetsCompat.CONSUMED;
        });

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setGeolocationEnabled(true);
        tts = new TextToSpeech(this, st -> ttsReady = st == TextToSpeech.SUCCESS);

        final WebViewAssetLoader loader = new WebViewAssetLoader.Builder()
                .setDomain(HOST)
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();

        web.setWebViewClient(new WebViewClientCompat() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                return loader.shouldInterceptRequest(request.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri u = request.getUrl();
                if (HOST.equals(u.getHost())) return false;
                if ("wa.me".equals(u.getHost()) || "api.whatsapp.com".equals(u.getHost())) { openWhatsApp(u); return true; }
                // bank sites, GitHub, etc. open in the phone's browser
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) { }
                return true;
            }
        });

        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (fileCallback != null) fileCallback.onReceiveValue(null);
                fileCallback = callback;
                pickFile.launch("*/*");
                return true;
            }

            // "Use my location" in Location score: only asked when the user taps it, only for the app's own page
            @Override
            public void onGeolocationPermissionsShowPrompt(String origin, GeolocationPermissions.Callback callback) {
                if (origin == null || !origin.contains(HOST)) { callback.invoke(origin, false, false); return; }
                boolean has = checkSelfPermission(android.Manifest.permission.ACCESS_COARSE_LOCATION) == android.content.pm.PackageManager.PERMISSION_GRANTED
                        || checkSelfPermission(android.Manifest.permission.ACCESS_FINE_LOCATION) == android.content.pm.PackageManager.PERMISSION_GRANTED;
                if (has) { callback.invoke(origin, true, false); return; }
                geoOrigin = origin; geoCallback = callback;
                locPerm.launch(new String[]{android.Manifest.permission.ACCESS_FINE_LOCATION, android.Manifest.permission.ACCESS_COARSE_LOCATION});
            }
        });

        web.addJavascriptInterface(new Bridge(), "AndroidBridge");

        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                if (web.canGoBack()) web.goBack(); else finish();
            }
        });

        if (savedInstanceState != null) web.restoreState(savedInstanceState);
        else web.loadUrl("https://" + HOST + "/assets/index.html#home");
    }

    @Override
    protected void onDestroy() {
        if (tts != null) tts.shutdown();
        super.onDestroy();
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        web.saveState(outState);
    }

    /** Lets the page save a generated file (the exported Excel planner) to Downloads, and print. */
    private class Bridge {
        @JavascriptInterface
        public int scheduleReminders(String json) {
            if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(android.Manifest.permission.POST_NOTIFICATIONS) != android.content.pm.PackageManager.PERMISSION_GRANTED) {
                runOnUiThread(() -> requestPermissions(new String[]{android.Manifest.permission.POST_NOTIFICATIONS}, 7));
            }
            return Reminders.schedule(MainActivity.this, json);
        }

        @JavascriptInterface
        public boolean bioAvailable() {
            return BiometricManager.from(MainActivity.this).canAuthenticate(BiometricManager.Authenticators.BIOMETRIC_WEAK) == BiometricManager.BIOMETRIC_SUCCESS;
        }

        @JavascriptInterface
        public void bioAuth(String title) {
            runOnUiThread(() -> {
                try {
                    BiometricPrompt prompt = new BiometricPrompt(MainActivity.this, ContextCompat.getMainExecutor(MainActivity.this), new BiometricPrompt.AuthenticationCallback() {
                        @Override public void onAuthenticationSucceeded(BiometricPrompt.AuthenticationResult r) { bioResult(true); }
                        @Override public void onAuthenticationError(int code, CharSequence msg) { bioResult(false); }
                    });
                    prompt.authenticate(new BiometricPrompt.PromptInfo.Builder()
                            .setTitle(title == null || title.isEmpty() ? "Home Loan Planner" : title)
                            .setNegativeButtonText("PIN")
                            .setAllowedAuthenticators(BiometricManager.Authenticators.BIOMETRIC_WEAK)
                            .build());
                } catch (Exception e) { bioResult(false); }
            });
        }

        /** Voice assistant: Android's own speech recogniser (Google app), result goes to window.__voiceDone(text). */
        @JavascriptInterface
        public boolean voiceAvailable() {
            return new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH).resolveActivity(getPackageManager()) != null;
        }

        @JavascriptInterface
        public void startVoice(String lang, String prompt) {
            runOnUiThread(() -> {
                Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
                i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
                if (lang != null && !lang.isEmpty()) i.putExtra(RecognizerIntent.EXTRA_LANGUAGE, lang);
                if (prompt != null && !prompt.isEmpty()) i.putExtra(RecognizerIntent.EXTRA_PROMPT, prompt);
                try { voiceLauncher.launch(i); }
                catch (Exception e) { web.evaluateJavascript("window.__voiceDone&&window.__voiceDone(null)", null); }
            });
        }

        @JavascriptInterface
        public boolean speak(String text, String lang) {
            if (!ttsReady || text == null) return false;
            if (lang != null && !lang.isEmpty()) {
                int r = tts.setLanguage(Locale.forLanguageTag(lang));
                if (r == TextToSpeech.LANG_MISSING_DATA || r == TextToSpeech.LANG_NOT_SUPPORTED) return false;
            }
            tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "hlp");
            return true;
        }

        @JavascriptInterface
        public void stopSpeaking() { if (tts != null) tts.stop(); }

        @JavascriptInterface
        public void updateWidget(String json) { LoanWidget.save(MainActivity.this, json); }

        /** Sends the summary to a paired Wear OS watch (Data Layer). Does nothing without Google Play services. */
        @JavascriptInterface
        public void updateWatch(String json) {
            try {
                com.google.android.gms.wearable.PutDataMapRequest r = com.google.android.gms.wearable.PutDataMapRequest.create("/homeloan");
                r.getDataMap().putString("json", json);
                r.getDataMap().putLong("t", System.currentTimeMillis());
                com.google.android.gms.wearable.Wearable.getDataClient(MainActivity.this).putDataItem(r.asPutDataRequest().setUrgent());
            } catch (Throwable ignored) { }
        }

        @JavascriptInterface
        public boolean pinWidget() { return LoanWidget.pin(MainActivity.this); }

        @JavascriptInterface
        public void cancelReminders() { Reminders.cancel(MainActivity.this); }

        @JavascriptInterface
        public boolean remindersOn() { return Reminders.isOn(MainActivity.this); }

        @JavascriptInterface
        public void print(String title) {
            runOnUiThread(() -> {
                String job = (title == null || title.isEmpty()) ? "Home Loan Planner" : title;
                PrintManager pm = (PrintManager) getSystemService(PRINT_SERVICE);
                pm.print(job, web.createPrintDocumentAdapter(job),
                        new PrintAttributes.Builder().setMediaSize(PrintAttributes.MediaSize.ISO_A4).build());
            });
        }

        @JavascriptInterface
        public void saveFile(String base64, String name) {
            byte[] data = Base64.decode(base64, Base64.DEFAULT);
            String safe = name.replaceAll("[^A-Za-z0-9._ -]", "_");
            try {
                if (Build.VERSION.SDK_INT >= 29) {
                    ContentValues v = new ContentValues();
                    v.put(MediaStore.Downloads.DISPLAY_NAME, safe);
                    String low = safe.toLowerCase(Locale.ROOT);
                    v.put(MediaStore.Downloads.MIME_TYPE, low.endsWith(".ics") ? "text/calendar" : low.endsWith(".json") ? "application/json" : low.endsWith(".pdf") ? "application/pdf" : low.endsWith(".csv") ? "text/csv" : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
                    Uri uri = getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, v);
                    try (OutputStream os = getContentResolver().openOutputStream(uri)) { os.write(data); }
                } else {
                    File dir = getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS);
                    try (FileOutputStream os = new FileOutputStream(new File(dir, safe))) { os.write(data); }
                }
                runOnUiThread(() -> Toast.makeText(MainActivity.this, "Saved to Downloads: " + safe, Toast.LENGTH_LONG).show());
            } catch (Exception e) {
                runOnUiThread(() -> Toast.makeText(MainActivity.this, "Could not save: " + e.getMessage(), Toast.LENGTH_LONG).show());
            }
        }
    }

    /** Opens the developer's WhatsApp chat; if WhatsApp isn't installed, opens WhatsApp in the Play Store. */
    private void openWhatsApp(Uri u) {
        for (String pkg : new String[]{"com.whatsapp", "com.whatsapp.w4b"}) {
            try { startActivity(new Intent(Intent.ACTION_VIEW, u).setPackage(pkg)); return; } catch (Exception ignored) { }
        }
        try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=com.whatsapp"))); }
        catch (Exception e) {
            try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("https://play.google.com/store/apps/details?id=com.whatsapp"))); } catch (Exception ignored) { }
        }
    }

    private void bioResult(boolean ok) {
        runOnUiThread(() -> web.evaluateJavascript("window.__bioDone&&window.__bioDone(" + ok + ")", null));
    }
}
