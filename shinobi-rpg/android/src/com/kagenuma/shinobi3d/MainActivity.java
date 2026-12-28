package com.kagenuma.shinobi3d;

import android.app.Activity;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.view.Display;
import android.view.KeyEvent;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Map;

/**
 * Fullscreen offline WebView host for the game bundled in assets/www.
 * The files are answered from the APK under a private https origin, so that fetch(), WebAssembly and workers behave
 * as they do on a real site. Nothing ever leaves the phone: the app has no internet permission.
 */
public class MainActivity extends Activity {
    private static final String ORIGIN = "https://kagenuma.invalid/";
    private WebView web;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        requestWindowFeature(Window.FEATURE_NO_TITLE);
        getWindow().setFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN, WindowManager.LayoutParams.FLAG_FULLSCREEN);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if (Build.VERSION.SDK_INT >= 28) {
            // Draw under the camera notch (LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES), set reflectively
            try {
                WindowManager.LayoutParams lp = getWindow().getAttributes();
                lp.getClass().getField("layoutInDisplayCutoutMode").setInt(lp, 1);
                getWindow().setAttributes(lp);
            } catch (Exception ignored) { }
        }
        web = new WebView(this);
        web.setBackgroundColor(Color.BLACK);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setCacheMode(WebSettings.LOAD_NO_CACHE);
        web.addJavascriptInterface(new Host(), "KGHost");
        web.setWebViewClient(new Assets());
        web.setWebChromeClient(new WebChromeClient());
        web.setVerticalScrollBarEnabled(false);
        web.setHorizontalScrollBarEnabled(false);
        setContentView(web);
        hideSystemUi();
        web.loadUrl(ORIGIN + "index.html");
    }

    /** The one thing the page may ask of the phone: how often the screen refreshes. 0 = as often as it can. */
    private final class Host {
        @JavascriptInterface
        public void setHz(final int hz) {
            runOnUiThread(new Runnable() { @Override public void run() { refreshRate(hz); } });
        }
    }

    /** Asks for a fixed refresh rate at the current resolution, so that the system does not switch rates while a finger is down or up. */
    private void refreshRate(int hz) {
        try {
            Display d = getWindowManager().getDefaultDisplay();
            WindowManager.LayoutParams lp = getWindow().getAttributes();
            if (Build.VERSION.SDK_INT >= 23) {
                Display.Mode now = d.getMode(), best = now;
                for (Display.Mode m : d.getSupportedModes()) {
                    if (m.getPhysicalWidth() != now.getPhysicalWidth() || m.getPhysicalHeight() != now.getPhysicalHeight()) continue;
                    float r = m.getRefreshRate(), b = best.getRefreshRate();
                    if (hz > 0 ? Math.abs(r - hz) < Math.abs(b - hz) : r > b && r < 125f) best = m;
                }
                lp.preferredDisplayModeId = best.getModeId();
            } else if (hz > 0) {
                lp.preferredRefreshRate = hz;
            }
            getWindow().setAttributes(lp);
        } catch (RuntimeException ignored) { }
    }

    /** Serves assets/www to the page. */
    private final class Assets extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            String url = request.getUrl().toString();
            if (!url.startsWith(ORIGIN)) return null;   // blob: and data: stay with the browser
            String path = request.getUrl().getPath();
            path = path == null ? "" : path.replaceAll("^/+", "");
            Map<String, String> headers = new HashMap<>();
            headers.put("Cache-Control", "no-store");
            try {
                InputStream in = getAssets().open("www/" + path);
                return new WebResourceResponse(mime(path), text(path) ? "utf-8" : null, 200, "OK", headers, in);
            } catch (IOException e) {
                return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", headers, new ByteArrayInputStream(new byte[0]));
            }
        }

        /** If the phone kills the graphics process for memory, start the page again instead of closing the app (Android 8+). */
        @SuppressWarnings("unused")
        public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
            recreate();
            return true;
        }
    }

    private static boolean text(String p) {
        return p.endsWith(".html") || p.endsWith(".js") || p.endsWith(".css") || p.endsWith(".json");
    }

    private static String mime(String p) {
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js")) return "text/javascript";
        if (p.endsWith(".css")) return "text/css";
        if (p.endsWith(".json")) return "application/json";
        if (p.endsWith(".wasm")) return "application/wasm";
        if (p.endsWith(".webp")) return "image/webp";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".woff2")) return "font/woff2";
        return "application/octet-stream";
    }

    private void hideSystemUi() {
        web.setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                | View.SYSTEM_UI_FLAG_FULLSCREEN
                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN);
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideSystemUi();
    }

    @Override
    protected void onPause() {
        super.onPause();
        web.evaluateJavascript("try{appHidden();}catch(e){}try{Snd.ac&&Snd.ac.suspend();}catch(e){}", null);
        web.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
        web.evaluateJavascript("try{Snd.ac&&Snd.ac.resume();}catch(e){}", null);
        hideSystemUi();
    }

    /** The hardware Back button closes menus and dialogs, opens the menu during play, and leaves the game at the title. */
    @Override
    public boolean onKeyDown(int keyCode, KeyEvent event) {
        if (keyCode == KeyEvent.KEYCODE_BACK) {
            if (event.getRepeatCount() > 0) return true;   // held down: once is enough
            web.evaluateJavascript("(function(){try{return !!appBack();}catch(e){return false;}})()", new android.webkit.ValueCallback<String>() {
                @Override public void onReceiveValue(String handled) {
                    if (!"true".equals(handled)) moveTaskToBack(true);
                }
            });
            return true;
        }
        return super.onKeyDown(keyCode, event);
    }

    @Override
    protected void onDestroy() {
        if (web != null) web.destroy();
        super.onDestroy();
    }
}
