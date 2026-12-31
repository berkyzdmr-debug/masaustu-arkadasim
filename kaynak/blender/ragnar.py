# Ragnar'ın parçalarını Blender ile üretir: sanal ortamda "pip install bpy", sonra python ragnar.py  ->  ../3b/model_ragnar.js ve (istenirse) ragnar.blend
# Eksenler uygulamanınki: x ileri, y yukarı, z yan. Her parça küre topluluğu -> tek yüzey -> yumuşatma -> üçgen azaltma.
import bpy,sys,os,base64,array
from mathutils import Matrix,Vector
B=os.path.dirname(os.path.abspath(__file__));bpy.ops.wm.read_factory_settings(use_empty=True)
def topla(ad,kureler,voksel,ucgen,yum=6):
    nesne=[]
    for (x,y,z),(a,b,c) in kureler:
        for s in ([1,-1] if z else [1]):
            bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=28);o=bpy.context.object
            o.data.transform(Matrix.Translation((x,y,z*s))@Matrix.Diagonal((a,b,c,1)));nesne.append(o)
    return bitir(ad,nesne,voksel,ucgen,yum)
def bitir(ad,nesne,voksel,ucgen,yum):
    bpy.ops.object.select_all(action='DESELECT')
    for o in nesne:o.select_set(True)
    bpy.context.view_layer.objects.active=nesne[0]
    if len(nesne)>1:bpy.ops.object.join()
    o=bpy.context.object;o.name=ad
    if voksel:
        m=o.modifiers.new('tek','REMESH');m.mode='VOXEL';m.voxel_size=voksel
        m=o.modifiers.new('yum','SMOOTH');m.factor=.5;m.iterations=yum
    m=o.modifiers.new('ucgen','TRIANGULATE')
    n=len(o.evaluated_get(bpy.context.evaluated_depsgraph_get()).data.polygons)
    if n>ucgen:
        m=o.modifiers.new('az','DECIMATE');m.ratio=ucgen/n;m.use_symmetry=True;m.symmetry_axis='Z';m.use_collapse_triangulate=True
    return o
P={}
P['kafa']=topla('kafa',[((-1,1.5,0),(21,20,21.5)),((3,-6,13.5),(12.5,10.5,10.5)),((17,-8,3.9),(6,4.9,5.4)),((15.5,-12.2,0),(5.4,4,5.6)),((15.5,-1.5,0),(7,6.5,4.6)),((9,9,6),(10.5,9,10)),((7.5,1,9.5),(11,11.5,12))],.8,2100)
P['kal']=topla('kal',[((0,0,0),(18.6,18,16.4)),((1.5,-6,9),(12,12.5,9))],1,1300,8)
P['orta']=topla('orta',[((0,0,0),(19,16.2,16)),((0,-3,0),(17,15,16.8))],1.2,800,4)
P['gog']=topla('gog',[((0,0,0),(16.6,17.2,15.4)),((6,1,0),(12.5,13,11.5)),((1,-5,8.5),(10,11.5,8))],1,1300,8)
P['pati']=topla('pati',[((-.6,.3,0),(6.6,5,6)),((5.2,-.9,1.9),(3.6,3.3,2)),((4,-.9,5),(3.4,3.1,2))],.35,420,3)
# kulak: içi oyuk, kısa ve geniş
bpy.ops.mesh.primitive_uv_sphere_add(segments=22,ring_count=16);k=bpy.context.object
for v in k.data.vertices:
    v.co=Vector((v.co.x,v.co.z,-v.co.y))  # kutuplar yukarı baksın
    x,y,z=v.co;h=y*.5+.5;r=max(1e-6,(x*x+z*z)**.5);cx,cz=x/r,z/r
    w=10*(1-h**1.7)**.8*min(1,.72+h*2);kl=(1-cz*cz)
    X=(-3.6*w/10*abs(cx)) if cx<0 else (1.3-4*kl*(1-h)**.5*(h>.03))*w/10*abs(cx)
    v.co=Vector((X+1.2*(1-h),h*18.5,cz*w))
k.data.update();P['kulak']=bitir('kulak',[k],0,600,0)
dg=bpy.context.evaluated_depsgraph_get();cik=[]
for ad,o in P.items():
    m=o.evaluated_get(dg).to_mesh();vs=[tuple(v.co) for v in m.vertices];ix=[i for p in m.polygons for i in p.vertices]
    hac=sum(Vector(vs[ix[i]]).dot(Vector(vs[ix[i+1]]).cross(Vector(vs[ix[i+2]]))) for i in range(0,len(ix),3))
    if hac<0:ix=[ix[i+j] for i in range(0,len(ix),3) for j in(0,2,1)]
    b=lambda t,l:base64.b64encode(array.array(t,l).tobytes()).decode()
    cik.append(f"{ad}:['{b('h',[round(c*500) for v in vs for c in v])}','{b('H',ix)}']")
    kx=[(round(min(v[i] for v in vs),1),round(max(v[i] for v in vs),1)) for i in range(3)];print(ad,len(vs),'nokta',len(ix)//3,'ucgen',kx)
open(B+'/../3b/model_ragnar.js','w').write('/* ÜRETİLİR: kaynak/blender/ragnar.py. Parça: [nokta x500 int16, üçgen uint16] */\nexport default{'+',\n'.join(cik)+'}\n')
if len(sys.argv)>1:bpy.ops.wm.save_as_mainfile(filepath=sys.argv[1])
