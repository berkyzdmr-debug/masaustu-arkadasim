package com.ekranarkadasim;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageInstaller;
/** Güncelleme kurulumunun sonucunu telefondan alır. Dışarıya kapalıdır (exported=false): başka uygulama buraya ileti gönderemez. */
public final class Kurulum extends BroadcastReceiver{
 @SuppressWarnings("deprecation") @Override public void onReceive(Context c,Intent i){int s=i.getIntExtra(PackageInstaller.EXTRA_STATUS,-99);if(s==PackageInstaller.STATUS_PENDING_USER_ACTION){Intent o=i.getParcelableExtra(Intent.EXTRA_INTENT);if(o!=null)c.startActivity(o.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));}else if(s!=PackageInstaller.STATUS_SUCCESS)Guncelle.yaz("hata",s==PackageInstaller.STATUS_FAILURE_ABORTED?"Kurulum iptal edildi.":"Kurulamadı, eski sürüm duruyor.");}
}
