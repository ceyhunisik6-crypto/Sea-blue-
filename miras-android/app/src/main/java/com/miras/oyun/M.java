package com.miras.oyun;

import android.app.Activity;
import android.os.Bundle;
import android.text.TextUtils;
import android.util.Log;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import com.google.android.gms.ads.AdError;
import com.google.android.gms.ads.admanager.AdManagerAdRequest;
import com.google.android.gms.ads.FullScreenContentCallback;
import com.google.android.gms.ads.LoadAdError;
import com.google.android.gms.ads.MobileAds;
import com.google.android.gms.ads.OnUserEarnedRewardListener;
import com.google.android.gms.ads.rewarded.RewardedAd;
import com.google.android.gms.ads.rewarded.RewardedAdLoadCallback;
import com.google.android.ump.ConsentInformation;
import com.google.android.ump.ConsentRequestParameters;
import com.google.android.ump.FormError;
import com.google.android.ump.UserMessagingPlatform;

import org.json.JSONObject;
import java.util.concurrent.atomic.AtomicBoolean;

public final class M extends Activity {
    private static final String TAG = "MirasAds";
    private WebView webView;
    private ConsentInformation consentInformation;
    private RewardedAd rewardedAd;
    private boolean adsInitialized, adLoading, adShowing, pageReady, privacyOptionsRequired;
    private String pendingRewardRequestId;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        webView = new WebView(this);
        webView.setBackgroundColor(0xFF090B10);
        webView.setOverScrollMode(View.OVER_SCROLL_NEVER);
        webView.setWebChromeClient(new WebChromeClient());
        webView.setLayerType(View.LAYER_TYPE_HARDWARE, null);
        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setAllowFileAccess(true);
        settings.setAllowContentAccess(true);
        settings.setJavaScriptCanOpenWindowsAutomatically(false);
        settings.setSupportMultipleWindows(false);
        settings.setMediaPlaybackRequiresUserGesture(true);
        settings.setLoadsImagesAutomatically(true);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        webView.addJavascriptInterface(new AdsBridge(), "MirasAndroid");
        webView.setWebViewClient(new WebViewClient() {
            @Override public void onPageFinished(WebView view, String url) {
                super.onPageFinished(view, url);
                pageReady = url != null && url.startsWith("file:///android_asset/");
                publishPrivacyOptionsState();
            }
            @Override public boolean shouldOverrideUrlLoading(WebView view, String url) {
                return url == null || !url.startsWith("file:///android_asset/");
            }
        });
        setContentView(webView);
        webView.loadUrl("file:///android_asset/index.html");
        requestConsentBeforeAds();
    }

    private void requestConsentBeforeAds() {
        consentInformation = UserMessagingPlatform.getConsentInformation(this);
        ConsentRequestParameters parameters = new ConsentRequestParameters.Builder().build();
        consentInformation.requestConsentInfoUpdate(this, parameters,
            () -> UserMessagingPlatform.loadAndShowConsentFormIfRequired(this, error -> {
                updatePrivacyOptionsRequirement();
                if (consentInformation.canRequestAds()) initializeAdsOnce();
            }),
            error -> {
                Log.w(TAG, "Consent info update failed: " + error.getMessage());
                updatePrivacyOptionsRequirement();
                if (consentInformation.canRequestAds()) initializeAdsOnce();
            });
    }

    private void updatePrivacyOptionsRequirement() {
        privacyOptionsRequired = consentInformation != null
            && consentInformation.getPrivacyOptionsRequirementStatus()
            == ConsentInformation.PrivacyOptionsRequirementStatus.REQUIRED;
        publishPrivacyOptionsState();
    }

    private void publishPrivacyOptionsState() {
        if (!pageReady || webView == null) return;
        webView.post(() -> webView.evaluateJavascript(
            "window.MirasAds&&window.MirasAds.setPrivacyOptionsRequired(" + privacyOptionsRequired + ");", null));
    }

    private void initializeAdsOnce() {
        if (adsInitialized || consentInformation == null || !consentInformation.canRequestAds()) return;
        new Thread(() -> MobileAds.initialize(getApplicationContext(), status -> runOnUiThread(() -> {
            adsInitialized = true;
            loadRewardedAd();
        })), "miras-gma-init").start();
    }

    private void loadRewardedAd() {
        if (!adsInitialized || adLoading || adShowing || consentInformation == null
                || !consentInformation.canRequestAds()) return;
        adLoading = true;
        RewardedAd.load(this, BuildConfig.GAM_REWARDED_AD_UNIT_ID,
            new AdManagerAdRequest.Builder().build(), new RewardedAdLoadCallback() {
                @Override public void onAdLoaded(RewardedAd ad) {
                    adLoading = false;
                    rewardedAd = ad;
                    if (pendingRewardRequestId != null) showPendingRewardedAd();
                }
                @Override public void onAdFailedToLoad(LoadAdError error) {
                    adLoading = false;
                    rewardedAd = null;
                    Log.w(TAG, "Rewarded ad load failed: " + error.getMessage());
                    if (pendingRewardRequestId != null)
                        finishRewardRequest(pendingRewardRequestId, false, "ad_load_failed");
                }
            });
    }

    private void requestRewardedAd(String requestId) {
        if (TextUtils.isEmpty(requestId) || requestId.length() > 100) return;
        if (consentInformation == null || !consentInformation.canRequestAds()) {
            sendRewardResult(requestId, false, "consent_required"); return;
        }
        if (!adsInitialized) { sendRewardResult(requestId, false, "ads_initializing"); return; }
        if (adShowing || pendingRewardRequestId != null) {
            sendRewardResult(requestId, false, "another_ad_is_active"); return;
        }
        pendingRewardRequestId = requestId;
        if (rewardedAd != null) showPendingRewardedAd(); else loadRewardedAd();
    }

    private void showPendingRewardedAd() {
        final String requestId = pendingRewardRequestId;
        final RewardedAd ad = rewardedAd;
        if (requestId == null || ad == null || adShowing) return;
        rewardedAd = null;
        adShowing = true;
        AtomicBoolean responseSent = new AtomicBoolean(false);
        ad.setFullScreenContentCallback(new FullScreenContentCallback() {
            @Override public void onAdDismissedFullScreenContent() {
                adShowing = false;
                if (responseSent.compareAndSet(false, true))
                    finishRewardRequest(requestId, false, "reward_not_earned");
                loadRewardedAd();
            }
            @Override public void onAdFailedToShowFullScreenContent(AdError error) {
                adShowing = false;
                if (responseSent.compareAndSet(false, true))
                    finishRewardRequest(requestId, false, "ad_show_failed");
                loadRewardedAd();
            }
            @Override public void onAdShowedFullScreenContent() {
                Log.d(TAG, "Rewarded story-choice ad shown.");
            }
        });
        ad.show(this, (OnUserEarnedRewardListener) rewardItem -> {
            if (responseSent.compareAndSet(false, true))
                finishRewardRequest(requestId, true, "reward_earned");
        });
    }

    private void finishRewardRequest(String requestId, boolean earned, String reason) {
        if (requestId != null && requestId.equals(pendingRewardRequestId)) pendingRewardRequestId = null;
        sendRewardResult(requestId, earned, reason);
    }

    private void sendRewardResult(String requestId, boolean earned, String reason) {
        if (webView == null || TextUtils.isEmpty(requestId)) return;
        String js = "window.MirasAds&&window.MirasAds.onNativeRewardResult("
            + JSONObject.quote(requestId) + "," + earned + "," + JSONObject.quote(reason == null ? "" : reason) + ");";
        webView.post(() -> webView.evaluateJavascript(js, null));
    }

    private void showPrivacyOptions() {
        if (consentInformation == null || !privacyOptionsRequired) return;
        UserMessagingPlatform.showPrivacyOptionsForm(this, (FormError error) -> {
            if (error != null) Log.w(TAG, "Privacy options form: " + error.getMessage());
            updatePrivacyOptionsRequirement();
        });
    }

    private final class AdsBridge {
        @JavascriptInterface public void showRewardedAd(String requestId) {
            runOnUiThread(() -> requestRewardedAd(requestId));
        }
        @JavascriptInterface public void openPrivacyOptions() {
            runOnUiThread(M.this::showPrivacyOptions);
        }
    }

    @Override public void onBackPressed() {
        if (webView != null && webView.canGoBack()) webView.goBack();
        else super.onBackPressed();
    }
    @Override protected void onPause() {
        if (webView != null) webView.onPause();
        super.onPause();
    }
    @Override protected void onResume() {
        super.onResume();
        if (webView != null) webView.onResume();
    }
    @Override protected void onDestroy() {
        if (webView != null) {
            webView.stopLoading();
            webView.removeJavascriptInterface("MirasAndroid");
            webView.loadUrl("about:blank");
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }
}
