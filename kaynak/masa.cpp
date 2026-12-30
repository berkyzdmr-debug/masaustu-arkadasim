// Masaüstünü yalnızca OKUR: "p" kipinde pencerelerin, "i" kipinde masaüstü simgelerinin yerini yazar. Hiçbir şeyi taşımaz.
// Tek istisna: "alt <pencere>" emriyle KENDİ pet penceremizi uygulamaların arkasına alır.
#define UNICODE
#define _UNICODE
#define _WIN32_WINNT 0x0A00
#include <windows.h>
#include <mmsystem.h>
#include <dwmapi.h>
#include <shlobj.h>
#include <exdisp.h>
#include <shlwapi.h>
#include <oleacc.h>
#include <string>
#include <cstdio>
#include <cwchar>
using std::string;
static DWORD benim=0;
static string S(long long v){return std::to_string(v);}
static string Hx(HRESULT h){char b[16];snprintf(b,16,"%08lX",(unsigned long)h);return b;}
static void Yaz(const string&s){string t=s+"\n";DWORD n,o=0;HANDLE h=GetStdHandle(STD_OUTPUT_HANDLE);while(o<t.size()){if(!WriteFile(h,t.data()+o,(DWORD)t.size()-o,&n,0))ExitProcess(0);o+=n;}}
static bool Sin(HWND h,const wchar_t*a){wchar_t c[128]=L"";GetClassNameW(h,c,128);return !wcscmp(c,a);}
static bool MasaMi(HWND h){for(int i=0;i<6&&h;i++){if(Sin(h,L"Progman")||Sin(h,L"WorkerW")||Sin(h,L"SHELLDLL_DefView")||Sin(h,L"SysListView32"))return true;h=GetAncestor(h,GA_PARENT);}return false;}
static int Acik(int x,int y){POINT p={x,y};HWND h=WindowFromPoint(p);DWORD q=0;GetWindowThreadProcessId(h,&q);return (q==benim||MasaMi(h))?2:1;}
/* ---- pencereler ---- */
struct Top{string s;int n;HWND on;bool tam;RECT tm;};
static BOOL CALLBACK Pen(HWND h,LPARAM l){Top&T=*(Top*)l;if(!IsWindowVisible(h)||IsIconic(h))return TRUE;DWORD q=0;GetWindowThreadProcessId(h,&q);if(q==benim)return TRUE;
 if(Sin(h,L"Progman")||Sin(h,L"WorkerW")||Sin(h,L"Shell_TrayWnd")||Sin(h,L"Shell_SecondaryTrayWnd"))return TRUE;LONG ex=GetWindowLongW(h,GWL_EXSTYLE),st=GetWindowLongW(h,GWL_STYLE);if(ex&(WS_EX_TOOLWINDOW|WS_EX_TRANSPARENT|WS_EX_NOACTIVATE))return TRUE;
 DWORD cl=0;DwmGetWindowAttribute(h,DWMWA_CLOAKED,&cl,sizeof cl);if(cl)return TRUE;RECT r;if(DwmGetWindowAttribute(h,DWMWA_EXTENDED_FRAME_BOUNDS,&r,sizeof r)!=S_OK&&!GetWindowRect(h,&r))return TRUE;if(r.right-r.left<60||r.bottom-r.top<40)return TRUE;
 MONITORINFO mi;mi.cbSize=sizeof mi;if(h==T.on&&GetMonitorInfoW(MonitorFromWindow(h,MONITOR_DEFAULTTONEAREST),&mi)){RECT&m=mi.rcMonitor;if(r.left<=m.left&&r.top<=m.top&&r.right>=m.right&&r.bottom>=m.bottom&&((st&WS_CAPTION)!=WS_CAPTION||!IsZoomed(h))){T.tam=true;T.tm=m;}}
 if(T.n++)T.s+=",";T.s+="["+S((long long)(intptr_t)h)+","+S(r.left)+","+S(r.top)+","+S(r.right)+","+S(r.bottom)+","+(IsZoomed(h)?"1":"0")+"]";return T.n<60;}
static int Onde(HWND h){if(!h)return 2;DWORD q=0;GetWindowThreadProcessId(h,&q);wchar_t c[128]=L"";GetClassNameW(h,c,128);if(q==benim||!wcscmp(c,L"Shell_TrayWnd")||!wcscmp(c,L"Shell_SecondaryTrayWnd")||!wcsncmp(c,L"NotifyIcon",10)||!wcsncmp(c,L"TopLevelWindowForOverflow",25)||!wcscmp(c,L"XamlExplorerHostIslandWindow")||!wcscmp(c,L"MultitaskingViewFrame")||!wcscmp(c,L"ForegroundStaging"))return 2;return (!wcscmp(c,L"Progman")||!wcscmp(c,L"WorkerW"))?1:0;}
static string Pencereler(){Top T;T.n=0;T.on=GetForegroundWindow();T.tam=false;T.tm=RECT{0,0,0,0};EnumWindows(Pen,(LPARAM)&T);return "{\"p\":["+T.s+"],\"tam\":"+(T.tam?"1":"0")+",\"on\":"+S(Onde(T.on))+",\"tr\":["+S(T.tm.left)+","+S(T.tm.top)+"]}";}
static DWORD WINAPI Emir(LPVOID){HANDLE h=GetStdHandle(STD_INPUT_HANDLE);string b;char c[256];DWORD n;while(ReadFile(h,c,256,&n,0)&&n){b.append(c,n);size_t i;while((i=b.find('\n'))!=string::npos){string s=b.substr(0,i);b.erase(0,i+1);long long v;if(sscanf(s.c_str(),"alt %lld",&v)==1){HWND w=(HWND)(intptr_t)v;DWORD q=0;GetWindowThreadProcessId(w,&q);if(q==benim)SetWindowPos(w,HWND_BOTTOM,0,0,0,0,SWP_NOMOVE|SWP_NOSIZE|SWP_NOACTIVATE);}}}return 0;}
/* ---- simgeler: 1) Gezgin'in kendi masaüstü görünümü  2) erişilebilirlik ---- */
static IFolderView*gor=0;static HWND gorH=0;static string hata,yontem;
template<class X>static void birak(X*&p){if(p){p->Release();p=0;}}
static bool Baglan(){IShellWindows*w=0;HRESULT h=CoCreateInstance(CLSID_ShellWindows,0,CLSCTX_ALL,IID_IShellWindows,(void**)&w);if(FAILED(h)){hata="sw-"+Hx(h);return false;}VARIANT a,e;VariantInit(&a);VariantInit(&e);a.vt=VT_I4;a.lVal=CSIDL_DESKTOP;long hw=0;IDispatch*d=0;h=w->FindWindowSW(&a,&e,SWC_DESKTOP,&hw,SWFO_NEEDDISPATCH,&d);birak(w);if(h!=S_OK||!d){hata="fw-"+Hx(h);return false;}
 IServiceProvider*sp=0;h=d->QueryInterface(IID_IServiceProvider,(void**)&sp);birak(d);if(FAILED(h)){hata="sp-"+Hx(h);return false;}IShellBrowser*b=0;h=sp->QueryService(SID_STopLevelBrowser,IID_IShellBrowser,(void**)&b);birak(sp);if(FAILED(h)||!b){hata="qs-"+Hx(h);return false;}IShellView*v=0;h=b->QueryActiveShellView(&v);birak(b);if(FAILED(h)||!v){hata="sv-"+Hx(h);return false;}v->GetWindow(&gorH);h=v->QueryInterface(IID_IFolderView,(void**)&gor);birak(v);if(FAILED(h)){hata="fv-"+Hx(h);return false;}return true;}
static string Gezgin(){if(!gor&&!Baglan())return "";int n=0;HRESULT h=gor->ItemCount(SVGIO_ALLVIEW,&n);if(FAILED(h)){hata="ic-"+Hx(h);birak(gor);return "";}string s;int k=0;for(int i=0;i<n&&i<400;i++){PITEMID_CHILD p=0;if(FAILED(gor->Item(i,&p))||!p)continue;POINT q;h=gor->GetItemPosition(p,&q);CoTaskMemFree(p);if(FAILED(h)){hata="ip-"+Hx(h);continue;}ClientToScreen(gorH,&q);if(k++)s+=",";s+="["+S(q.x)+","+S(q.y)+","+S(Acik(q.x+24,q.y+24))+",0]";}if(!k&&hata.empty())hata="bos"+S(n);return s;}
static HWND Liste(){const wchar_t*k[]={L"Progman",L"WorkerW"};for(auto s:k){HWND h=0;while((h=FindWindowExW(0,h,s,0))){HWND d=FindWindowExW(h,0,L"SHELLDLL_DefView",0);if(!d){HWND w=0;while(!d&&(w=FindWindowExW(h,w,L"WorkerW",0)))d=FindWindowExW(w,0,L"SHELLDLL_DefView",0);}if(d){HWND l=FindWindowExW(d,0,L"SysListView32",0);if(l)return l;}}}return 0;}
static string Erisim(HWND l){if(!l){hata+=" er-listeyok";return "";}IAccessible*a=0;HRESULT h=AccessibleObjectFromWindow(l,(DWORD)OBJID_CLIENT,IID_IAccessible,(void**)&a);if(FAILED(h)||!a){hata+=" er-"+Hx(h);return "";}long n=0;a->get_accChildCount(&n);string s;int k=0;for(long i=1;i<=n&&i<=400;i++){VARIANT v;VariantInit(&v);v.vt=VT_I4;v.lVal=i;long x,y,w,t;if(a->accLocation(&x,&y,&w,&t,v)!=S_OK||w<8||t<8||w>400)continue;if(k++)s+=",";s+="["+S(x)+","+S(y)+","+S(Acik(x+w/2,y+20))+","+S(w)+"]";}birak(a);if(!k)hata+=" er-bos"+S(n);return s;}
static string Simgeler(HWND zor){hata="";yontem="gz";string s=zor?"":Gezgin();if(s.empty()){yontem="er";s=Erisim(zor?zor:Liste());}else hata="";if(s.empty())yontem="";else hata="";return "{\"i\":["+s+"],\"y\":\""+yontem+"\",\"h\":\""+hata+"\"}";}
/* ---- fare: yeri, sol düğme, altındaki yer masaüstü ya da biz mi. Yalnız değişince yazar ---- */
/* 1 masaüstü ya da pet, 0 sıradan uygulama, 2 hep üstte duran başka pencere (menü, Başlat, görev çubuğu) */
static int Alt(POINT p){if(Acik(p.x,p.y)==2)return 1;HWND h=GetAncestor(WindowFromPoint(p),GA_ROOT);return h&&(GetWindowLongW(h,GWL_EXSTYLE)&WS_EX_TOPMOST)?2:0;}
static string Fare(){POINT p={0,0};GetCursorPos(&p);int t=GetSystemMetrics(SM_SWAPBUTTON)?VK_RBUTTON:VK_LBUTTON;bool b=(GetAsyncKeyState(t)&0x8000)!=0;return "{\"f\":["+S(p.x)+","+S(p.y)+","+(b?"1":"0")+","+S(Alt(p))+"]}";}
int WINAPI WinMain(HINSTANCE,HINSTANCE,LPSTR,int){int n=0;LPWSTR*a=CommandLineToArgvW(GetCommandLineW(),&n);benim=n>1?(DWORD)_wtol(a[1]):0;bool sim=n>2&&a[2][0]=='i',fareK=n>2&&a[2][0]=='f',tek=n>3;HWND zor=n>4?(HWND)(intptr_t)_wtoi64(a[4]):0;
 typedef BOOL(WINAPI*DF)(HANDLE);DF f=(DF)(void*)GetProcAddress(GetModuleHandleW(L"user32"),"SetProcessDpiAwarenessContext");if(!f||!f((HANDLE)-4))SetProcessDPIAware();SetErrorMode(SEM_FAILCRITICALERRORS|SEM_NOGPFAULTERRORBOX);HANDLE an=benim?OpenProcess(SYNCHRONIZE,FALSE,benim):0;
 if(fareK)timeBeginPeriod(5);if(sim)CoInitializeEx(0,COINIT_APARTMENTTHREADED);else if(benim&&!fareK)CreateThread(0,0,Emir,0,0,0);string son;for(;;){string y=fareK?Fare():sim?Simgeler(zor):Pencereler();if(y!=son){son=y;Yaz(y);}if(tek)return 0;DWORD b=fareK?12:sim?2500:200;if(an){if(WaitForSingleObject(an,b)==WAIT_OBJECT_0)return 0;}else Sleep(b);MSG m;while(PeekMessageW(&m,0,0,0,PM_REMOVE))DispatchMessageW(&m);}}
