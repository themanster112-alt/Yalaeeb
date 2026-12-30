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
    o['t_in']=t+d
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
# ---- front-facing stage: no floor, far dark backdrop, camera looks straight at the cards
bpy.ops.mesh.primitive_plane_add(size=120,location=(0,7,0),rotation=(math.radians(90),0,0));bd=bpy.context.object;bd.data.materials.append(mat('bd',(0.035,0.035,0.042),0.7))
bpy.ops.object.light_add(type='AREA',location=(-4,-7,5));L=bpy.context.object;L.data.energy=1400;L.data.size=6;L.rotation_euler=(math.radians(55),0,math.radians(-30))
bpy.ops.object.light_add(type='AREA',location=(5,-4,-1));L2=bpy.context.object;L2.data.energy=500;L2.data.size=4;L2.data.color=(1,0.55,0.25);L2.rotation_euler=(math.radians(95),0,math.radians(50))
bpy.ops.object.light_add(type='AREA',location=(0,4,4));L3=bpy.context.object;L3.data.energy=300;L3.data.size=8;L3.rotation_euler=(math.radians(-120),0,0)
tg=empty((0,0,0));bpy.ops.object.camera_add();cam=bpy.context.object;sc.camera=cam;cam.data.lens=50
tr=cam.constraints.new('TRACK_TO');tr.target=tg;tr.track_axis='TRACK_NEGATIVE_Z';tr.up_axis='UP_Y'
def camera(p0=(0.2,-10.6,0.25),p1=(-0.25,-9.4,-0.05),t0=(0,0,-0.15),t1=None):
    key(cam,0,location=p0);key(cam,DUR,location=p1);key(tg,0,location=t0);key(tg,DUR,location=t1 or t0)
    for o in (cam,tg):
        for fc in o.animation_data.action.fcurves:
            for k in fc.keyframe_points:k.interpolation='SINE';k.easing='EASE_IN_OUT'
CZ=-0.75  # vertical centre of the content area (captions sit at the top)
CARDS=[]
def card(x,z,rot=0):
    p=empty((x,0,z));p.rotation_euler=(math.radians(90),0,math.radians(rot));CARDS.append(p);return p
def idle(o,t0,ph=0,yaw=13,nod=7,per=1.7):
    r=o.rotation_euler.copy();t=t0;k=0
    while t<DUR+per:
        sg=1 if (k+ph)%2==0 else -1
        key(o,t,rotation_euler=(r.x+math.radians(nod*sg*(0 if k==0 else 1)),r.y,r.z+math.radians(yaw*sg*(0 if k==0 else 1))));t+=per*(0.5 if k==0 else 1);k+=1
    for fc in o.animation_data.action.fcurves:
        if fc.data_path=='rotation_euler':
            for kp in fc.keyframe_points:kp.interpolation='SINE';kp.easing='EASE_IN_OUT'
def fly(o,t,d=0.45,depth=7):
    o['t_in']=t+d
    if t>0.05:
        sc0=o.scale.copy();o.scale=(0.001,)*3;o.keyframe_insert('scale',frame=1);o.keyframe_insert('scale',frame=F(t-0.02));o.scale=sc0;o.keyframe_insert('scale',frame=F(t))
    x,y,z=o.location;key(o,max(0,t-0.01),location=(x,y+depth,z-0.6));key(o,t+d*0.7,location=(x,y-0.18,z));key(o,t+d,location=(x,y,z))
    r=o.rotation_euler.copy();key(o,max(0,t-0.01),rotation_euler=(r.x,r.y+math.radians(18),r.z));key(o,t+d,rotation_euler=r)
def away(o,t,d=0.35):
    x,y,z=o.location;key(o,t,location=(x,y,z));key(o,t+d,location=(x,y+2,z-6))
def norm(root,new,target):
    bpy.context.view_layer.update();ms=[o for o in new if o.type=='MESH']
    pts=[o.matrix_world@mathutils.Vector(c) for o in ms for c in o.bound_box]
    lo=mathutils.Vector([min(p[i] for p in pts) for i in range(3)]);hi=mathutils.Vector([max(p[i] for p in pts) for i in range(3)])
    s=target/max(hi-lo);ctr=(lo+hi)/2;inner=empty();
    for o in new:
        if o.parent is root:o.parent=inner
    inner.parent=root;inner.scale=(s,s,s);inner.location=-ctr*s;return root
def bulb_on(t_on,strength=60):
    for m in bpy.data.materials:
        if 'emissive' in m.name.lower() and m.use_nodes:
            for nd in m.node_tree.nodes:
                if nd.type=='BSDF_PRINCIPLED':
                    e=nd.inputs['Emission Strength'];nd.inputs['Emission Color'].default_value=(1,0.6,0.2,1)
                    e.default_value=0;e.keyframe_insert('default_value',frame=F(max(0,t_on-0.1)));e.default_value=strength;e.keyframe_insert('default_value',frame=F(t_on+0.25))
def asset(path,size):
    r,new=imp(path);return norm(r,new,size)
PL=A+'/quaternius/ultimateplatformer'
def pa(n):return glob.glob(PL+f'/**/{n}.gltf',recursive=True)[0]
def news_cards(t0=0.15):
    heads=[('BREAKING','AI builds games'),('NEW AI MODEL','makes a full game'),('AI GAMES','everyone talks')];out=[]
    for i,(h,sub) in enumerate(heads):
        p=card([0,0.08,-0.06][i],CZ+1.25-i*1.25,[-3,2,-2][i]);p.scale=(0.9,0.9,0.9)
        cube((0,0,0),(1.6,0.5,0.07),DK,0.08,parent=p);cube((-0.95,0.2,0.08),(0.55,0.11,0.03),OR,0.03,parent=p)
        text(h,(-1.42,0.2,0.115),0.15,WH,p,'LEFT');text(sub,(-1.42,-0.1,0.09),0.26,WH,p,'LEFT')
        for j in range(2):cube((-0.55+j*0.8,-0.36,0.08),(0.35+0.1*j,0.025,0.01),mat(f'g{i}{j}',(0.3,0.3,0.32)),0.01,parent=p)
        fly(p,t0+i*0.45);out.append(p)
    return out
if SHOT=='S01':
    news_cards();camera()
elif SHOT=='S02':
    cs=news_cards(-5)
    for i,c in enumerate(cs):away(c,0.15+i*0.08)
    h=card(0,CZ+0.1);cube((0,0,0),(1.25,0.75,0.1),OR,0.2,8,parent=h);text('HOW?',(0,0,0.12),0.75,WH,h);fly(h,0.6,0.5)
    camera()
elif SHOT=='S03':
    r=asset(pa('Cube_Question'),2.0);r.location=(0,0,CZ);r.rotation_euler=(0,0,math.radians(-25))
    fly(r,0.1,0.5);key(r,0.6,rotation_euler=(0,0,math.radians(-25)));key(r,DUR,rotation_euler=(0,0,math.radians(25)))
    key(r,1.2,location=(0,0,CZ));key(r,1.45,location=(0,0,CZ+0.45));key(r,1.75,location=(0,0,CZ))
    camera()
elif SHOT=='S04':
    gs=['STRATEGY','ACTION','ADVENTURE'];cues=[wt('g0',3.5),wt('g1',4.6),wt('g2',5.4)]
    for i,n in enumerate(gs):
        p=card(0,CZ+1.2-i*1.2);m=mat('gm'+n,(0.85,0.82,0.75),0.4)
        cube((0,0,0),(1.45,0.45,0.1),m,0.2,8,parent=p);cube((-1.12,0,0.11),(0.2,0.2,0.04),OR,0.08,parent=p);text(n,(0.15,0,0.12),0.34,DK,p)
        fly(p,0.5+i*0.22)
        bc=m.node_tree.nodes['Principled BSDF'].inputs['Base Color'];t0=cues[i]
        seq=[(t0-0.05,(0.85,0.82,0.75,1)),(t0+0.08,(0.9,0.22,0.03,1))]
        if i>0 or True:seq+=[(t0+0.7 if i>0 else 99,(0.9,0.22,0.03,1)),(t0+0.95 if i>0 else 99,(0.85,0.82,0.75,1))]
        for tt,c in seq:
            if tt<DUR:bc.default_value=c;bc.keyframe_insert('default_value',frame=F(tt))
        p['pulse']=t0
    camera()
elif SHOT=='S06':
    p=card(0,CZ+0.55);cube((0,0,0),(1.65,0.75,0.11),CRM,0.1,parent=p);cube((-1.33,0.48,0.12),(0.18,0.18,0.03),OR,0.05,parent=p)
    text('Godot',(0,0.0,0.13),0.85,DK,p);fly(p,0.1)
    c1=card(-0.95,CZ-0.75);cube((0,0,0),(0.62,0.26,0.08),OR,0.1,parent=c1);text('FREE',(0,0,0.09),0.28,WH,c1);pop(c1,wt('free',2.6))
    c2=card(0.72,CZ-0.75);cube((0,0,0),(0.98,0.26,0.08),DK,0.1,parent=c2);text('OPEN SOURCE',(0,0,0.09),0.23,WH,c2);pop(c2,wt('open',3.4))
    camera()
elif SHOT=='S07':
    k=card(-0.35,CZ+1.55);cube((0,0,0),(1.15,0.32,0.11),DK,0.12,parent=k);text('VS Code',(0,0,0.12),0.34,WH,k);fly(k,0.05)
    lines=['extends Node2D','func spawn_ants(n):','  for i in n: add_ant()','func attack(enemy):']
    for i,s_ in enumerate(lines):
        c=card(0,CZ+0.7-i*0.62);cube((0,0,0),(1.6,0.25,0.07),CRM,0.06,parent=c);cube((-1.45,0,0.03),(0.07,0.2,0.06),OR,0.03,parent=c)
        text(s_,(-1.25,0,0.08),0.2,DK,c,'LEFT');fly(c,0.4+i*0.2,0.4)
    ai=empty((1.25,-0.3,CZ+1.55));bpy.ops.mesh.primitive_uv_sphere_add(radius=0.4);sph=bpy.context.object;sph.parent=ai;sph.data.materials.append(mat('aig',(1,0.35,0.05),0.3,4));bpy.ops.object.shade_smooth()
    t_=text('AI',(0,-0.42,0),0.34,WH,ai);t_.rotation_euler=(math.radians(90),0,0);pop(ai,wt('ai',2.3),1.0,0.45)
    camera()
elif SHOT=='S08':
    names=['PROMPT','CODE','TEST'];ts=[wt('w0',0.3),wt('w1',1.6),wt('w2',3.0)];pos=[(-0.95,CZ+0.85),(0.95,CZ+0.85),(0,CZ-0.75)]
    for i,(n,(x,z)) in enumerate(zip(names,pos)):
        p=card(x,z);m=mat('k'+n,(0.12,0.12,0.14),0.32);cube((0,0,0),(0.82,0.42,0.14),m,0.16,8,parent=p);text(n,(0,0,0.15),0.26,WH,p);pop(p,0.1+i*0.15)
        b_=m.node_tree.nodes['Principled BSDF'].inputs['Base Color']
        for rep in range(2):
            t0=ts[i]+rep*(ts[2]-ts[0]+1.2)
            if t0>DUR-0.3:continue
            for tt,c in [(t0-0.05,(0.12,0.12,0.14,1)),(t0+0.05,(0.9,0.22,0.03,1)),(t0+0.9,(0.9,0.22,0.03,1)),(t0+1.2,(0.12,0.12,0.14,1))]:
                b_.default_value=c;b_.keyframe_insert('default_value',frame=F(max(0,tt)))
            key(p,max(0,t0-0.02),scale=(1,1,1));key(p,t0+0.1,scale=(1.12,1.12,1.12));key(p,t0+0.3,scale=(1,1,1))
    for (a_,b2) in [(0,1),(1,2),(2,0)]:
        pa_=mathutils.Vector((pos[a_][0],0,pos[a_][1]));pb=mathutils.Vector((pos[b2][0],0,pos[b2][1]));d=pb-pa_;dn=d.normalized();L_=d.length-1.75;mid=pa_+d*0.5
        bpy.ops.mesh.primitive_cylinder_add(radius=0.05,depth=L_,location=mid);c=bpy.context.object;c.data.materials.append(OR);c.rotation_euler=dn.to_track_quat('Z','Y').to_euler()
        bpy.ops.mesh.primitive_cone_add(radius1=0.14,depth=0.28,location=mid+dn*(L_/2+0.1));cn=bpy.context.object;cn.data.materials.append(OR);cn.rotation_euler=dn.to_track_quat('Z','Y').to_euler()
    camera()
elif SHOT=='S09':
    t1,t2,t3=wt('m',0.9),wt('q',1.9),wt('win',3.0)
    for i in range(4):
        b_=asset(pa('Cube_Grass_Single'),0.8);b_.location=(-1.2+i*0.8,0,CZ-1.0+i*0.38);b_.rotation_euler=(0,0,math.radians(-20));pop(b_,min(0.25,t1-0.4)+i*0.15,1,0.35)
    for i,n in enumerate(['Coin','Gem_Green','Coin']):
        c=asset(pa(n),0.45);c.location=(-1.2+i*0.8,0,CZ-0.3+i*0.38);pop(c,t2+i*0.12,1,0.35);key(c,t2,rotation_euler=(0,0,0));key(c,DUR,rotation_euler=(0,0,math.radians(400)))
    f=asset(pa('Goal_Flag'),1.1);f.location=(1.2,0,CZ+0.9);f.rotation_euler=(0,0,math.radians(-20));pop(f,t3,1,0.4)
    camera((0.6,-10.4,0.9),(-0.2,-9.4,0.5),(0,0,-0.2))
elif SHOT=='S10':
    ph=empty((0,0,CZ));cube((0,0,0),(0.95,0.06,1.85),DK,0.18,8,parent=ph);cube((0,-0.065,0),(0.84,0.01,1.72),mat('scr',(0.07,0.07,0.09),0.25),0.12,parent=ph)
    tx=text('Ant War',(0,-0.09,0.75),0.28,WH,ph);tx.rotation_euler=(math.radians(90),0,0)
    btn=empty((0,-0.12,-0.1));btn.parent=ph;cube((0,0,0),(0.6,0.06,0.2),OR,0.08,parent=btn);tt=text('INSTALL',(0,-0.07,0),0.2,WH,btn);tt.rotation_euler=(math.radians(90),0,0)
    tb=wt('up',1.0);pop(btn,0.35);key(btn,tb,location=(0,-0.12,-0.1));key(btn,tb+0.1,location=(0,-0.05,-0.1));key(btn,tb+0.25,location=(0,-0.12,-0.1))
    cube((0,-0.075,-0.55),(0.6,0.01,0.04),mat('trk',(0.25,0.25,0.27)),0.02,parent=ph)
    bar=empty((-0.6,-0.085,-0.55));bar.parent=ph;cube((0.6,0,0),(0.6,0.012,0.045),GRN,0.02,parent=bar)
    key(bar,tb+0.2,scale=(0.001,1,1));key(bar,min(DUR-0.2,tb+1.6),scale=(1,1,1));fly(ph,0.0,0.5)
    idle(ph,0.5,0,16,6)
    camera()
elif SHOT=='S11':
    r=asset(A+'/models/lightbulb_01/lightbulb_01.gltf',2.9);r.location=(0,0,CZ)
    bpy.ops.object.light_add(type='POINT',location=(0,-0.9,CZ+0.45));pl=bpy.context.object;pl.data.color=(1,0.62,0.25);pl.data.shadow_soft_size=0.3
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.24,location=(0,0,CZ+0.45));g=bpy.context.object;gm=mat('glow',(1,0.55,0.15),0.4,0);g.data.materials.append(gm)
    es=gm.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'];ton=wt('idea',2.6)
    pl.data.energy=0;pl.data.keyframe_insert('energy',frame=F(max(0,ton-0.1)));pl.data.energy=2500;pl.data.keyframe_insert('energy',frame=F(ton+0.25))
    es.default_value=0;es.keyframe_insert('default_value',frame=F(max(0,ton-0.1)));es.default_value=120;es.keyframe_insert('default_value',frame=F(ton+0.25))
    for o_ in r.children_recursive:
        for ms_ in getattr(o_.data,'materials',[]) or []:
            if ms_ and ms_.use_nodes and 'glass' in ms_.name.lower():ms_.blend_method='BLEND'
    bulb_on(ton)
    key(r,0,rotation_euler=(0,0,math.radians(-30)));key(r,DUR,rotation_euler=(0,0,math.radians(30)))
    camera()
elif SHOT=='S12':
    b=card(-0.35,CZ+0.45)
    cube((0,0,0),(1.25,0.75,0.12),OR,0.3,8,parent=b)
    bpy.ops.mesh.primitive_cone_add(radius1=0.3,depth=0.55,location=(-0.7,-0.85,0));c=bpy.context.object;c.parent=b;c.rotation_euler=(math.radians(90),0,0);c.data.materials.append(OR)
    pop(b,0.15,1,0.45)
    for i in range(3):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.17,location=(-0.55+i*0.55,0,0.14));d=bpy.context.object;d.parent=b;d.data.materials.append(WH);bpy.ops.object.shade_smooth()
        t=0.7+i*0.18
        while t<DUR-0.3:
            key(d,t,location=(-0.55+i*0.55,0,0.14));key(d,t+0.18,location=(-0.55+i*0.55,0.22,0.14));key(d,t+0.36,location=(-0.55+i*0.55,0,0.14));t+=1.1
    hb=empty((1.25,0,CZ-1.15));r=asset(A+'/models/lightbulb_01/lightbulb_01.gltf',1.4);r.parent=hb;r.location=(0,0,0)
    bpy.ops.object.light_add(type='POINT',location=(0,-0.7,0.25));pl=bpy.context.object;pl.parent=hb;pl.data.color=(1,0.62,0.25);pl.data.energy=300
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.12,location=(0,0,0.22));g=bpy.context.object;g.parent=hb;g.data.materials.append(mat('glow',(1,0.55,0.15),0.4,30))
    for o_ in r.children_recursive:
        for ms_ in getattr(o_.data,'materials',[]) or []:
            if ms_ and ms_.use_nodes and 'glass' in ms_.name.lower():ms_.blend_method='BLEND'
    pl.data.energy=1800;bulb_on(wt('idea',1.5))
    pop(hb,wt('idea',1.5),1,0.45)
    camera()
for i,c in enumerate(CARDS):
    if c.parent is None and not c.get('noidle'):idle(c,c.get('t_in',0.2),i)
sc.render.image_settings.file_format='JPEG';sc.render.image_settings.quality=90;sc.render.filepath=OUT.rstrip('/')+'/'
FR=E.get('FR')
if FR:
    for f in map(int,FR.split(',')):sc.frame_set(f);sc.render.filepath=f"{OUT}/chk_{f:04d}";bpy.ops.render.render(write_still=True)
else:bpy.ops.render.render(animation=True)
