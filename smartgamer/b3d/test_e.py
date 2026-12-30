import bpy,math,time
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene;sc.render.engine='BLENDER_EEVEE';sc.eevee.taa_render_samples=32;sc.eevee.use_soft_shadows=True;sc.eevee.use_gtao=True;sc.cycles.device='CPU';sc.cycles.samples=64;sc.cycles.use_denoising=False
sc.render.resolution_x=540;sc.render.resolution_y=960;sc.render.film_transparent=False
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(0.02,0.02,0.025,1);w.node_tree.nodes['Background'].inputs[1].default_value=1
def mat(n,c,r=0.35):
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=r;return m
# floor
bpy.ops.mesh.primitive_plane_add(size=30);fl=bpy.context.object;fl.data.materials.append(mat('fl',(0.03,0.03,0.035),0.6))
# base
bpy.ops.mesh.primitive_cube_add(location=(0,0,0.25));b=bpy.context.object;b.scale=(1.6,1.0,0.25)
m=b.modifiers.new('bv','BEVEL');m.width=0.12;m.segments=6;b.data.materials.append(mat('base',(0.05,0.05,0.06)))
# key
bpy.ops.mesh.primitive_cube_add(location=(0,0,0.75));k=bpy.context.object;k.scale=(1.4,0.8,0.28)
m=k.modifiers.new('bv','BEVEL');m.width=0.2;m.segments=8;k.data.materials.append(mat('key',(0.9,0.25,0.04),0.3))
bpy.ops.object.shade_smooth()
# text
bpy.ops.object.text_add(location=(0,0,1.04));t=bpy.context.object;t.data.body='Delete';t.data.align_x='CENTER';t.data.align_y='CENTER';t.data.size=0.55;t.data.extrude=0.02;t.data.materials.append(mat('tx',(1,1,1),0.4))
# press animation
k.keyframe_insert('location',frame=1);t.keyframe_insert('location',frame=1)
k.location.z=0.6;t.location.z=0.89;k.keyframe_insert('location',frame=8);t.keyframe_insert('location',frame=8)
k.location.z=0.75;t.location.z=1.04;k.keyframe_insert('location',frame=16);t.keyframe_insert('location',frame=16)
# lights
bpy.ops.object.light_add(type='AREA',location=(-3,-3,6));L=bpy.context.object;L.data.energy=900;L.data.size=4;L.rotation_euler=(math.radians(35),0,math.radians(-45))
bpy.ops.object.light_add(type='AREA',location=(4,2,3));L2=bpy.context.object;L2.data.energy=250;L2.data.size=3;L2.data.color=(1,0.6,0.3);L2.rotation_euler=(math.radians(60),0,math.radians(120))
# camera
bpy.ops.object.camera_add(location=(0,-6.5,5.2));c=bpy.context.object;sc.camera=c;c.data.lens=50
tr=c.constraints.new('TRACK_TO');tr.target=k;tr.track_axis='TRACK_NEGATIVE_Z';tr.up_axis='UP_Y'
sc.frame_start=1;sc.frame_end=16;sc.render.filepath='//out/f_';sc.render.image_settings.file_format='JPEG'
t0=time.time();sc.frame_set(1);sc.render.filepath='//out/e_01';bpy.ops.render.render(write_still=True);print('TIME1',round(time.time()-t0,1))
sc.frame_set(8);sc.render.filepath='//out/e_08';bpy.ops.render.render(write_still=True);print('TIME2',round(time.time()-t0,1))
