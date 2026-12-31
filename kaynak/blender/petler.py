# Petlerin parçalarını Blender ile üretir: sanal ortamda "pip install bpy", sonra python petler.py [petler.blend]  ->  ../3b/model.js
# Eksenler uygulamanınki: x ileri, y yukarı, z yan. Küre topluluğu -> tek yüzey -> yumuşatma -> eşit aralıklı seyrek yüzey (renk noktalara yazıldığı için aralık eşit olmalı).
import bpy,sys,os,base64,array
from mathutils import Matrix,Vector
B=os.path.dirname(os.path.abspath(__file__));bpy.ops.wm.read_factory_settings(use_empty=True)
def kure(m,r,n=(40,24)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=n[0],ring_count=n[1]);o=bpy.context.object
    o.data.transform(Matrix.Translation(m)@Matrix.Diagonal((*r,1)));return o
def topla(ad,kureler,ara,ince=.8,yum=6):
    ns=[kure((x,y,z*s),r) for (x,y,z),r in kureler for s in ([1,-1] if z else [1])]
    bpy.ops.object.select_all(action='DESELECT')
    for o in ns:o.select_set(True)
    bpy.context.view_layer.objects.active=ns[0]
    if len(ns)>1:bpy.ops.object.join()
    o=bpy.context.object;o.name=ad
    m=o.modifiers.new('tek','REMESH');m.mode='VOXEL';m.voxel_size=ince
    m=o.modifiers.new('yum','SMOOTH');m.factor=.5;m.iterations=yum
    m=o.modifiers.new('seyrek','REMESH');m.mode='VOXEL';m.voxel_size=ara*(1.7 if 'pati' in ad else 1.38)
    m=o.modifiers.new('yum2','SMOOTH');m.factor=.4;m.iterations=2
    o.modifiers.new('ucgen','TRIANGULATE');return o
def kulak(ad,boy,en,egri=1.7,us=.8,kalin=3.6,oyuk=4,yuvarlak=0):
    k=kure((0,0,0),(1,1,1),(20,13));k.name=ad
    for v in k.data.vertices:
        x,y,z=v.co.x,v.co.z,-v.co.y;h=y*.5+.5;r=max(1e-6,(x*x+z*z)**.5);cx,cz=x/r,z/r
        w=en*(r if yuvarlak else (1-h**egri)**us*min(1,.72+h*2))
        X=-kalin*w/en*abs(cx) if cx<0 else (1.3-oyuk*(1-cz*cz)*(1-h)**.5*(h>.03))*w/en*abs(cx)
        v.co=Vector((X+1.2*(1-h),h*boy,cz*w))
    k.modifiers.new('ucgen','TRIANGULATE');return k
def dondur(o,m):o.data.transform(m);return o
KAFA=[((-1,1.5,0),(21,20,21.5)),((9,9,6),(10.5,9,10)),((7.5,1,9.5),(11,11.5,12))]
P={}
P['kedi']={'kafa':topla('kedi_kafa',KAFA+[((3,-6,13.5),(12.5,10.5,10.5)),((17,-8,3.9),(6.2,4.9,5.4)),((15.5,-12.2,0),(5.4,4,5.6)),((15.5,-1.5,0),(7,6.5,4.6))],2.15),
 'kal':topla('kedi_kal',[((0,0,0),(18.6,18,16.4)),((1.5,-6,9),(12,12.5,9))],2.3),'orta':topla('kedi_orta',[((0,0,0),(19,16.2,16)),((0,-3,0),(17,15,16.8))],2.6),
 'gog':topla('kedi_gog',[((0,0,0),(16.6,17.2,15.4)),((6,1,0),(12.5,13,11.5)),((1,-5,8.5),(10,11.5,8))],2.2),
 'pati':topla('kedi_pati',[((-.6,.3,0),(6.6,5,6)),((5.2,-.9,1.9),(3.6,3.3,2)),((4,-.9,5),(3.4,3.1,2))],1.15,.35,3),'kulak':kulak('kedi_kulak',18.5,10)}
P['tilki']={'kafa':topla('tilki_kafa',[((-1,1.5,0),(20.5,19.5,20.5)),((8,8,6),(10.5,9,10)),((7.5,1,9),(11,11.5,11.5)),((3,-7,14.5),(11,8.6,10.5)),((16,-7.2,0),(12.8,5.8,6.2)),((12,-5,0),(11,8,9)),((14,-10.5,0),(9,3.6,4.8))],2.15),
 'kal':topla('tilki_kal',[((0,0,0),(18,17,15.4)),((1.5,-6,8.6),(11.5,12,8.4))],2.3),'orta':topla('tilki_orta',[((0,0,0),(19,15.4,15)),((0,-2,0),(17,14.4,15.6))],2.6),
 'gog':topla('tilki_gog',[((0,0,0),(16.2,16.6,14.6)),((6.5,2.5,0),(12.5,13.5,11)),((1,-5,8),(9.5,11.5,7.4))],2.2),
 'pati':topla('tilki_pati',[((-.6,.2,0),(6.6,4.7,5.4)),((5.6,-.9,1.7),(3.6,3,1.8)),((4.4,-.9,4.5),(3.4,2.9,1.8))],1.15,.35,3),'kulak':kulak('tilki_kulak',25,9.6,1.45,.86)}
P['panda']={'kafa':topla('panda_kafa',[((-1,1,0),(21.5,20.5,22.5)),((8,8,6),(11,9.5,11)),((7.5,1,9.5),(11,11.5,12.4)),((2.5,-5.5,14),(13.5,11.5,11.5)),((16.6,-7.6,0),(7,5.8,8)),((14.5,-11.8,0),(6,4.4,6.4))],2.15),
 'kal':topla('panda_kal',[((0,0,0),(19.6,19,17.6)),((2,-6.5,9.4),(12.5,12.5,9.6))],2.3),'orta':topla('panda_orta',[((0,0,0),(19.4,17.2,17)),((1,-3.5,0),(17,15.6,18))],2.6),
 'gog':topla('panda_gog',[((0,0,0),(17.6,18,16.4)),((5,-1,0),(13,13.5,12.8)),((1,-5,9.2),(10.5,12,8.6))],2.2),
 'pati':topla('panda_pati',[((-.6,.5,0),(7,5.4,6.6)),((5,-.9,2.1),(3.8,3.5,2.3)),((3.8,-.9,5.5),(3.6,3.3,2.2))],1.2,.35,3),
 'kulak':dondur(kulak('panda_kulak',17.4,9.2,kalin=4.4,oyuk=5,yuvarlak=1),Matrix.Translation((0,-8.7,0)))}
P['keci']={'kafa':topla('keci_kafa',[((-1,1,0),(20.5,19.5,20.5)),((8,8,6),(10.5,9,10)),((7.5,1,9.2),(11,11.5,11.6)),((2,-5.5,12),(12,10,10)),((16,-7.4,0),(8,6.4,7.4)),((13.5,-11.5,0),(7.4,4.6,6)),
   ((3,17,0),(9,7,9)),((-3,17.5,7.5),(8,6.6,8)),((-10,15,0),(9,7.2,9)),((8.5,14.5,5.4),(6.4,5.4,6.4))],2.15),
 'kal':topla('keci_kal',[((0,0,0),(18.6,18,17)),((-5,7,8),(9,8,8)),((3,-7,9),(11,11,8.6)),((-10,-2,7),(8,8,8))],2.3),'orta':topla('keci_orta',[((0,0,0),(19,16.2,16.2)),((-5,8,6),(8,8,8)),((6,7,7),(8,8,8)),((0,-6,8),(10,9,8.6))],2.5),
 'gog':topla('keci_gog',[((0,0,0),(17,17,15.6)),((8,4,5),(8.4,8.6,8)),((9,-5,0),(8.4,9,9)),((0,8,6),(8.6,8,8)),((1,-6,8.6),(10,11,7.6))],2.2),
 'kulak':dondur(kulak('keci_kulak',27,7.4,2.6,.62,3.4,4.4),Matrix.Rotation(1.5708,4,'X')@Matrix.Translation((0,-13.5,0)))}
P['ejder']={'kafa':topla('ejder_kafa',[((-1,1,0),(20.5,19.5,20)),((8,1.5,9),(11,11.5,11)),((9,11.5,8.5),(9.5,5.6,6.6)),((3,-7.5,12),(11.5,8.4,8.4)),((16,-7.6,0),(11,7.4,12)),((22.4,-4.6,4),(4.2,3.6,3.6))],2),
 'kal':topla('ejder_kal',[((0,0,0),(18.6,17,16)),((1.5,-6,9),(12,12,8.8))],2.3),'orta':topla('ejder_orta',[((0,0,0),(19,16,15.6)),((0,-3,0),(17,14.6,16.4))],2.6),
 'gog':topla('ejder_gog',[((0,0,0),(16.4,16.6,14.8)),((6,2,0),(12.4,12.6,11.4)),((1,-5,8.4),(10,11.5,7.8))],2.2),
 'pati':topla('ejder_pati',[((0,.4,0),(7,5,6.2)),((6,-.9,.01),(3.6,3,2)),((5.4,-.9,3.6),(3.6,3,2))],1.2,.35,3)}
dg=bpy.context.evaluated_depsgraph_get();cik=[]
for tur,pr in P.items():
    ic=[];top=0
    for ad,o in pr.items():
        m=o.evaluated_get(dg).to_mesh();vs=[tuple(v.co) for v in m.vertices];ix=[i for p in m.polygons for i in p.vertices]
        if sum(Vector(vs[ix[i]]).dot(Vector(vs[ix[i+1]]).cross(Vector(vs[ix[i+2]]))) for i in range(0,len(ix),3))<0:ix=[ix[i+j] for i in range(0,len(ix),3) for j in(0,2,1)]
        b=lambda t,l:base64.b64encode(array.array(t,l).tobytes()).decode();top+=len(ix)//3
        ic.append(f"{ad}:['{b('h',[round(c*500) for v in vs for c in v])}','{b('H',ix)}']");print(tur,ad,len(ix)//3,[round(max(v[i] for v in vs),1) for i in range(3)])
    cik.append(tur+':{'+',\n'.join(ic)+'}')
open(B+'/../3b/model.js','w').write('/* ÜRETİLİR: kaynak/blender/petler.py. Parça: [nokta x500 int16, üçgen uint16] */\nexport default{'+',\n'.join(cik)+'}\n')
if len(sys.argv)>1:bpy.ops.wm.save_as_mainfile(filepath=sys.argv[1])
