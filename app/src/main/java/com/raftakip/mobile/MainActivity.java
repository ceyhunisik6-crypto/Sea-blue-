package com.raftakip.mobile;

import android.app.DatePickerDialog;
import android.os.Bundle;
import android.graphics.Color;
import android.graphics.drawable.GradientDrawable;
import android.view.Gravity;
import android.view.View;
import android.widget.*;
import android.content.SharedPreferences;
import androidx.appcompat.app.AppCompatActivity;
import com.journeyapps.barcodescanner.ScanContract;
import com.journeyapps.barcodescanner.ScanOptions;
import androidx.activity.result.ActivityResultLauncher;
import org.json.JSONArray;
import org.json.JSONObject;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.*;

public class MainActivity extends AppCompatActivity {
  int navy=Color.rgb(16,43,60), teal=Color.rgb(7,143,137), bg=Color.rgb(246,248,249);
  LinearLayout root, body; EditText barcode,name,shelf,qty; TextView dateLabel;
  LocalDate expiry=LocalDate.now(); SharedPreferences prefs;
  ActivityResultLauncher<ScanOptions> scanner;
  JSONArray entries;
  @Override public void onCreate(Bundle b){super.onCreate(b); prefs=getSharedPreferences("raf",0); try{entries=new JSONArray(prefs.getString("entries","[]"));}catch(Exception e){entries=new JSONArray();}
    scanner=registerForActivityResult(new ScanContract(), result->{if(result.getContents()!=null){barcode.setText(result.getContents()); lookup(result.getContents());}});
    build("scan");
  }
  TextView txt(String s,int size,int color,boolean bold){TextView t=new TextView(this);t.setText(s);t.setTextSize(size);t.setTextColor(color);if(bold)t.setTypeface(null,1);return t;}
  GradientDrawable bgd(int c){GradientDrawable d=new GradientDrawable();d.setColor(c);d.setCornerRadius(24);return d;}
  Button btn(String s,int c){Button b=new Button(this);b.setText(s);b.setAllCaps(false);b.setTextColor(Color.WHITE);b.setTextSize(15);b.setBackground(bgd(c));return b;}
  EditText field(String hint,int type){EditText e=new EditText(this);e.setSingleLine(true);e.setTextSize(16);e.setHint(hint);e.setInputType(type);e.setPadding(24,4,24,4);e.setBackground(bgd(Color.WHITE));return e;}
  void build(String tab){
    root=new LinearLayout(this);root.setOrientation(1);root.setBackgroundColor(bg);
    LinearLayout head=new LinearLayout(this);head.setPadding(22,22,22,22);head.setOrientation(1);head.setBackgroundColor(navy);
    head.addView(txt("RafTakip",26,Color.WHITE,true));head.addView(txt("MAĞAZA SKT TAKİBİ",12,0xffc6d8df,true));root.addView(head);
    LinearLayout nav=new LinearLayout(this);nav.setPadding(12,12,12,8);nav.setBackgroundColor(Color.WHITE);
    Button a=btn("▦  OKUT",tab.equals("scan")?teal:navy),b=btn("☷  SKT LİSTESİ",tab.equals("list")?teal:navy);
    nav.addView(a,new LinearLayout.LayoutParams(0,58,1)); LinearLayout.LayoutParams bp=new LinearLayout.LayoutParams(0,58,1);bp.leftMargin=10;nav.addView(b,bp);root.addView(nav);
    a.setOnClickListener(v->build("scan"));b.setOnClickListener(v->build("list"));
    ScrollView scroll=new ScrollView(this);body=new LinearLayout(this);body.setPadding(18,18,18,24);body.setOrientation(1);scroll.addView(body);root.addView(scroll,new LinearLayout.LayoutParams(-1,0,1));
    if(tab.equals("scan")) scanForm(); else showList(); setContentView(root);
  }
  void label(String s){TextView t=txt(s,12,0xff687985,true);LinearLayout.LayoutParams p=new LinearLayout.LayoutParams(-1,-2);p.topMargin=18;p.bottomMargin=6;body.addView(t,p);}
  void scanForm(){
    body.addView(txt("Ürün okut",24,navy,true));TextView intro=txt("Barkodu okut, ürün bilgilerini tamamla.",14,0xff687985,false);body.addView(intro);
    Button scan=btn("▦   BARKOD / QR OKUT",teal);LinearLayout.LayoutParams sp=new LinearLayout.LayoutParams(-1,64);sp.topMargin=18;body.addView(scan,sp);
    scan.setOnClickListener(v->{ScanOptions o=new ScanOptions();o.setPrompt("Ürün barkodunu veya QR kodunu okut");o.setBeepEnabled(false);o.setOrientationLocked(false);scanner.launch(o);});
    label("BARKOD");barcode=field("Barkod / QR içeriği",3);body.addView(barcode);
    label("ÜRÜN ADI");name=field("Örn. LM Zeytin 300 g",1);body.addView(name);
    label("RAF ÖMRÜ (GÜN)");shelf=field("Örn. 7",2);shelf.setText("7");body.addView(shelf);
    label("SON TÜKETİM TARİHİ");dateLabel=txt("Tarih seç",17,navy,true);dateLabel.setGravity(Gravity.CENTER_VERTICAL);dateLabel.setPadding(20,0,20,0);dateLabel.setBackground(bgd(Color.WHITE));body.addView(dateLabel,new LinearLayout.LayoutParams(-1,58));
    dateLabel.setOnClickListener(v->new DatePickerDialog(this,(view,y,m,d)->{expiry=LocalDate.of(y,m+1,d);dateLabel.setText(expiry.toString());},expiry.getYear(),expiry.getMonthValue()-1,expiry.getDayOfMonth()).show());
    label("ADET");qty=field("1",2);qty.setText("1");body.addView(qty);
    Button save=btn("KAYDI EKLE",navy);LinearLayout.LayoutParams lp=new LinearLayout.LayoutParams(-1,58);lp.topMargin=22;body.addView(save,lp);save.setOnClickListener(v->save());
    TextView note=txt("Raftan alınma tarihi = SKT − raf ömrü.",13,0xff687985,false);note.setPadding(0,16,0,0);body.addView(note);
  }
  void lookup(String code){try{for(int i=0;i<entries.length();i++){JSONObject o=entries.getJSONObject(i);if(code.equals(o.optString("barcode"))){name.setText(o.optString("name"));shelf.setText(o.optString("shelf"));return;}}}catch(Exception e){} name.setHint("Ürün adını kendin yaz");}
  void save(){String n=name.getText().toString().trim(),code=barcode.getText().toString().trim();if(n.isEmpty()){name.setError("Ürün adı gerekli");return;}if(dateLabel.getText().toString().equals("Tarih seç")){Toast.makeText(this,"SKT tarihini seç",0).show();return;}
    int sh=7,q=1;try{sh=Integer.parseInt(shelf.getText().toString());q=Integer.parseInt(qty.getText().toString());}catch(Exception e){}
    try{JSONObject o=new JSONObject();o.put("name",n);o.put("barcode",code);o.put("shelf",sh);o.put("qty",q);o.put("expiry",expiry.toString());entries.put(o);prefs.edit().putString("entries",entries.toString()).apply();Toast.makeText(this,"Ürün kaydedildi",0).show();build("scan");}catch(Exception e){Toast.makeText(this,"Kayıt yapılamadı",0).show();}
  }
  void showList(){body.addView(txt("SKT Listesi",24,navy,true));body.addView(txt("Raftan alınma tarihi en yakın ürün üstte.",14,0xff687985,false));ArrayList<JSONObject> arr=new ArrayList<>();for(int i=0;i<entries.length();i++)arr.add(entries.optJSONObject(i));arr.sort((x,y)->x.optString("expiry").compareTo(y.optString("expiry")));
    if(arr.isEmpty()){TextView empty=txt("Henüz ürün kaydı yok.\nOkut sekmesinden ürün ekleyebilirsin.",16,0xff687985,false);empty.setPadding(0,30,0,0);body.addView(empty);}
    for(JSONObject o:arr){try{LocalDate skt=LocalDate.parse(o.getString("expiry"));LocalDate remove=skt.minusDays(o.optInt("shelf",0));long days=ChronoUnit.DAYS.between(LocalDate.now(),remove);LinearLayout card=new LinearLayout(this);card.setOrientation(1);card.setPadding(18,16,18,16);card.setBackground(bgd(Color.WHITE));LinearLayout.LayoutParams cp=new LinearLayout.LayoutParams(-1,-2);cp.topMargin=12;body.addView(card,cp);card.addView(txt(o.optString("name"),18,navy,true));card.addView(txt("Adet: "+o.optInt("qty")+"   •   SKT: "+skt,13,0xff687985,false));String status=days<0?"Raftan alınmalı":days==0?"Bugün raftan alınmalı":days+" gün sonra raftan alınmalı";card.addView(txt(status,14,days<=1?0xffc34d35:teal,true));Button del=btn("Kaydı sil",0xff71818b);card.addView(del);del.setOnClickListener(v->{try{JSONArray next=new JSONArray();for(int j=0;j<entries.length();j++)if(entries.getJSONObject(j)!=o)next.put(entries.getJSONObject(j));entries=next;prefs.edit().putString("entries",entries.toString()).apply();build("list");}catch(Exception e){}});}catch(Exception e){}}
  }
}
