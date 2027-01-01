package com.ekranarkadasim;
import android.annotation.SuppressLint;
import android.content.Context;
import android.graphics.Color;
import android.os.Handler;
import android.os.Looper;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.ByteArrayInputStream;
/** Yalnız uygulamanın içindeki sayfaları açan, ağı kapalı görünüm. */
@SuppressLint({"SetJavaScriptEnabled","ViewConstructor"})
final class Sayfa extends WebView{
 interface Dinleyici{void geldi(String ne,String veri);void coktu();}
 static final String KOK="file:///android_asset/";
 private final Handler ana=new Handler(Looper.getMainLooper());
 private boolean bitti;
 Sayfa(Context c,String dosya,Dinleyici d){super(c);WebSettings a=getSettings();a.setJavaScriptEnabled(true);a.setBlockNetworkLoads(true);a.setAllowFileAccess(false);a.setAllowContentAccess(false);a.setGeolocationEnabled(false);a.setSaveFormData(false);a.setSupportZoom(false);a.setTextZoom(100);a.setCacheMode(WebSettings.LOAD_NO_CACHE);setBackgroundColor(Color.TRANSPARENT);setOverScrollMode(OVER_SCROLL_NEVER);setLongClickable(false);setHapticFeedbackEnabled(false);setImportantForAutofill(IMPORTANT_FOR_AUTOFILL_NO_EXCLUDE_DESCENDANTS);
  addJavascriptInterface(new Object(){@JavascriptInterface public void yolla(String ne,String veri){if(ne!=null&&ne.length()<20&&(veri==null||veri.length()<200000))ana.post(()->{if(!bitti)d.geldi(ne,veri);});}},"Android");
  setWebViewClient(new WebViewClient(){
   @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){return true;}
   @Override public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest r){String u=r.getUrl().toString();return u.startsWith(KOK)||u.startsWith("data:")?null:new WebResourceResponse("text/plain","utf-8",403,"yasak",null,new ByteArrayInputStream(new byte[0]));}
   @Override public boolean onRenderProcessGone(WebView v,RenderProcessGoneDetail x){if(!bitti)d.coktu();return true;}});
  loadUrl(KOK+dosya);}
 void gonder(String ne,String json){if(!bitti)evaluateJavascript("window.__gel&&__gel('"+ne+"',"+json+")",null);}
 void kapat(){if(bitti)return;bitti=true;removeJavascriptInterface("Android");destroy();}
}
