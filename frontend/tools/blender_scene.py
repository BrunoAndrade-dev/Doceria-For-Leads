"""Importa um modelo e cria câmera, luzes e chão para renderizar no Blender."""

import argparse
import sys
from pathlib import Path

import bpy
from mathutils import Vector


def aim_at(obj, focus):
    obj.rotation_euler = (Vector(focus) - obj.location).to_track_quat('-Z', 'Y').to_euler()


def area_light(name, location, power, size, color):
    light = bpy.data.lights.new(name, 'AREA')
    light.energy = power
    light.shape = 'DISK'
    light.size = size
    light.color = color
    obj = bpy.data.objects.new(name, light)
    bpy.context.collection.objects.link(obj)
    obj.location = location
    aim_at(obj, (0, 0, .1))


def add_camera(name, location, focus, length=52):
    data = bpy.data.cameras.new(name)
    data.lens = length
    obj = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(obj)
    obj.location = location
    aim_at(obj, focus)
    return obj


def create_scene(model_path, output_path):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.fps = 30
    bpy.ops.import_scene.gltf(filepath=str(model_path))
    scene.frame_start = 1
    scene.frame_end = 46

    world = bpy.data.worlds.new('Preenchimento de estúdio')
    world.use_nodes = True
    world.node_tree.nodes['Background'].inputs['Color'].default_value = (.27, .18, .16, 1)
    world.node_tree.nodes['Background'].inputs['Strength'].default_value = .43
    scene.world = world

    floor = bpy.data.materials.new('Bordô La Mia')
    floor.diffuse_color = (.14, .016, .038, 1)
    floor.use_nodes = True
    surface = floor.node_tree.nodes.get('Principled BSDF')
    surface.inputs['Base Color'].default_value = floor.diffuse_color
    surface.inputs['Roughness'].default_value = .85
    bpy.ops.mesh.primitive_plane_add(size=200, location=(0, 0, -.275))
    bpy.context.object.name = 'Fundo'
    bpy.context.object.data.materials.append(floor)
    area_light('Luz principal', (-3.2, -4.5, 5.3), 780, 4.4, (1, .86, .73))
    area_light('Preenchimento', (3, -2, 2.1), 250, 3, (1, .92, .84))
    area_light('Contraluz', (.9, 3.3, 3.9), 650, 2.7, (1, .69, .48))

    studio = {
        'Frontal': (0, -5.4, 2),
        'Lateral': (5.4, 0, 2),
        'Traseira': (0, 5.4, 2),
    }
    for name, position in studio.items():
        camera = add_camera(name, position, (0, 0, .075))
        if name == 'Frontal':
            scene.camera = camera

    scene.render.engine = 'CYCLES'
    scene.cycles.samples = 48
    scene.cycles.use_denoising = True
    scene.render.resolution_x = 1200
    scene.render.resolution_y = 900
    scene.render.resolution_percentage = 100
    scene.view_settings.view_transform = 'AgX'
    scene.frame_set(1)
    output_path.parent.mkdir(parents=True, exist_ok=True)
    bpy.ops.wm.save_as_mainfile(filepath=str(output_path))


parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('modelo', type=Path)
parser.add_argument('saida', type=Path)
if __name__ == '__main__':
    arguments = parser.parse_args(sys.argv[sys.argv.index('--') + 1:])
    create_scene(arguments.modelo.resolve(), arguments.saida.resolve())
