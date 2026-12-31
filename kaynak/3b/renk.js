/* ================= RENK VE CİNSLER ================= her türün ilk kaydı kendi rengi. des(parça,x,y,z): 3B modelde bölgeye özel renk, null ise olağan renk */
const rlek=(x,y,z)=>Math.sin(x*.2+1.3)+Math.sin(z*.26+x*.11)+Math.sin(y*.22+z*.13+2),RSY=[50,46,54],RBZ=[250,247,241];
const RENK={
kedi:{ilk:{ad:'Turuncu tekir'},
 gri:{ad:'Gri tekir',Y:'#bdbab4',G:'#7d7a77',cizgi:'#6a6664',B:'#e07a5a',iris:['#c5cf5a','#5f7a2c']},
 kahve:{ad:'Kahve tekir',Y:'#b48f63',G:'#6b4c33',cizgi:'#54392a',B:'#4f9a77',iris:['#d9b24a','#7d5a1c']},
 siyah:{ad:'Siyah',Y:'#34303a',G:'#26232b',koyu:1,B:'#d8484a',ic:'#7a5a62',iris:['#e8d24a','#8f7a1c'],des:()=>RSY},
 beyaz:{ad:'Van kedisi',Y:'#fbf8f2',G:'#d9d2c6',B:'#4f8fa8',ic:'#ffc9c4',iris:['#7cc3ee','#2f6fa8'],iris2:['#e8ab42','#93591a'],des:(p,x,y,z)=>p==='kuyruk'?(x>.2?[222,142,72]:RBZ):p==='kafa'?(y>9&&Math.abs(z)>4&&x<13?[222,142,72]:RBZ):p==='kulak'?(z?[222,142,72]:null):RBZ},
 ragnar:{ad:'Ragnar',model:'ragnar',kas:'#cdbfb2',Y:'#fdfbf8',G:'#dcd6cf',B:'#2f7f80',ic:'#f0b4ae',iris:['#c3cdec','#7d8cc0'],iris2:['#d9992a','#8a5410'],des:(p,x,y,z)=>p==='kulak'&&!z?null:[252,250,246]},
 siyam:{ad:'Siyam',Y:'#f0e4d0',G:'#5a4038',koyu:1,B:'#c0486a',ic:'#8a625a',iris:['#79c0f0','#2a62b0'],des:(p,x,y,z)=>{const K=[92,68,60],C=[242,230,210];if(p==='kafa'){const d=Math.hypot(z/15,(y+2)/14);return x>3&&d<1?K:x>0&&d<1.18?[160,128,110]:C}if(p==='bacak')return x>.62?K:C;return p==='govde'?(y<-10?[250,242,228]:C):p==='kulak'?(z?K:null):K}},
 ucrenk:{ad:'Üç renkli',Y:'#fbf6ee',G:'#d9cdbd',B:'#7a62b8',iris:['#a7c957','#4b7a2c'],des:(p,x,y,z)=>{if(p==='kulak')return z?(z>0?[224,140,66]:RSY):null;if(p==='kuyruk')return x>.7?RSY:x>.35?[224,140,66]:RBZ;if(p==='kafa')return y>3&&z>3.5&&x<16?[224,140,66]:y>3&&z<-3.5&&x<16?RSY:RBZ;if(p==='govde'){const n=rlek(x,y,z);return y<-9?RBZ:n>.85?[224,140,66]:n<-.75?RSY:RBZ}return RBZ}},
 smokin:{ad:'Smokin',Y:'#36323c',G:'#26232b',koyu:1,B:'#e0b64a',ic:'#a8747a',iris:['#a7d957','#4b7a2c'],des:(p,x,y,z)=>p==='burun'||p==='ayak'?RBZ:p==='yanak'?RBZ:p==='bacak'?(x>.72?RBZ:RSY):p==='govde'?(x>12&&y<3&&Math.abs(z)<10||y<-13?RBZ:RSY):p==='kafa'?(x>11&&y<-3||x>14&&Math.abs(z)<2.6&&y<9?RBZ:RSY):p==='kuyruk'?(x>.88?RBZ:RSY):p==='kulak'?(z?RSY:null):RSY},
 mavi:{ad:'Mavi Rus',Y:'#8b98ab',G:'#6f7b8f',B:'#e8a04a',ic:'#c79aa2',iris:['#7fd08a','#2f7a4a'],des:(p,x,y,z)=>p==='kulak'&&!z?null:p==='burun'?[158,170,188]:[139,152,171]}},
tilki:{ilk:{ad:'Kızıl'},
 kar:{ad:'Kar tilkisi',Y:'#f6f8fb',G:'#d3dbe6',T:'#e3e9f1',B:'#4a86c8',ic:'#e9c3c4',mask:'#ffffff',iris:['#8fc4ea','#33689c']},
 gumus:{ad:'Gümüş tilki',Y:'#565a66',G:'#33363f',T:'#25262e',B:'#d8654a',ic:'#2a2b33',mask:'#d8dce4',koyu:1,iris:['#e8c25a','#8a6418']},
 fenek:{ad:'Çöl tilkisi',Y:'#efcf98',G:'#cfa566',T:'#e3bf86',B:'#3f9a9a',ic:'#f3b9a4',mask:'#fff8ea',iris:['#8a5a34','#3f2414']},
 kara:{ad:'Kara tilki',Y:'#3a363f',G:'#26232b',T:'#201d25',B:'#f0b23e',ic:'#6a4a50',mask:'#4c4751',koyu:1,iris:['#f09a3a','#8f4a14'],des:(p,x,y,z)=>p==='kuyruk'&&x>.8?RBZ:null}},
keci:{ilk:{ad:'Beyaz'},
 gri:{ad:'Gri',Y:'#aeb2b8',G:'#83878f',B:'#d8574a',burun:'#d9d5d2'},
 siyah:{ad:'Siyah',Y:'#3a363f',G:'#26232b',koyu:1,B:'#e8b23e',ic:'#8a646a',burun:'#6d6066',boynuz:['#8d8078','#554a46']},
 kahve:{ad:'Kahverengi',Y:'#9c6c45',G:'#6f4a2e',B:'#4f9a77',ic:'#d9a08c',burun:'#e9cfb4'},
 krem:{ad:'Krem',Y:'#f0d6a8',G:'#cfae78',B:'#5a86c0',burun:'#fff0dc'},
 alaca:{ad:'Alaca',Y:'#fbf6ec',G:'#d9cdbb',B:'#3f8f77',des:(p,x,y,z)=>p==='kulak'?(z?[128,86,56]:null):p==='govde'?(rlek(x+6,y,z)>.55?[128,86,56]:null):p==='kafa'?(z>4&&y>-6&&x<17?[128,86,56]:null):p==='bacak'?(x<.4?[128,86,56]:null):null}},
panda:{ilk:{ad:'Siyah beyaz'},
 kizil:{ad:'Kırmızı panda',Y:'#c8562c',G:'#8f3718',T:'#3a2522',B:'#4f9a77',kara:null,kuyruk:1,ic:'#4a2c28',iris:['#8a5230','#33190f'],YY:'#cfa48e',YG:'#a87c68',des:(p,x,y,z)=>{const K=[62,40,38],R=[200,88,46],a=Math.abs(z);if(p==='kulak')return z?RBZ:null;if(p==='bacak'||p==='ayak')return K;if(p==='burun'||p==='yanak')return RBZ;if(p==='kuyruk')return Math.sin(x*27)>.1?R:[238,178,122];if(p==='govde')return y<-4+x*.1?K:R;return x>4&&y<-7?RBZ:x>6&&a>13&&y<3?RBZ:x>8&&y>7&&y<14&&a>4&&a<13?RBZ:x>8&&a>5&&a<13&&y<-1&&y>-8?[150,58,28]:R}},
 kahve:{ad:'Kahverengi panda',Y:'#f2e6d4',G:'#d6c4aa',T:'#7a5238',kara:'#7d563b',B:'#3f8fa0',ic:'#a57b5e'},
 seker:{ad:'Şeker panda',Y:'#fff2f5',G:'#f0ccd6',T:'#b8688c',kara:'#c0789a',B:'#6fa8dc',ic:'#e0a3bd',iris:['#8a5aa8','#3f2458']}},
ejder:{ilk:{ad:'Yeşil'},
 kizil:{ad:'Kızıl',Y:'#dc5648',G:'#9a2c2c',T:'#8f2a2a',B:'#f0c04a',kz:['#ffc766','#d9641f'],kem:['#c2413a','#8a2424'],dk:['#ffd07a','#e08a2a'],ic:'#ffd9a0',iris:['#ffe05a','#c9781f']},
 mavi:{ad:'Mavi',Y:'#4d92e6',G:'#2a5ca8',T:'#264f94',B:'#f08a5a',kz:['#a6e6ff','#3f74d6'],kem:['#3f78cc','#28508f'],dk:['#c8f2ff','#5aa8e8'],ic:'#c0ecff',iris:['#8ff0ff','#1f7fb0']},
 mor:{ad:'Mor',Y:'#9b70e2',G:'#5f3fa3',T:'#56388f',B:'#6fcfa8',kz:['#ffb8ea','#8f45c4'],kem:['#7f55c8','#573791'],dk:['#ffd0f2','#c878dc'],ic:'#ffd0f0',iris:['#ffb0f0','#9a2f9a']},
 altin:{ad:'Altın',Y:'#eebc42',G:'#a8741a',T:'#9a6a1a',B:'#c8455a',kz:['#fff2b8','#d9822a'],kem:['#d09a2c','#94681a'],dk:['#fff6cf','#e8a83a'],ic:'#fff0c0',iris:['#7fe0c0','#1f7a6a']},
 siyah:{ad:'Gece',Y:'#464957',G:'#262834',T:'#23252f',B:'#8a6fe0',koyu:1,kz:['#ff7a55','#8a2038'],kem:['#363946','#1f212a'],dk:['#ff9a6a','#c8402f'],kr:'#a59db0',ic:'#ff9a7a',iris:['#ff8a3a','#a82a14']},
 buz:{ad:'Buz',Y:'#d6eefa',G:'#8fb8d6',T:'#7aa6c8',B:'#5a78d0',kz:['#ffffff','#8ac4ea'],kem:['#b0d4ea','#7aa8c8'],dk:['#ffffff','#a8d8f4'],kr:'#ffffff',ic:'#ffffff',iris:['#a0e8ff','#3a8ac0']}}
};
const TEMEL={};for(const k in TUR)TEMEL[k]={...TUR[k]};
function renkKur(tur,id){const r=(RENK[tur]||{})[id]?id:'ilk';if((TUR[tur].rid||'ilk')===r)return false;const n={...TEMEL[tur],...(r==='ilk'?{}:RENK[tur][r]),ad:TEMEL[tur].ad,rid:r};if(r!=='ilk'&&!RENK[tur][r].YY){const c=(h,q)=>'#'+kar(hx(h),[226,221,212],q).map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');n.YY=c(n.Y,.5);n.YG=c(n.G,.45)}if(n.kara===null)delete n.kara;TUR[tur]=n;if(tur==='panda')KUY.panda=n.kuyruk?{...KUY.tilki}:{n:0};if(tur===TR){B.kuy=[]}return true}
