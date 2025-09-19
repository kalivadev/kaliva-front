<template>
  <div ref="container" class="flex justify-center"></div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import * as THREE from 'three'
import { TTFLoader } from 'three/examples/jsm/loaders/TTFLoader.js'
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js'
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js'

const container = ref(null)

onMounted(() => {
  if (!container.value) return

  // Scene / camera / renderer
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 1000)
  const renderer = new THREE.WebGLRenderer({alpha: true, antialias: true})
  renderer.setSize(400, 400)
  renderer.setPixelRatio(window.devicePixelRatio)
  // improve lighting/color accuracy
  renderer.outputEncoding = THREE.sRGBEncoding
  renderer.physicallyCorrectLights = true
  container.value.appendChild(renderer.domElement)

  const ttfLoader = new TTFLoader()
  const fontLoader = new FontLoader()

  ttfLoader.load(
      '/fonts/Quicksand-Bold.ttf',
      typefaceJson => {
        const font = fontLoader.parse(typefaceJson)

        const textGeo = new TextGeometry('5', {
          font,
          size: 80,
          height: 10,
          depth: 10,
          curveSegments: 4,
          bevelThickness: 2,
          bevelSize: 1.5,
          bevelEnabled: true
        })


        // center + make sure normals exist for correct lighting
        textGeo.computeBoundingBox()
        if (typeof textGeo.center === 'function') {
          textGeo.center()
        } else {
          const bb = textGeo.boundingBox
          textGeo.translate(
              -(bb.max.x - bb.min.x) / 2,
              -(bb.max.y - bb.min.y) / 2,
              0
          )
        }
        textGeo.computeVertexNormals()

        // Material that reacts to lights
        const mat = new THREE.MeshStandardMaterial({
          color: 0x000000, // light color so lights are visible
          metalness: 0.2,
          roughness: 0.4
        })

        const mesh = new THREE.Mesh(textGeo, mat)
        mesh.castShadow = true
        mesh.receiveShadow = true
        scene.add(mesh)

        // Better lighting setup
        const hemi = new THREE.HemisphereLight(0xffffff, 0xffffff, 0.6)
        scene.add(hemi)

        const dir = new THREE.DirectionalLight(0xffffff, 1.0)
        dir.position.set(30, 50, 50)
        dir.castShadow = true
        scene.add(dir)

        const point = new THREE.PointLight(0xffeecc, 0.5, 200)
        point.position.set(-40, -20, 60)
        scene.add(point)

        // small ambient so shadows aren't pitch black
        scene.add(new THREE.AmbientLight(0xffffff, 0.3))

        camera.position.z = 150

        // simple auto-rotate
        const animate = () => {
          requestAnimationFrame(animate)
          mesh.rotation.y += 0.02
          renderer.render(scene, camera)
        }
        animate()
      },
      undefined,
      err => console.error('TTFLoader failed:', err)
  )
})
</script>
