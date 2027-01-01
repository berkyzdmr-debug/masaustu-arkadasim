package com.ekranarkadasim;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.content.pm.PackageInstaller;
import android.content.pm.PackageManager;
import android.content.pm.Signature;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
import org.json.JSONArray;
import org.json.JSONObject;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.URL;
import java.security.MessageDigest;
import java.util.Arrays;
import java.util.HashSet;
import java.util.Set;
import javax.net.ssl.HttpsURLConnection;
/** İnternete çıkan TEK sınıf. Yalnız kullanıcı düğmeye basınca, yalnız aşağıdaki iki dosyayı indirir; hiçbir bilgi göndermez. */
final class Guncelle{
 private static final String KOK="https://raw.githubusercontent.com/berkyzdmr-debug/masaustu-arkadasim/main/",BILGI=KOK+"mobil/surum.json",APK=KOK+"EkranArkadasim.apk";
 static String durum="bos",mesaj="";private static JSONObject yeni;private static boolean calisiyor;
 private static final Handler ana=new Handler(Looper.getMainLooper());
 static void yaz(String d,String m){ana.post(()->{durum=d;mesaj=m;Pano.durumGonder();});}
 static void bas(Context c0){Context c=c0.getApplicationContext();if(calisiyor)return;calisiyor=true;boolean indir="var".equals(durum)&&yeni!=null;
  new Thread(()->{try{if(indir)kur(c);else bak(c);}catch(Exception e){yaz("hata",e instanceof Hata?e.getMessage():"İnternete ulaşılamadı. Bağlantını kontrol et.");}finally{calisiyor=false;}},"guncelle").start();}
 private static final class Hata extends IOException{Hata(String m){super(m);}}
 private static long benim(Context c)throws PackageManager.NameNotFoundException{return kod(c.getPackageManager().getPackageInfo(c.getPackageName(),0));}
 @SuppressWarnings("deprecation") private static long kod(PackageInfo p){return Build.VERSION.SDK_INT>=28?p.getLongVersionCode():p.versionCode;}
 private static InputStream ac(String adres)throws IOException{HttpsURLConnection b=(HttpsURLConnection)new URL(adres).openConnection();b.setInstanceFollowRedirects(false);b.setConnectTimeout(12000);b.setReadTimeout(30000);b.setUseCaches(false);b.setRequestProperty("User-Agent","EkranArkadasim");if(b.getResponseCode()!=200)throw new Hata("Güncelleme bulunamadı.");return b.getInputStream();}
 private static void bak(Context c)throws Exception{yaz("bak","Bakılıyor…");ByteArrayOutputStream o=new ByteArrayOutputStream();try(InputStream i=ac(BILGI)){aktar(i,o,20000,null);}JSONObject j=new JSONObject(o.toString("UTF-8"));if(!j.getString("sha256").matches("[0-9a-f]{64}"))throw new Hata("Sürüm bilgisi bozuk.");if(j.getLong("kod")<=benim(c)){yeni=null;yaz("yok","En yeni sürümü kullanıyorsun.");return;}yeni=j;JSONArray l=j.optJSONArray("yenilik");StringBuilder m=new StringBuilder();for(int i=0;l!=null&&i<l.length()&&i<8;i++)m.append(i>0?" • ":"").append(l.getString(i));yaz("var",m.toString());}
 private static void aktar(InputStream i,OutputStream o,long en,MessageDigest d)throws IOException{byte[] b=new byte[65536];long t=0;for(int n;(n=i.read(b))>0;){if((t+=n)>en)throw new Hata("Dosya beklenenden büyük.");o.write(b,0,n);if(d!=null)d.update(b,0,n);}}
 private static void kur(Context c)throws Exception{yaz("iniyor","İndiriliyor…");File f=new File(c.getCacheDir(),"yeni.apk");try{MessageDigest d=MessageDigest.getInstance("SHA-256");try(InputStream i=ac(APK);OutputStream o=new FileOutputStream(f)){aktar(i,o,40_000_000,d);}StringBuilder h=new StringBuilder();for(byte b:d.digest())h.append(String.format("%02x",b));if(!h.toString().equals(yeni.getString("sha256")))throw new Hata("İnen dosya bozuk. Biraz sonra yeniden dene.");
   PackageInfo p=c.getPackageManager().getPackageArchiveInfo(f.getPath(),imza());if(p==null||!c.getPackageName().equals(p.packageName)||kod(p)<=benim(c)||!imzalar(p).equals(imzalar(c.getPackageManager().getPackageInfo(c.getPackageName(),imza()))))throw new Hata("İnen dosya bize ait değil, kurulmadı.");
   PackageInstaller k=c.getPackageManager().getPackageInstaller();PackageInstaller.SessionParams s=new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL);s.setAppPackageName(c.getPackageName());int no=k.createSession(s);try(PackageInstaller.Session o=k.openSession(no)){try(InputStream i=new FileInputStream(f);OutputStream y=o.openWrite("yeni",0,f.length())){aktar(i,y,40_000_000,null);o.fsync(y);}
    PendingIntent z=PendingIntent.getBroadcast(c,9,new Intent(c,Kurulum.class),PendingIntent.FLAG_UPDATE_CURRENT|(Build.VERSION.SDK_INT>=31?PendingIntent.FLAG_MUTABLE:0));o.commit(z.getIntentSender());}yaz("iniyor","Telefonun sorduğu kurulumu onayla.");}finally{f.delete();}}
 @SuppressWarnings("deprecation") private static int imza(){return Build.VERSION.SDK_INT>=28?PackageManager.GET_SIGNING_CERTIFICATES:PackageManager.GET_SIGNATURES;}
 @SuppressWarnings("deprecation") private static Set<Signature> imzalar(PackageInfo p)throws Hata{Signature[] s=Build.VERSION.SDK_INT>=28?(p.signingInfo==null?null:p.signingInfo.getApkContentsSigners()):p.signatures;if(s==null||s.length==0)throw new Hata("İmza okunamadı, kurulmadı.");return new HashSet<>(Arrays.asList(s));}
 private Guncelle(){}
}
