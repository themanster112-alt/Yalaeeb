"""Blender 3D shots for the Ant War reel.
env: SHOT=S01.. DUR=seconds FPS=30 W=1080 H=1920 SAMPLES=24 OUT=dir WT='{"word":t,...}' (times relative to shot start)"""
import bpy,math,os,json,glob,mathutils
E=os.environ;SHOT=E['SHOT'];DUR=float(E['DUR']);FPS=int(E.get('FPS',30));OUT=E['OUT']
WT=json.loads(E.get('WT','{}'));NF=max(1,round(DUR*FPS))
A=os.path.abspath(os.path.dirname(bpy.data.filepath) or '.')+'/../assets/lib'
A=os.path.abspath(os.path.join(os.getcwd(),'../assets/lib'))
def F(t):return 1+t*FPS
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene;sc.render.engine='BLENDER_EEVEE';sc.eevee.taa_render_samples=int(E.get('SAMPLES',24))
sc.eevee.use_soft_shadows=True;sc.eevee.use_gtao=True;sc.eevee.use_bloom=True;sc.eevee.bloom_intensity=0.04
sc.render.resolution_x=int(E.get('W',1080));sc.render.resolution_y=int(E.get('H',1920));sc.render.fps=FPS
sc.frame_start=1;sc.frame_end=NF;sc.view_settings.view_transform='Filmic';sc.view_settings.look='Medium High Contrast'
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;bg=w.node_tree.nodes['Background'];bg.inputs[0].default_value=(0.012,0.012,0.016,1)
FONT=bpy.data.fonts.load('/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf')
def mat(n,c,r=0.35,em=0):
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=r
    if em:b.inputs['Emission Color'].default_value=(*c,1);b.inputs['Emission Strength'].default_value=em
    return m
OR=mat('or',(0.9,0.22,0.03),0.3);CRM=mat('cr',(0.85,0.82,0.75),0.4);DK=mat('dk',(0.045,0.045,0.055),0.45);WH=mat('wh',(1,1,1),0.4);GRN=mat('gr',(0.12,0.6,0.2),0.35)
def cube(loc,scale,m,bev=0.1,seg=6,parent=None):
    bpy.ops.mesh.primitive_cube_add(location=loc);o=bpy.context.object;o.scale=scale
    md=o.modifiers.new('b','BEVEL');md.width=bev;md.segments=seg;md.limit_method='NONE';o.data.materials.append(m);bpy.ops.object.shade_smooth()
    if parent:o.parent=parent
    return o
def text(s,loc,size,m,parent=None,ax='CENTER'):
    bpy.ops.object.text_add(location=loc);t=bpy.context.object;t.data.body=s;t.data.font=FONT;t.data.align_x=ax;t.data.align_y='CENTER';t.data.size=size;t.data.extrude=0.012;t.data.materials.append(m)
    if parent:t.parent=parent;t.location=loc
    return t
def empty(loc=(0,0,0)):
    bpy.ops.object.empty_add(location=loc);return bpy.context.object
def key(o,t,**kw):
    for k,v in kw.items():setattr(o,k,v);o.keyframe_insert(k,frame=F(t))
def pop(o,t,s=1.0,d=0.35):
    key(o,max(0,t-0.001) if t>0 else 0,scale=(0.001,)*3) if t>0 else None
    o.scale=(0.001,)*3;o.keyframe_insert('scale',frame=max(1,F(t)));key(o,t+d*0.6,scale=(s*1.12,)*3);key(o,t+d,scale=(s,)*3)
def drop(o,t,z1,h=5,d=0.32,squash=True):
    x,y=o.location.x,o.location.y;key(o,max(0,t-0.01),location=(x,y,z1+h));key(o,t+d,location=(x,y,z1))
    if squash:
        s=o.scale.copy();key(o,t+d,scale=s);key(o,t+d+0.07,scale=(s.x*1.08,s.y*1.08,s.z*0.8));key(o,t+d+0.2,scale=s)
def wt(name,default):return WT.get(name,default)
def imp(path):
    before=set(bpy.data.objects);bpy.ops.import_scene.gltf(filepath=path);new=[o for o in bpy.data.objects if o not in before]
    root=empty();[setattr(o,'parent',root) for o in new if o.parent is None];return root,new
bpy.ops.mesh.primitive_plane_add(size=400);fl=bpy.context.object;fl.data.materials.append(mat('fl',(0.03,0.03,0.035),0.55))
bpy.ops.object.light_add(type='AREA',location=(-3,-3,6));L=bpy.context.object;L.data.energy=900;L.data.size=4;L.rotation_euler=(math.radians(35),0,math.radians(-45))
bpy.ops.object.light_add(type='AREA',location=(4,2,3));L2=bpy.context.object;L2.data.energy=320;L2.data.size=3;L2.data.color=(1,0.55,0.25);L2.rotation_euler=(math.radians(60),0,math.radians(120))
tg=empty((0,0,0.6));bpy.ops.object.camera_add();cam=bpy.context.object;sc.camera=cam;cam.data.lens=50
tr=cam.constraints.new('TRACK_TO');tr.target=tg;tr.track_axis='TRACK_NEGATIVE_Z';tr.up_axis='UP_Y'
def camera(p0,p1,t0=(0,0,0.6),t1=None):
    key(cam,0,location=p0);key(cam,DUR,location=p1);key(tg,0,location=t0);key(tg,DUR,location=t1 or t0)
    for o in (cam,tg):
        for fc in o.animation_data.action.fcurves:
            for k in fc.keyframe_points:k.interpolation='SINE';k.easing='EASE_IN_OUT'
# ---------------- shots
if SHOT=='S01':
    heads=[('BREAKING','AI builds games'),('NEW AI MODEL','makes a full game'),('AI GAMES','everyone talks')]
    for i,(h,s) in enumerate(heads):
        p=empty((0.35+i*0.12,1.1-i*1.15,0.08+i*0.02));p.rotation_euler=(0,0,math.radians([-8,5,-4][i]))
        cube((0,0,0),(1.55,0.5,0.06),DK,0.06,parent=p);cube((-0.95,0.18,0.07),(0.55,0.11,0.03),OR,0.03,parent=p)
        text(h,(-1.4,0.18,0.105),0.15,WH,p,'LEFT');text(s,(-1.4,-0.12,0.075),0.24,WH,p,'LEFT')
        for j in range(2):cube((-0.55+j*0.8,-0.36,0.07),(0.35+0.1*j,0.025,0.01),mat(f'g{i}{j}',(0.3,0.3,0.32)),0.01,parent=p)
        drop(p,0.15+i*0.55,p.location.z,h=4,squash=False)
    camera((0,-10.2,9.4),(0,-8.8,8.2),(0,0.1,-0.9))
elif SHOT=='S03':
    r,_=imp(glob.glob(A+'/quaternius/ultimateplatformer/**/Cube_Question.gltf',recursive=True)[0]);r.scale=(1.3,)*3
    r.location=(0,0,0);drop(r,0.1,0,h=6);key(r,0.1,rotation_euler=(0,0,math.radians(-35)));key(r,DUR,rotation_euler=(0,0,math.radians(20)))
    key(r,1.1,location=(0,0,0));key(r,1.35,location=(0,0,0.5));key(r,1.6,location=(0,0,0))
    camera((1.6,-10.5,5.0),(0.6,-9.0,4.3),(0,0,0.9))
elif SHOT=='S06':
    p=empty((0,0.5,0.1));cube((0,0,0),(1.7,0.75,0.1),CRM,0.08,parent=p);cube((-1.38,0.48,0.11),(0.18,0.18,0.03),OR,0.05,parent=p)
    text('Godot',(0,0.05,0.12),0.85,DK,p);drop(p,0.1,0.1,h=5)
    c1=empty((-0.9,-1.05,0.08));cube((0,0,0),(0.62,0.26,0.07),OR,0.08,parent=c1);text('FREE',(0,0,0.08),0.28,WH,c1);pop(c1,wt('free',2.6))
    c2=empty((0.75,-1.05,0.08));cube((0,0,0),(1.0,0.26,0.07),DK,0.08,parent=c2);text('OPEN SOURCE',(0,0,0.08),0.24,WH,c2);pop(c2,wt('open',3.4))
    camera((0.2,-10.4,9.2),(0,-9.0,8.0),(0,-0.1,-1.3))
elif SHOT=='S07':
    k=empty((0,1.55,0.12));cube((0,0,0),(1.2,0.32,0.11),DK,0.1,parent=k);text('VS Code',(0,0,0.12),0.34,WH,k);drop(k,0.05,0.12,h=5)
    lines=['extends Node2D','func spawn_ants(n):','  for i in n: add_ant()','func attack(enemy):']
    for i,s in enumerate(lines):
        c=empty((0,0.75-i*0.62,0.07));cube((0,0,0),(1.55,0.25,0.06),CRM,0.05,parent=c);cube((-1.4,0,0.02),(0.07,0.2,0.06),OR,0.03,parent=c)
        text(s,(-1.2,0,0.07),0.2,DK,c,'LEFT');drop(c,0.45+i*0.22,0.07,h=5)
        key(c,0.45+i*0.22,rotation_euler=(0,0,math.radians(-20)));key(c,0.8+i*0.22,rotation_euler=(0,0,0))
    ai=empty((1.0,1.6,0.6));bpy.ops.mesh.primitive_uv_sphere_add(radius=0.38);s=bpy.context.object;s.parent=ai;s.data.materials.append(mat('aig',(1,0.35,0.05),0.3,4));bpy.ops.object.shade_smooth()
    text('AI',(0,-0.0,0.36),0.32,WH,ai);pop(ai,wt('ai',2.3),1.0,0.45)
    camera((-0.4,-10.2,9.4),(0.3,-9.2,8.4),(0,0,-1.0))
elif SHOT=='S08':
    names=['PROMPT','CODE','TEST'];ts=[wt('w0',0.3),wt('w1',1.6),wt('w2',3.0)];keys=[]
    pos=[(-1.15,0.75),(1.15,0.75),(0,-1.1)]
    for i,(n,(x,y)) in enumerate(zip(names,pos)):
        base=cube((x,y,0.16),(0.95,0.48,0.16),DK,0.1);m=mat('k'+n,(0.12,0.12,0.14),0.32);top=cube((x,y,0.48),(0.85,0.4,0.15),m,0.14,8)
        t=text(n,(x,y,0.64),0.27,WH);keys.append((top,t,m))
        b=m.node_tree.nodes['Principled BSDF'].inputs['Base Color']
        for rep in range(2):
            t0=ts[i]+rep*(ts[2]-ts[0]+1.2)
            if t0>DUR-0.3:continue
            b.default_value=(0.12,0.12,0.14,1);b.keyframe_insert('default_value',frame=F(max(0,t0-0.05)))
            b.default_value=(0.9,0.22,0.03,1);b.keyframe_insert('default_value',frame=F(t0+0.05))
            b.default_value=(0.9,0.22,0.03,1);b.keyframe_insert('default_value',frame=F(t0+0.9))
            b.default_value=(0.12,0.12,0.14,1);b.keyframe_insert('default_value',frame=F(t0+1.2))
            for o,z in ((top,0.48),(t,0.64)):key(o,max(0,t0-0.02),location=(x,y,z));key(o,t0+0.08,location=(x,y,z-0.14));key(o,t0+0.25,location=(x,y,z))
    for (a,b_) in [(0,1),(1,2),(2,0)]:
        pa=mathutils.Vector((*pos[a],0.3));pb=mathutils.Vector((*pos[b_],0.3));d=pb-pa;mid=pa+d*0.5;dn=d.normalized()
        bpy.ops.mesh.primitive_cylinder_add(radius=0.05,depth=d.length-1.9,location=mid);c=bpy.context.object;c.data.materials.append(OR)
        c.rotation_euler=dn.to_track_quat('Z','Y').to_euler()
        bpy.ops.mesh.primitive_cone_add(radius1=0.14,depth=0.28,location=mid+dn*((d.length-1.9)/2+0.12));cn=bpy.context.object;cn.data.materials.append(OR);cn.rotation_euler=dn.to_track_quat('Z','Y').to_euler()
    camera((0.3,-9.6,9.4),(-0.2,-8.6,8.4),(0,0,-1.0))
elif SHOT=='S10':
    ph=empty((0,0,1.6));ph.rotation_euler=(math.radians(-10),0,0)
    cube((0,0,0),(0.95,0.06,1.85),DK,0.18,8,parent=ph);cube((0,-0.065,0),(0.84,0.01,1.72),mat('scr',(0.11,0.11,0.13),0.25),0.12,parent=ph)
    text('Ant War',(0,-0.09,0.75),0.28,WH,ph).rotation_euler=(math.radians(90),0,0)
    btn=empty((0,-0.12,-0.1));btn.parent=ph;cube((0,0,0),(0.6,0.06,0.2),OR,0.08,parent=btn);tt=text('INSTALL',(0,-0.07,0),0.2,WH,btn);tt.rotation_euler=(math.radians(90),0,0)
    tb=wt('up',1.0);pop(btn,0.35);key(btn,tb,location=(0,-0.12,-0.1));key(btn,tb+0.1,location=(0,-0.05,-0.1));key(btn,tb+0.25,location=(0,-0.12,-0.1))
    cube((0,-0.075,-0.55),(0.6,0.01,0.04),mat('trk',(0.25,0.25,0.27)),0.02,parent=ph)
    bar=empty((-0.6,-0.085,-0.55));bar.parent=ph;cube((0.6,0,0),(0.6,0.012,0.045),GRN,0.02,parent=bar)
    key(bar,tb+0.2,scale=(0.001,1,1));key(bar,min(DUR-0.2,tb+1.6),scale=(1,1,1))
    key(ph,0,location=(0,0.4,1.6));key(ph,DUR,location=(0,0.4,1.7))
    camera((0.8,-9.6,3.4),(0.2,-8.4,3.1),(0,0,1.5))
elif SHOT=='S11':
    r,new=imp(A+'/models/lightbulb_01/lightbulb_01.gltf')
    bpy.context.view_layer.update();ms=[o for o in new if o.type=='MESH']
    pts=[o.matrix_world@mathutils.Vector(c) for o in ms for c in o.bound_box];hgt=max(p.z for p in pts)-min(p.z for p in pts)
    s=2.6/hgt;r.scale=(s,s,s);r.location=(0,0,-min(p.z for p in pts)*s)
    bpy.ops.object.light_add(type='POINT',location=(0,0,1.75));pl=bpy.context.object;pl.data.color=(1,0.62,0.25);pl.data.shadow_soft_size=0.3
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.22,location=(0,0,1.75));g=bpy.context.object;gm=mat('glow',(1,0.55,0.15),0.4,0);g.data.materials.append(gm)
    es=gm.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'];ton=wt('idea',2.6)
    pl.data.energy=0;pl.data.keyframe_insert('energy',frame=F(max(0,ton-0.1)));pl.data.energy=600;pl.data.keyframe_insert('energy',frame=F(ton+0.25))
    es.default_value=0;es.keyframe_insert('default_value',frame=F(max(0,ton-0.1)));es.default_value=30;es.keyframe_insert('default_value',frame=F(ton+0.25))
    camera((2.4,-8.0,3.0),(-1.4,-7.8,2.6),(0,0,1.5))
elif SHOT=='S12':
    b=empty((-0.3,0.2,1.3));b.rotation_euler=(math.radians(-8),0,0)
    cube((0,0,0),(1.25,0.12,0.75),OR,0.3,8,parent=b)
    bpy.ops.mesh.primitive_cone_add(radius1=0.32,depth=0.55,location=(-0.7,0,-0.85));c=bpy.context.object;c.parent=b;c.rotation_euler=(math.radians(180),0,math.radians(0));c.data.materials.append(OR)
    pop(b,0.15,1,0.45)
    for i in range(3):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.17,location=(-0.55+i*0.55,-0.14,0));d=bpy.context.object;d.parent=b;d.data.materials.append(WH);bpy.ops.object.shade_smooth()
        t=0.7+i*0.18
        while t<DUR-0.3:
            key(d,t,location=(-0.55+i*0.55,-0.14,0));key(d,t+0.18,location=(-0.55+i*0.55,-0.14,0.22));key(d,t+0.36,location=(-0.55+i*0.55,-0.14,0));t+=1.1
    r,new=imp(A+'/models/lightbulb_01/lightbulb_01.gltf');bpy.context.view_layer.update();ms=[o for o in new if o.type=='MESH']
    pts=[o.matrix_world@mathutils.Vector(c) for o in ms for c in o.bound_box];hgt=max(p.z for p in pts)-min(p.z for p in pts);s=1.5/hgt
    holder=empty((1.45,0.7,0));r.parent=holder;r.scale=(s,s,s);r.location=(0,0,-min(p.z for p in pts)*s)
    bpy.ops.object.light_add(type='POINT',location=(0,0,1.0));pl=bpy.context.object;pl.parent=holder;pl.data.color=(1,0.62,0.25);pl.data.energy=300
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.13,location=(0,0,1.0));g=bpy.context.object;g.parent=holder;g.data.materials.append(mat('glow',(1,0.55,0.15),0.4,30))
    pop(holder,wt('idea',1.5),1,0.45)
    camera((0.5,-9.8,4.0),(0.1,-8.6,3.6),(0.3,0,1.3))
sc.render.image_settings.file_format='JPEG';sc.render.image_settings.quality=90;sc.render.filepath=OUT.rstrip('/')+'/'
FR=E.get('FR')
if FR:
    for f in map(int,FR.split(',')):sc.frame_set(f);sc.render.filepath=f"{OUT}/chk_{f:04d}";bpy.ops.render.render(write_still=True)
else:bpy.ops.render.render(animation=True)
