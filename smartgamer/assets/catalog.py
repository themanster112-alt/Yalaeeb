"""Render a thumbnail of every model in lib/ in the channel's dark studio style -> thumbs/<name>.jpg"""
import bpy,os,glob,math,mathutils
R=os.path.dirname(os.path.abspath(__file__))
def qfiles():
    out=[]
    for pack in sorted(os.listdir(R+'/lib/quaternius')):
        P=R+'/lib/quaternius/'+pack
        for pat in ['**/*.gltf','**/*.glb','**/*.blend','**/*.fbx']:
            fs=[f for f in glob.glob(P+'/'+pat,recursive=True) if 'preview' not in f.lower()]
            if fs:out+=[(pack,f) for f in sorted(fs)];break
    return out
files=[('polyhaven',f) for f in sorted(glob.glob(R+'/lib/models/*/*.gltf'))]+qfiles()
os.makedirs(R+'/thumbs',exist_ok=True)
def setup():
    bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
    sc.render.engine='BLENDER_EEVEE';sc.eevee.taa_render_samples=16;sc.eevee.use_gtao=True;sc.eevee.use_soft_shadows=True
    sc.render.resolution_x=360;sc.render.resolution_y=360;sc.view_settings.view_transform='Filmic'
    w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;nt=w.node_tree
    env=nt.nodes.new('ShaderNodeTexEnvironment');env.image=bpy.data.images.load(R+'/lib/hdri/studio_small_09_1k.hdr')
    bg=nt.nodes['Background'];bg.inputs[1].default_value=0.6;nt.links.new(env.outputs[0],bg.inputs[0])
    # camera sees dark backdrop, not the HDRI
    lp=nt.nodes.new('ShaderNodeLightPath');mix=nt.nodes.new('ShaderNodeMixShader');dk=nt.nodes.new('ShaderNodeBackground');dk.inputs[0].default_value=(0.015,0.015,0.02,1)
    out=nt.nodes['World Output'];nt.links.new(bg.outputs[0],mix.inputs[1]);nt.links.new(dk.outputs[0],mix.inputs[2]);nt.links.new(lp.outputs['Is Camera Ray'],mix.inputs[0]);nt.links.new(mix.outputs[0],out.inputs[0])
    bpy.ops.object.light_add(type='AREA',location=(3,2,2.5));L=bpy.context.object;L.data.energy=250;L.data.color=(1,0.5,0.2);L.data.size=2;L.rotation_euler=(math.radians(60),0,math.radians(125))
    return sc
for pack,f in files:
    name=os.path.splitext(os.path.basename(f))[0];os.makedirs(f'{R}/thumbs/{pack}',exist_ok=True);dst=f'{R}/thumbs/{pack}/{name}.jpg'
    if os.path.exists(dst):continue
    sc=setup()
    try:
        if f.endswith('.blend'):
            with bpy.data.libraries.load(f) as (src,dst_):dst_.objects=[n for n in src.objects]
            for o in dst_.objects:
                if o and o.type in('MESH','ARMATURE','EMPTY'):sc.collection.objects.link(o)
        elif f.endswith('.fbx'):bpy.ops.import_scene.fbx(filepath=f)
        else:bpy.ops.import_scene.gltf(filepath=f)
    except Exception as e:print('FAIL',name,e);continue
    ms=[o for o in sc.objects if o.type=='MESH'];bpy.context.view_layer.update()
    if not ms:continue
    pts=[o.matrix_world@mathutils.Vector(c) for o in ms for c in o.bound_box]
    lo=mathutils.Vector([min(p[i] for p in pts) for i in range(3)]);hi=mathutils.Vector([max(p[i] for p in pts) for i in range(3)])
    ctr=(lo+hi)/2;size=max((hi-lo).length,1e-3)
    bpy.ops.mesh.primitive_plane_add(size=size*30,location=(0,0,lo.z));fl=bpy.context.object
    m=bpy.data.materials.new('fl');m.use_nodes=True;m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(0.03,0.03,0.035,1);fl.data.materials.append(m)
    bpy.ops.object.camera_add();c=bpy.context.object;sc.camera=c;c.data.lens=50
    d=size*1.55;c.location=ctr+mathutils.Vector((d*0.55,-d*0.85,d*0.5))
    c.rotation_euler=(ctr-c.location).to_track_quat('-Z','Y').to_euler()
    sc.render.filepath=dst;sc.render.image_settings.file_format='JPEG';bpy.ops.render.render(write_still=True);print('OK',name)
