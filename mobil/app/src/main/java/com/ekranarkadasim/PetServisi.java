package com.ekranarkadasim;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.pm.ServiceInfo;
import android.content.res.Configuration;
import android.graphics.Insets;
import android.graphics.PixelFormat;
import android.graphics.Point;
import android.graphics.Rect;
import android.os.Build;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.provider.Settings;
import android.view.Gravity;
import android.view.MotionEvent;
import android.view.WindowInsets;
import android.view.WindowManager;
import android.view.WindowMetrics;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;
import java.util.Locale;
/** Peti taşıyan küçük pencere. Ekranı OKUMAZ: yalnız petin çevresindeki kutuya yapılan dokunuşları alır, geri kalan her dokunuş alttaki uygulamaya gider. */
public final class PetServisi extends Service implements Sayfa.Dinleyici{
 static PetServisi calisan;
 private WindowManager wm;private WindowManager.LayoutParams yer;private Sayfa sayfa;private final Rect dunya=new Rect();private boolean ekranAcik=true,eklendi,gorunur;private float yog;
 private final Handler ana=new Handler(Looper.getMainLooper());
 private final BroadcastReceiver ekran=new BroadcastReceiver(){@Override public void onReceive(Context c,Intent i){ekranAcik=!Intent.ACTION_SCREEN_OFF.equals(i.getAction());tazele();}};
 @Override public IBinder onBind(Intent i){return null;}
 @Override public void onCreate(){super.onCreate();calisan=this;Beyin.yukle(this);yog=getResources().getDisplayMetrics().density;
  NotificationManager nm=getSystemService(NotificationManager.class);NotificationChannel k=new NotificationChannel("pet","Ekrandaki arkadaşın",NotificationManager.IMPORTANCE_MIN);k.setShowBadge(false);nm.createNotificationChannel(k);bildir();
  if(!Settings.canDrawOverlays(this)){stopSelf();return;}
  wm=getSystemService(WindowManager.class);yer=new WindowManager.LayoutParams(1,1,WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY,WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE|WindowManager.LayoutParams.FLAG_NOT_TOUCH_MODAL|WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS|WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN|WindowManager.LayoutParams.FLAG_HARDWARE_ACCELERATED,PixelFormat.TRANSLUCENT);yer.gravity=Gravity.TOP|Gravity.LEFT;yer.windowAnimations=0;if(Build.VERSION.SDK_INT>=28)yer.layoutInDisplayCutoutMode=WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;if(Build.VERSION.SDK_INT>=30)yer.setFitInsetsTypes(0);yer.setTitle("Ekran Arkadaşım");
  IntentFilter f=new IntentFilter(Intent.ACTION_SCREEN_OFF);f.addAction(Intent.ACTION_SCREEN_ON);registerReceiver(ekran,f);olc();sayfaAc();}
 @Override public int onStartCommand(Intent i,int b,int n){if(i!=null&&"kapat".equals(i.getAction())){stopSelf();return START_NOT_STICKY;}if(i!=null&&"gizle".equals(i.getAction()))try{ayarla(new JSONObject().put("goster",!Beyin.ayar.optBoolean("goster",true)));}catch(JSONException e){/* olamaz */}return START_STICKY;}
 private void bildir(){boolean g=Beyin.ayar.optBoolean("goster",true);PendingIntent p=PendingIntent.getActivity(this,1,new Intent(this,Pano.class),PendingIntent.FLAG_IMMUTABLE),z=PendingIntent.getService(this,2,new Intent(this,PetServisi.class).setAction("gizle"),PendingIntent.FLAG_IMMUTABLE),k=PendingIntent.getService(this,3,new Intent(this,PetServisi.class).setAction("kapat"),PendingIntent.FLAG_IMMUTABLE);
  Notification n=new Notification.Builder(this,"pet").setSmallIcon(R.drawable.pati).setContentTitle(g?"Arkadaşın ekranda geziyor":"Arkadaşın saklanıyor").setContentIntent(p).setOngoing(true).setShowWhen(false).addAction(new Notification.Action.Builder(null,g?"Gizle":"Göster",z).build()).addAction(new Notification.Action.Builder(null,"Kapat",k).build()).build();
  if(Build.VERSION.SDK_INT>=34)startForeground(1,n,ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE);else startForeground(1,n);}
 /** petin gezebileceği alan: bütün ekran, alttaki gezinme çubuğu hariç */
 private void olc(){if(Build.VERSION.SDK_INT>=30){WindowMetrics m=wm.getMaximumWindowMetrics();Insets s=m.getWindowInsets().getInsetsIgnoringVisibility(WindowInsets.Type.navigationBars()|WindowInsets.Type.displayCutout());Rect b=m.getBounds();dunya.set(s.left,s.top,b.width()-s.right,b.height()-s.bottom);}else{Point p=new Point();wm.getDefaultDisplay().getSize(p);dunya.set(0,0,p.x,p.y);}}
 private String dunyaJson(){return String.format(Locale.US,"{\"w\":%.3f,\"h\":%.3f,\"k\":%.4f}",dunya.width()/yog,dunya.height()/yog,yog);}
 private void sayfaAc(){sayfa=new Sayfa(this,"pet.html",this);sayfa.setOnTouchListener((v,e)->{int a=e.getActionMasked();if(a==MotionEvent.ACTION_POINTER_DOWN||a==MotionEvent.ACTION_POINTER_UP)return true;boolean bas=a==MotionEvent.ACTION_DOWN||a==MotionEvent.ACTION_MOVE;sayfa.gonder("dokun",String.format(Locale.US,"[%.2f,%.2f,%d]",(e.getRawX()-dunya.left)/yog,(e.getRawY()-dunya.top)/yog,bas?1:0));return true;});yer.width=yer.height=Math.round(150*yog);yer.x=dunya.left;yer.y=dunya.bottom-yer.height;tazele();}
 /** ekran kapalıyken ya da pet gizliyken pencere kaldırılır, sayfa durur: pil harcamaz */
 private void tazele(){if(sayfa==null)return;boolean g=ekranAcik&&Beyin.ayar.optBoolean("goster",true);if(g==gorunur&&g==eklendi)return;gorunur=g;if(g){if(!eklendi){wm.addView(sayfa,yer);eklendi=true;}sayfa.onResume();sayfa.gonder("dur","false");}else{sayfa.gonder("dur","true");sayfa.onPause();if(eklendi){wm.removeViewImmediate(sayfa);eklendi=false;}}}
 void ayarla(JSONObject y)throws JSONException{Beyin.degistir(this,y);if(sayfa!=null)sayfa.gonder("ayar",Beyin.ayar.toString());if(y.has("goster"))bildir();tazele();Pano.durumGonder();}
 void hareket(String k){if(sayfa!=null)sayfa.gonder("hareket",JSONObject.quote(k));}
 @Override public void geldi(String ne,String veri){try{switch(ne){
  case"hazir":sayfa.gonder("dunya",dunyaJson());sayfa.gonder("ayar",Beyin.ayar.toString());break;
  case"yer":{JSONArray a=new JSONArray(veri);int x=dunya.left+a.getInt(0),t=dunya.top+a.getInt(1),w=a.getInt(2),h=a.getInt(3);if(w<20||h<20||w>dunya.width()+2||h>dunya.height()+2)return;if(x!=yer.x||t!=yer.y||w!=yer.width||h!=yer.height){yer.x=x;yer.y=t;yer.width=w;yer.height=h;if(eklendi)wm.updateViewLayout(sayfa,yer);}break;}
  case"petDurum":{Beyin.durum=new JSONObject(veri);JSONObject i=Beyin.durum.optJSONObject("ilerleme");if(i!=null){Beyin.ayar.put("ilerleme",i);Beyin.kaydet(this);}Pano.durumGonder();break;}
  case"pano":startActivity(new Intent(this,Pano.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));break;
  default:}}catch(JSONException e){/* bozuk ileti yok sayılır */}}
 @Override public void coktu(){sayfayiKapat();ana.postDelayed(()->{if(calisan==this)sayfaAc();},1500);}
 private void sayfayiKapat(){if(sayfa==null)return;if(eklendi)wm.removeViewImmediate(sayfa);eklendi=gorunur=false;sayfa.kapat();sayfa=null;}
 @Override public void onConfigurationChanged(Configuration c){super.onConfigurationChanged(c);yog=getResources().getDisplayMetrics().density;if(wm==null)return;ana.postDelayed(()->{olc();if(sayfa!=null)sayfa.gonder("dunya",dunyaJson());},250);}
 @Override public void onDestroy(){calisan=null;ana.removeCallbacksAndMessages(null);if(wm!=null){unregisterReceiver(ekran);sayfayiKapat();}Pano.durumGonder();super.onDestroy();}
}
