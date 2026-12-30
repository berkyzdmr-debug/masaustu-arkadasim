// Masaüstünü yalnızca OKUR: pencerelerin ve simgelerin yeri. Hiçbir şeyi taşımaz, değiştirmez.
using System;using System.Collections.Generic;using System.Runtime.InteropServices;using System.Text;using System.Threading;using System.Globalization;
static class Masa{
 [StructLayout(LayoutKind.Sequential)]struct R{public int l,t,r,b;}
 [StructLayout(LayoutKind.Sequential)]struct P{public int x,y;public P(int a,int c){x=a;y=c;}}
 [StructLayout(LayoutKind.Sequential)]struct MI{public int n;public R m,w;public uint f;}
 [DllImport("user32")]static extern IntPtr MonitorFromWindow(IntPtr h,uint f);
 [DllImport("user32")]static extern bool GetMonitorInfo(IntPtr h,ref MI m);
 delegate bool EP(IntPtr h,IntPtr l);
 [DllImport("user32")]static extern bool EnumWindows(EP p,IntPtr l);
 [DllImport("user32")]static extern bool IsWindowVisible(IntPtr h);
 [DllImport("user32")]static extern bool IsIconic(IntPtr h);
 [DllImport("user32")]static extern bool IsZoomed(IntPtr h);
 [DllImport("user32")]static extern bool GetWindowRect(IntPtr h,out R r);
 [DllImport("user32")]static extern int GetWindowLong(IntPtr h,int i);
 [DllImport("user32",CharSet=CharSet.Unicode)]static extern int GetClassName(IntPtr h,StringBuilder s,int n);
 [DllImport("user32")]static extern uint GetWindowThreadProcessId(IntPtr h,out uint p);
 [DllImport("user32")]static extern IntPtr GetForegroundWindow();
 [DllImport("user32")]static extern IntPtr WindowFromPoint(P p);
 [DllImport("user32")]static extern IntPtr GetAncestor(IntPtr h,uint f);
 [DllImport("user32")]static extern bool ClientToScreen(IntPtr h,ref P p);
 [DllImport("user32")]static extern bool SetProcessDPIAware();
 [DllImport("user32")]static extern bool SetProcessDpiAwarenessContext(IntPtr c);
 [DllImport("user32")]static extern int GetSystemMetrics(int i);
 [DllImport("dwmapi")]static extern int DwmGetWindowAttribute(IntPtr h,int a,out R r,int n);
 [DllImport("dwmapi")]static extern int DwmGetWindowAttribute(IntPtr h,int a,out int r,int n);
 [ComImport,Guid("6D5140C1-7436-11CE-8034-00AA006009FA"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]interface ISP{[PreserveSig]int QueryService(ref Guid s,ref Guid r,[MarshalAs(UnmanagedType.IUnknown)]out object o);}
 [ComImport,Guid("000214E2-0000-0000-C000-000000000046"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]interface IShellBrowser{void GetWindow(out IntPtr h);void ContextSensitiveHelp(bool b);void InsertMenusSB(IntPtr a,IntPtr b);void SetMenuSB(IntPtr a,IntPtr b,IntPtr c);void RemoveMenusSB(IntPtr a);void SetStatusTextSB(IntPtr a);void EnableModelessSB(bool b);void TranslateAcceleratorSB(IntPtr a,ushort b);void BrowseObject(IntPtr a,uint b);void GetViewStateStream(uint a,out IntPtr b);void GetControlWindow(uint a,out IntPtr b);void SendControlMsg(uint a,uint b,IntPtr c,IntPtr d,out IntPtr e);[PreserveSig]int QueryActiveShellView([MarshalAs(UnmanagedType.IUnknown)]out object v);}
 [ComImport,Guid("00000114-0000-0000-C000-000000000046"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]interface IOleWindow{void GetWindow(out IntPtr h);void ContextSensitiveHelp(bool b);}
 [ComImport,Guid("CDE725B0-CCC9-4519-917E-325D72FAB4CE"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]interface IFolderView{void GetCurrentViewMode(out uint m);void SetCurrentViewMode(uint m);void GetFolder(ref Guid r,out IntPtr p);void Item(int i,out IntPtr pidl);void ItemCount(uint f,out int n);void Items(uint f,ref Guid r,out IntPtr p);void GetSelectionMarkedItem(out int i);void GetFocusedItem(out int i);void GetItemPosition(IntPtr pidl,out P p);void GetSpacing(ref P p);void GetDefaultSpacing(out P p);[PreserveSig]int GetAutoArrange();}
 static string Sinif(IntPtr h){var s=new StringBuilder(128);GetClassName(h,s,128);return s.ToString();}
 static bool MasaMi(IntPtr h){for(int i=0;i<6&&h!=IntPtr.Zero;i++){string c=Sinif(h);if(c=="Progman"||c=="WorkerW"||c=="SHELLDLL_DefView"||c=="SysListView32")return true;h=GetAncestor(h,1);}return false;}
 static IFolderView gorunum;static IntPtr gorHwnd;
 static bool Baglan(){try{Type t=Type.GetTypeFromCLSID(new Guid("9BA05972-F6A8-11CF-A442-00A0C90A8F39"));object sw=Activator.CreateInstance(t);object[] a={0,Type.Missing,8,0,1};var pm=new System.Reflection.ParameterModifier(5);pm[3]=true;a[1]=null;object d=t.InvokeMember("FindWindowSW",System.Reflection.BindingFlags.InvokeMethod,null,sw,a,new[]{pm},null,null);if(d==null)return false;
   Guid s=new Guid("4C96BE40-915C-11CF-99D3-00AA004AE837"),r=new Guid("000214E2-0000-0000-C000-000000000046");object b;if(((ISP)d).QueryService(ref s,ref r,out b)!=0||b==null)return false;object v;if(((IShellBrowser)b).QueryActiveShellView(out v)!=0||v==null)return false;gorunum=(IFolderView)v;((IOleWindow)v).GetWindow(out gorHwnd);return true;}catch(Exception e){Exception q=e.InnerException??e;hata="kv-"+q.GetType().Name+"-"+Marshal.GetHRForException(q).ToString("X");gorunum=null;return false;}}
 static string hata="";static long sonIkon=-1;static string ikonlar="[]";static int bagSay=0;
 static void Ikonlar(){long n=Environment.TickCount;if(sonIkon>=0&&n-sonIkon<2500&&n>=sonIkon)return;sonIkon=n;hata="";if(zorla!=IntPtr.Zero){Erisim();return;}if(gorunum==null&&(bagSay++%8!=0||!Baglan())){Erisim();return;}
  try{int c;gorunum.ItemCount(2,out c);P sp=new P(0,0);gorunum.GetSpacing(ref sp);uint m;gorunum.GetCurrentViewMode(out m);P o=new P(0,0);ClientToScreen(gorHwnd,ref o);var s=new StringBuilder("[");int say=0;for(int i=0;i<c&&i<400;i++){IntPtr p;gorunum.Item(i,out p);if(p==IntPtr.Zero)continue;P q;gorunum.GetItemPosition(p,out q);Marshal.FreeCoTaskMem(p);if(say++>0)s.Append(',');int X=o.x+q.x,Y=o.y+q.y;s.Append('[').Append(X).Append(',').Append(Y).Append(',').Append(Acik(X+24,Y+24)).Append(",0]");}s.Append(']');if(say==0){hata="kv-bos";Erisim();return;}ikonlar=s.ToString();bosluk=sp;hata="";yontem="kv";}catch(Exception e){hata="kv-"+e.GetType().Name;gorunum=null;Erisim();}}
 static int Acik(int x,int y){IntPtr h=WindowFromPoint(new P(x,y));uint q;GetWindowThreadProcessId(h,out q);return q==benim||MasaMi(h)?2:1;}
 static string yontem="";
 /* ikinci yöntem: ekran okuyucuların kullandığı erişilebilirlik arayüzü */
 [ComImport,Guid("618736E0-3C3D-11CF-810C-00AA00389B71"),InterfaceType(ComInterfaceType.InterfaceIsDual)]interface IAcc{
  [return:MarshalAs(UnmanagedType.IDispatch)]object accParent();int accChildCount();[return:MarshalAs(UnmanagedType.IDispatch)]object accChild(object c);string accName(object c);string accValue(object c);string accDescription(object c);object accRole(object c);object accState(object c);string accHelp(object c);int accHelpTopic(out string f,object c);string accKeyboardShortcut(object c);object accFocus();object accSelection();string accDefaultAction(object c);void accSelect(int f,object c);[PreserveSig]int accLocation(out int l,out int t,out int w,out int h,object c);}
 [DllImport("oleacc")]static extern int AccessibleObjectFromWindow(IntPtr h,uint id,ref Guid r,[MarshalAs(UnmanagedType.Interface)]out IAcc a);
 [DllImport("user32",CharSet=CharSet.Unicode)]static extern IntPtr FindWindowEx(IntPtr p,IntPtr a,string c,string t);
 static IntPtr Liste(){IntPtr u=IntPtr.Zero;foreach(string s in new[]{"Progman","WorkerW"}){IntPtr h=IntPtr.Zero;while((h=FindWindowEx(IntPtr.Zero,h,s,null))!=IntPtr.Zero){IntPtr d=FindWindowEx(h,IntPtr.Zero,"SHELLDLL_DefView",null);if(d!=IntPtr.Zero){u=FindWindowEx(d,IntPtr.Zero,"SysListView32",null);if(u!=IntPtr.Zero)return u;}}}return u;}
 static IntPtr zorla;
 static void Erisim(){try{IntPtr l=zorla!=IntPtr.Zero?zorla:Liste();if(l==IntPtr.Zero){ikonlar="[]";hata+=" er-listeyok";return;}Guid g=new Guid("618736E0-3C3D-11CF-810C-00AA00389B71");IAcc a;int k=AccessibleObjectFromWindow(l,0xFFFFFFFC,ref g,out a);if(k!=0||a==null){ikonlar="[]";hata+=" er-"+k.ToString("X");Uia(l);return;}int n=a.accChildCount(),say=0;var s=new StringBuilder("[");for(int i=1;i<=n&&i<=400;i++){int x,y,w,h;if(a.accLocation(out x,out y,out w,out h,i)!=0||w<8||h<8||w>400)continue;if(say++>0)s.Append(',');s.Append('[').Append(x).Append(',').Append(y).Append(',').Append(Acik(x+w/2,y+20)).Append(',').Append(w).Append(']');}s.Append(']');ikonlar=s.ToString();Marshal.ReleaseComObject(a);if(say>0){yontem="er";hata="";}else{hata+=" er-bos"+n;Uia(l);}}catch(Exception e){ikonlar="[]";hata+=" er-"+e.GetType().Name;IntPtr l=Liste();if(l!=IntPtr.Zero)Uia(l);}}
 /* üçüncü yöntem: Windows'un UI Automation kitaplığı */
 static void Uia(IntPtr l){try{const string v=", Version=4.0.0.0, Culture=neutral, PublicKeyToken=31bf3856ad364e35";var A=System.Reflection.Assembly.Load("UIAutomationClient"+v);var B=System.Reflection.Assembly.Load("UIAutomationTypes"+v);Type ae=A.GetType("System.Windows.Automation.AutomationElement"),ts=B.GetType("System.Windows.Automation.TreeScope"),cn=A.GetType("System.Windows.Automation.Condition");
   object e=ae.GetMethod("FromHandle").Invoke(null,new object[]{l}),co=cn.GetField("TrueCondition").GetValue(null);var hep=(System.Collections.IEnumerable)ae.GetMethod("FindAll").Invoke(e,new[]{Enum.ToObject(ts,2),co});var s=new StringBuilder("[");int say=0;
   foreach(object o in hep){object cur=ae.GetProperty("Current").GetValue(o,null),r=cur.GetType().GetProperty("BoundingRectangle").GetValue(cur,null);Type t=r.GetType();double x=(double)t.GetProperty("X").GetValue(r,null),y=(double)t.GetProperty("Y").GetValue(r,null),w=(double)t.GetProperty("Width").GetValue(r,null);if(!(w>8&&w<400)||say>=400)continue;if(say++>0)s.Append(',');s.Append('[').Append((int)x).Append(',').Append((int)y).Append(',').Append(Acik((int)(x+w/2),(int)y+20)).Append(',').Append((int)w).Append(']');}
   s.Append(']');if(say>0){ikonlar=s.ToString();yontem="ua";hata="";}else hata+=" ua-bos";}catch(Exception e){Exception q=e.InnerException??e;hata+=" ua-"+q.GetType().Name;}}
 /* öndeki pencere: 1 masaüstü, 0 uygulama, 2 görev çubuğu ya da biz */
 static int Onde(IntPtr h,uint ben){if(h==IntPtr.Zero)return 2;uint q;GetWindowThreadProcessId(h,out q);string c=Sinif(h);if(q==ben||c=="Shell_TrayWnd"||c=="Shell_SecondaryTrayWnd"||c.StartsWith("NotifyIcon")||c.StartsWith("TopLevelWindowForOverflow")||c=="XamlExplorerHostIslandWindow"||c=="MultitaskingViewFrame"||c=="ForegroundStaging")return 2;return c=="Progman"||c=="WorkerW"?1:0;}
 [DllImport("user32")]static extern bool SetWindowPos(IntPtr h,IntPtr a,int x,int y,int w,int t,uint f);
 /* yalnız kendi pet penceremizi uygulamaların arkasına alır */
 static void Emir(){try{string s;while((s=Console.In.ReadLine())!=null){string[] k=s.Split(' ');long v;if(k.Length==2&&k[0]=="alt"&&long.TryParse(k[1],out v)){uint q;GetWindowThreadProcessId(new IntPtr(v),out q);if(q==benim)SetWindowPos(new IntPtr(v),new IntPtr(1),0,0,0,0,0x0013);}}}catch{}}static uint benim;
 static P bosluk;
 static string Topla(uint ben){var s=new StringBuilder();int n=0;IntPtr on=GetForegroundWindow();bool tam=false;R tm=new R();s.Append("{\"p\":[");
  EnumWindows((h,l)=>{try{if(!IsWindowVisible(h)||IsIconic(h))return true;uint pid;GetWindowThreadProcessId(h,out pid);if(pid==ben)return true;string c=Sinif(h);if(c=="Progman"||c=="WorkerW"||c=="Shell_TrayWnd"||c=="Shell_SecondaryTrayWnd")return true;int ex=GetWindowLong(h,-20),st=GetWindowLong(h,-16);if((ex&0x80)!=0||(ex&0x20)!=0||(ex&0x08000000)!=0)return true;int cl=0;try{DwmGetWindowAttribute(h,14,out cl,4);}catch{}if(cl!=0)return true;R r;bool ok=false;try{ok=DwmGetWindowAttribute(h,9,out r,16)==0;}catch{r=new R();}if(!ok&&!GetWindowRect(h,out r))return true;if(r.r-r.l<60||r.b-r.t<40)return true;MI mi=new MI();mi.n=Marshal.SizeOf(typeof(MI));GetMonitorInfo(MonitorFromWindow(h,2),ref mi);if(h==on&&r.l<=mi.m.l&&r.t<=mi.m.t&&r.r>=mi.m.r&&r.b>=mi.m.b&&((st&0x00C00000)!=0x00C00000||!IsZoomed(h))){tam=true;tm=mi.m;}if(n++>0)s.Append(',');s.Append('[').Append(h.ToInt64()).Append(',').Append(r.l).Append(',').Append(r.t).Append(',').Append(r.r).Append(',').Append(r.b).Append(',').Append(IsZoomed(h)?1:0).Append(']');}catch{}return n<60;},IntPtr.Zero);
  Ikonlar();s.Append("],\"i\":").Append(ikonlar).Append(",\"b\":[").Append(bosluk.x).Append(',').Append(bosluk.y).Append("],\"tam\":").Append(tam?1:0).Append(",\"on\":").Append(Onde(on,ben)).Append(",\"tr\":[").Append(tm.l).Append(',').Append(tm.t).Append(']').Append(",\"y\":\"").Append(yontem).Append("\",\"h\":\"").Append(hata).Append("\"}");return s.ToString();}
 [STAThread]static void Main(string[] a){try{if(!SetProcessDpiAwarenessContext(new IntPtr(-4)))SetProcessDPIAware();}catch{try{SetProcessDPIAware();}catch{}}
  uint ben=0;if(a.Length>0)uint.TryParse(a[0],out ben);benim=ben;if(ben!=0){var em=new Thread(Emir);em.IsBackground=true;em.Start();}string son="";int tek=a.Length>1?1:0;if(a.Length>2)zorla=new IntPtr(long.Parse(a[2]));while(true){string y="{}";try{y=Topla(ben);}catch(Exception e){y="{\"h\":\""+e.GetType().Name+"\"}";}
   if(y!=son||tek==1){son=y;try{Console.Out.WriteLine(y);Console.Out.Flush();}catch{return;}}if(tek==1)return;
   if(ben!=0){try{System.Diagnostics.Process.GetProcessById((int)ben);}catch{return;}}Thread.Sleep(200);}}
}
