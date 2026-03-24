<template>
  <div ref="container" class="flex justify-center"></div>
</template>

<script setup>
import * as THREE from 'three'
import { TTFLoader } from 'three/examples/jsm/loaders/TTFLoader.js'
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js'
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js'

const container = ref(null)

let renderer = null
let animationFrameId = null
let isVisible = false
let intersectionObs = null

onMounted(() => {
  if (!container.value) return

  // Scene / camera / renderer
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 1000)
  renderer = new THREE.WebGLRenderer({alpha: true, antialias: true})
  renderer.setSize(400, 400)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.outputEncoding = THREE.sRGBEncoding
  renderer.physicallyCorrectLights = true
  container.value.appendChild(renderer.domElement)

  // IntersectionObserver: pause Three.js render when not visible
  intersectionObs = new IntersectionObserver(
    (entries) => { isVisible = entries[0].isIntersecting; },
    { threshold: 0 }
  );
  intersectionObs.observe(container.value);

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

        const mat = new THREE.MeshStandardMaterial({
          color: 0x000000,
          metalness: 0.2,
          roughness: 0.4
        })

        const mesh = new THREE.Mesh(textGeo, mat)
        mesh.castShadow = true
        mesh.receiveShadow = true
        scene.add(mesh)

        const hemi = new THREE.HemisphereLight(0xffffff, 0xffffff, 0.6)
        scene.add(hemi)

        const dir = new THREE.DirectionalLight(0xffffff, 1.0)
        dir.position.set(30, 50, 50)
        dir.castShadow = true
        scene.add(dir)

        const point = new THREE.PointLight(0xffeecc, 0.5, 200)
        point.position.set(-40, -20, 60)
        scene.add(point)

        scene.add(new THREE.AmbientLight(0xffffff, 0.3))

        camera.position.z = 150

        const animate = () => {
          animationFrameId = requestAnimationFrame(animate)
          // Skip rendering when not visible
          if (!isVisible) return
          mesh.rotation.y += 0.02
          renderer.render(scene, camera)
        }
        animate()
      },
      undefined,
      err => console.error('TTFLoader failed:', err)
  )
})

onUnmounted(() => {
  if (animationFrameId) cancelAnimationFrame(animationFrameId)
  if (intersectionObs) intersectionObs.disconnect()
  if (renderer) {
    renderer.dispose()
    renderer = null
  }
})
</script>
