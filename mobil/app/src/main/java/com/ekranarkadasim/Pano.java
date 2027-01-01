package com.ekranarkadasim;
import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.view.WindowInsets;
import android.widget.FrameLayout;
import org.json.JSONException;
import org.json.JSONObject;
/** Kontrol panosu: pet seçme, bakım, ayarlar, açma kapama. */
public final class Pano extends Activity implements Sayfa.Dinleyici{
 private static Pano acik;private Sayfa sayfa;private FrameLayout kutu;private boolean izinBekle;
 @Override protected void onCreate(Bundle b){super.onCreate(b);Beyin.yukle(this);acik=this;kutu=new FrameLayout(this);if(Build.VERSION.SDK_INT>=30)kutu.setOnApplyWindowInsetsListener((v,i)->{android.graphics.Insets s=i.getInsets(WindowInsets.Type.systemBars()|WindowInsets.Type.displayCutout()|WindowInsets.Type.ime());v.setPadding(s.left,s.top,s.right,s.bottom);return WindowInsets.CONSUMED;});else kutu.setFitsSystemWindows(true);setContentView(kutu);ac();}
 private void ac(){sayfa=new Sayfa(this,"pano.html",this);kutu.addView(sayfa,new FrameLayout.LayoutParams(-1,-1));}
 static void durumGonder(){if(acik!=null)acik.durum();}
 private void durum(){try{boolean c=PetServisi.calisan!=null;JSONObject o=new JSONObject().put("ayar",Beyin.ayar).put("durum",Beyin.durum==null?JSONObject.NULL:Beyin.durum).put("surum",getPackageManager().getPackageInfo(getPackageName(),0).versionName).put("gun",new JSONObject().put("durum",Guncelle.durum).put("mesaj",Guncelle.mesaj)).put("izin",Settings.canDrawOverlays(this)).put("calisiyor",c);sayfa.gonder("durum",o.toString());}catch(Exception e){/* pano sonraki iletide tazelenir */}}
 private void baslat(){if(!Settings.canDrawOverlays(this)){izinBekle=true;startActivity(new Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION,Uri.parse("package:"+getPackageName())));return;}if(Build.VERSION.SDK_INT>=33&&checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS)!=0)requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS},1);startForegroundService(new Intent(this,PetServisi.class));getWindow().getDecorView().postDelayed(this::durum,300);}
 @Override public void geldi(String ne,String veri){try{switch(ne){
  case"hazir":durum();break;
  case"baslat":baslat();break;
  case"ayarla":{JSONObject y=new JSONObject(veri);if(PetServisi.calisan!=null)PetServisi.calisan.ayarla(y);else{Beyin.degistir(this,y);durum();}break;}
  case"hareket":if(PetServisi.calisan==null){baslat();break;}if(!Beyin.ayar.optBoolean("goster",true))PetServisi.calisan.ayarla(new JSONObject().put("goster",true));PetServisi.calisan.hareket(new org.json.JSONArray("["+veri+"]").getString(0));break;
  case"guncelle":Guncelle.bas(this);break;
  case"cikis":stopService(new Intent(this,PetServisi.class));break;
  default:}}catch(JSONException e){/* bozuk ileti yok sayılır */}}
 @Override public void coktu(){kutu.removeAllViews();sayfa.kapat();ac();}
 @Override protected void onResume(){super.onResume();acik=this;if(izinBekle&&Settings.canDrawOverlays(this)){izinBekle=false;baslat();}durum();}
 @Override protected void onDestroy(){if(acik==this)acik=null;kutu.removeAllViews();sayfa.kapat();super.onDestroy();}
}
