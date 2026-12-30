import bpy,math
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene;sc.render.engine='BLENDER_EEVEE';sc.eevee.taa_render_samples=32;sc.eevee.use_soft_shadows=True;sc.eevee.use_gtao=True;sc.eevee.use_bloom=True;sc.eevee.bloom_intensity=0.03
sc.render.resolution_x=720;sc.render.resolution_y=1280;sc.render.fps=30;sc.frame_start=1;sc.frame_end=300
sc.view_settings.view_transform='Filmic';sc.view_settings.look='Medium High Contrast'
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;bgn=w.node_tree.nodes['Background'];bgn.inputs[0].default_value=(0.012,0.012,0.016,1);bgn.inputs[1].default_value=1
def mat(n,c,r=0.35):
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=r;return m
OR=mat('or',(0.9,0.22,0.03),0.3);CRM=mat('cr',(0.85,0.82,0.75),0.4);DK=mat('dk',(0.04,0.04,0.05),0.45);WH=mat('wh',(1,1,1),0.4);GD=mat('gd',(1.0,0.55,0.05),0.22);GD.node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value=0.8
def vis(objs,a,b):
    for o in objs:
        ks=[(1,a>1),(a,False),(b+1,True)] if a>1 else [(1,False),(b+1,True)]
        for f,v in ks:
            o.hide_render=v;o.hide_viewport=v;o.keyframe_insert('hide_render',frame=f);o.keyframe_insert('hide_viewport',frame=f)
        for fc in o.animation_data.action.fcurves:
            if fc.data_path.startswith('hide'):
                for k in fc.keyframe_points:k.interpolation='CONSTANT'
def cube(loc,scale,m,bev=0.1,seg=6):
    bpy.ops.mesh.primitive_cube_add(location=loc);o=bpy.context.object;o.scale=scale;md=o.modifiers.new('b','BEVEL');md.width=bev;md.segments=seg;md.limit_method='NONE';o.data.materials.append(m);bpy.ops.object.shade_smooth();return o
def text(s,loc,size,m,parent=None,ax='CENTER'):
    bpy.ops.object.text_add(location=loc);t=bpy.context.object;t.data.body=s;t.data.align_x=ax;t.data.align_y='CENTER';t.data.size=size;t.data.extrude=0.015;t.data.materials.append(m)
    if parent:t.parent=parent;t.location=loc
    return t
def key(o,f,**kw):
    for k,v in kw.items():setattr(o,k,v);o.keyframe_insert(k,frame=f)
bpy.ops.mesh.primitive_plane_add(size=60);fl=bpy.context.object;fl.data.materials.append(mat('fl',(0.03,0.03,0.035),0.55))
# ---- shot A: PLAY key (1-100)
base=cube((0,0,0.25),(1.6,1.0,0.25),DK,0.12);k=cube((0,0,0.75),(1.4,0.8,0.28),OR,0.2,8)
tA=text('PLAY',(0,0,1.04),0.62,WH)
for o,z in [(k,0.75),(tA,1.04)]:
    o.location.z=z;o.keyframe_insert('location',frame=38);o.location.z=z-0.17;o.keyframe_insert('location',frame=46);o.location.z=z;o.keyframe_insert('location',frame=58)
vis([base,k,tA],1,100)
# ---- shot B: code cards (101-200)
lines=['jump()','score += 1','spawn(ball)','if win: party()']
cards=[]
for i,s in enumerate(lines):
    c=cube((0,0,0),(1.5,0.36,0.07),CRM,0.06);st=cube((-1.32,0,0.02),(0.1,0.3,0.07),OR,0.04);st.parent=c;st.location=(-1.32/1.5,0,0.3)
    t=text(s,(0,0,0),0.3,DK);t.parent=c;t.location=(-1.1/1.5,0,1.25);t.data.align_x='LEFT';t.scale=(1/1.5,1/0.36,1/0.07)
    st.scale=(0.1/1.5,0.3/0.36,1.0)
    y=0.9-i*0.85;f0=106+i*14
    c.location=(0,y,6);c.keyframe_insert('location',frame=f0);c.location=(0,y,0.08+0.0);c.keyframe_insert('location',frame=f0+10)
    c.rotation_euler=(0,0,math.radians(-25));c.keyframe_insert('rotation_euler',frame=f0);c.rotation_euler=(0,0,0);c.keyframe_insert('rotation_euler',frame=f0+10)
    cards+= [c,st,t]
vis(cards,101,200)
# ---- shot C: coins (201-300)
coins=[]
for s,(x) in enumerate([-0.9,0.9]):
    for i in range(7 if s==0 else 10):
        bpy.ops.mesh.primitive_cylinder_add(radius=0.62,depth=0.16,vertices=64,location=(x,0,0));o=bpy.context.object;md=o.modifiers.new('b','BEVEL');md.width=0.04;md.segments=4;o.data.materials.append(GD);bpy.ops.object.shade_smooth()
        f0=206+i*7+s*4;z=0.08+i*0.165
        o.location=(x,0,z+5);o.keyframe_insert('location',frame=f0);o.location=(x,0,z);o.keyframe_insert('location',frame=f0+8)
        coins.append(o)
vis(coins,201,300)
# lights
bpy.ops.object.light_add(type='AREA',location=(-3,-3,6));L=bpy.context.object;L.data.energy=900;L.data.size=4;L.rotation_euler=(math.radians(35),0,math.radians(-45))
bpy.ops.object.light_add(type='AREA',location=(4,2,3));L2=bpy.context.object;L2.data.energy=300;L2.data.size=3;L2.data.color=(1,0.55,0.25);L2.rotation_euler=(math.radians(60),0,math.radians(120))
# camera + target
bpy.ops.object.empty_add(location=(0,0,0.7));tg=bpy.context.object
bpy.ops.object.camera_add();c=bpy.context.object;sc.camera=c;c.data.lens=50
tr=c.constraints.new('TRACK_TO');tr.target=tg;tr.track_axis='TRACK_NEGATIVE_Z';tr.up_axis='UP_Y'
key(c,1,location=(0.8,-10.5,7.8));key(c,100,location=(0,-7.8,5.8))
key(tg,1,location=(0,0,0.7));key(tg,100,location=(0,0,0.7))
key(c,101,location=(-2.2,-9.2,8.6));key(c,200,location=(1.2,-8.6,7.6));key(tg,101,location=(0,-0.4,0.1));key(tg,200,location=(0,-0.4,0.1))
key(c,201,location=(0,-9.8,4.2));key(tg,201,location=(0,0,1.0));key(c,300,location=(0,-8.2,3.7));key(tg,300,location=(0,0,1.0))
for o in [c,tg]:
    for fc in o.animation_data.action.fcurves:
        kp=fc.keyframe_points
        for i,kk in enumerate(kp):
            if i%2==1 and i+1<len(kp):kp[i].interpolation='CONSTANT'
sc.render.image_settings.file_format='JPEG';sc.render.image_settings.quality=92;sc.render.filepath='//out/t10/'
import os
FR=os.environ.get('FR')
if FR:
    for f in map(int,FR.split(',')):
        sc.frame_set(f);sc.render.filepath=f'//out/chk_{f:04d}';bpy.ops.render.render(write_still=True)
else:
    bpy.ops.render.render(animation=True)
