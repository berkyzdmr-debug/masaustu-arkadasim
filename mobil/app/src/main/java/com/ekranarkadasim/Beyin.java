package com.ekranarkadasim;
import android.content.Context;
import org.json.JSONException;
import org.json.JSONObject;
import java.util.Iterator;
/** Ayarlar ve petin büyümesi. Yalnız uygulamanın kendi özel alanında, telefonda durur. */
final class Beyin{
 private static final String VARS="{\"tur\":\"tilki\",\"ilerleme\":{},\"boy\":0.9,\"hareket\":\"normal\",\"resim\":false,\"pencere\":false,\"hafif\":true,\"goster\":true,\"adlar\":{},\"renkler\":{},\"bakim\":true,\"merak\":false,\"yatak\":false}";
 static JSONObject ayar,durum;
 static void yukle(Context c){if(ayar!=null)return;try{ayar=new JSONObject(VARS);JSONObject k=new JSONObject(c.getSharedPreferences("pet",0).getString("ayar","{}"));birlestir(k);}catch(JSONException e){throw new IllegalStateException(e);}}
 private static void birlestir(JSONObject y)throws JSONException{for(Iterator<String> i=y.keys();i.hasNext();){String k=i.next();if(ayar.has(k)&&ayar.get(k).getClass()==y.get(k).getClass()||ayar.has(k)&&ayar.get(k)instanceof Number&&y.get(k)instanceof Number)ayar.put(k,y.get(k));}}
 static void degistir(Context c,JSONObject y)throws JSONException{birlestir(y);kaydet(c);}
 static void kaydet(Context c){c.getSharedPreferences("pet",0).edit().putString("ayar",ayar.toString()).apply();}
 private Beyin(){}
}
