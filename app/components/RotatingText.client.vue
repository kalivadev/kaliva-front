<template>
  <div ref="container" class="flex justify-center"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as THREE from 'three'
import { TTFLoader } from 'three/examples/jsm/loaders/TTFLoader.js'
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js'
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js'

const props = defineProps({
  text: {
    type: String,
    required: true,
    default: '5'
  },
  size: {
    type: Number,
    default: 80
  },
  color: {
    type: String,
    default: '#000000'
  },
  width: {
    type: Number,
    default: 400
  },
  height: {
    type: Number,
    default: 400
  },
  autoRotate: {
    type: Boolean,
    default: true
  },
  rotationSpeed: {
    type: Number,
    default: 0.02
  },
  fontPath: {
    type: String,
    default: '/fonts/Quicksand-Bold.ttf'
  }
})

const container = ref(null)
let scene, camera, renderer, mesh, animationId

const createScene = () => {
  if (!container.value) return

  // Cleanup previous scene if exists
  if (renderer) {
    cancelAnimationFrame(animationId)
    renderer.dispose()
    container.value.innerHTML = ''
  }

  // Scene / camera / renderer
  scene = new THREE.Scene()
  camera = new THREE.PerspectiveCamera(50, props.width / props.height, 0.1, 1000)
  renderer = new THREE.WebGLRenderer({alpha: true, antialias: true})
  renderer.setSize(props.width, props.height)
  renderer.setPixelRatio(window.devicePixelRatio)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.useLegacyLights = false
  container.value.appendChild(renderer.domElement)

  const ttfLoader = new TTFLoader()
  const fontLoader = new FontLoader()

  ttfLoader.load(
      props.fontPath,
      typefaceJson => {
        const font = fontLoader.parse(typefaceJson)

        const textGeo = new TextGeometry(props.text, {
          font,
          size: props.size,
          height: 10,
          depth: 10,
          curveSegments: 4,
          bevelThickness: 2,
          bevelSize: 1.5,
          bevelEnabled: true
        })

        // Center and compute normals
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

        // Material
        const mat = new THREE.MeshStandardMaterial({
          color: props.color,
          metalness: 0.2,
          roughness: 0.4
        })

        mesh = new THREE.Mesh(textGeo, mat)
        mesh.castShadow = true
        mesh.receiveShadow = true
        scene.add(mesh)

        // Lighting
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

        // Animation
        const animate = () => {
          animationId = requestAnimationFrame(animate)
          if (props.autoRotate && mesh) {
            mesh.rotation.y += props.rotationSpeed
          }
          renderer.render(scene, camera)
        }
        animate()
      },
      undefined,
      err => console.error('TTFLoader failed:', err)
  )
}

onMounted(() => {
  createScene()
})

// Recreate scene when text changes
watch(() => props.text, () => {
  createScene()
})

onUnmounted(() => {
  if (animationId) {
    cancelAnimationFrame(animationId)
  }
  if (renderer) {
    renderer.dispose()
  }
})
</script>
