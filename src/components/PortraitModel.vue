<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
const dushkoModelUrl = `${import.meta.env.BASE_URL}dushko_buba_color.glb`

const mountEl = ref<HTMLElement | null>(null)
const loadError = ref(false)
const isModelLoading = ref(true)
const loadProgress = ref<number | null>(null)

let renderer: THREE.WebGLRenderer | null = null
let scene: THREE.Scene | null = null
let camera: THREE.PerspectiveCamera | null = null
let model: THREE.Group | null = null
let frameId = 0
let resizeObserver: ResizeObserver | null = null

const disposeModelAssets = () => {
  if (!model) {
    return
  }

  const geometries = new Set<THREE.BufferGeometry>()
  const materials = new Set<THREE.Material>()
  const textures = new Set<THREE.Texture>()

  model.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) {
      return
    }

    geometries.add(object.geometry)
    const meshMaterials = Array.isArray(object.material) ? object.material : [object.material]
    meshMaterials.forEach((material) => {
      materials.add(material)
      Object.values(material).forEach((value) => {
        if (value instanceof THREE.Texture) {
          textures.add(value)
        }
      })
    })
  })

  geometries.forEach((geometry) => geometry.dispose())
  textures.forEach((texture) => texture.dispose())
  materials.forEach((material) => material.dispose())
}

const render = () => {
  if (!renderer || !scene || !camera) {
    return
  }

  if (model && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    model.rotation.y += 0.002
  }

  renderer.render(scene, camera)
  frameId = window.requestAnimationFrame(render)
}

onMounted(() => {
  if (!mountEl.value) {
    return
  }

  const width = mountEl.value.clientWidth
  const height = mountEl.value.clientHeight

  scene = new THREE.Scene()
  camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100)
  camera.position.set(0, 0.15, 5)

  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setSize(width, height)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.1
  mountEl.value.appendChild(renderer.domElement)

  scene.add(new THREE.HemisphereLight(0xfff4dc, 0x221111, 2.2))

  const keyLight = new THREE.DirectionalLight(0xffe7bd, 3)
  keyLight.position.set(3, 4, 5)
  scene.add(keyLight)

  const rimLight = new THREE.DirectionalLight(0xd4af37, 2.5)
  rimLight.position.set(-4, 2, -3)
  scene.add(rimLight)

  resizeObserver = new ResizeObserver(() => {
    if (!mountEl.value || !renderer || !camera) {
      return
    }

    const nextWidth = mountEl.value.clientWidth
    const nextHeight = mountEl.value.clientHeight
    camera.aspect = nextWidth / nextHeight
    camera.updateProjectionMatrix()
    renderer.setSize(nextWidth, nextHeight)
  })
  resizeObserver.observe(mountEl.value)

  new GLTFLoader().load(
    dushkoModelUrl,
    (gltf) => {
      isModelLoading.value = false
      loadProgress.value = 100
      model = gltf.scene
      scene?.add(model)

      const box = new THREE.Box3().setFromObject(model)
      const size = box.getSize(new THREE.Vector3())
      const center = box.getCenter(new THREE.Vector3())

      model.position.sub(center)

      const fittedHeight = Math.max(size.y, 0.01)
      const scale = 2.2 / fittedHeight
      model.scale.setScalar(scale)

      model.position.y += size.y * scale * 0.08
      model.rotation.y = -0.18
      render()
    },
    (event) => {
      loadProgress.value = event.total > 0
        ? Math.min(100, Math.round((event.loaded / event.total) * 100))
        : null
    },
    () => {
      isModelLoading.value = false
      loadError.value = true
    },
  )
})

onUnmounted(() => {
  window.cancelAnimationFrame(frameId)
  resizeObserver?.disconnect()
  disposeModelAssets()

  if (renderer) {
    renderer.dispose()
    renderer.domElement.remove()
  }

  scene = null
  camera = null
  model = null
  renderer = null
})
</script>

<template>
  <div ref="mountEl" class="portrait-model" role="group" aria-label="Interactive 3D portrait of Dushko Sofronievski">
    <div v-if="isModelLoading && !loadError" class="portrait-model__loading" role="status">
      <span class="portrait-model__loading-label">LOADING 3D PORTRAIT</span>
      <div
        class="portrait-model__progress"
        role="progressbar"
        aria-label="3D portrait download progress"
        aria-valuemin="0"
        aria-valuemax="100"
        :aria-valuenow="loadProgress ?? undefined"
      >
        <span
          class="portrait-model__progress-fill"
          :class="{ 'is-indeterminate': loadProgress === null }"
          :style="loadProgress === null ? undefined : { width: `${loadProgress}%` }"
        />
      </div>
      <span v-if="loadProgress !== null" class="portrait-model__loading-value">{{ loadProgress }}%</span>
    </div>
    <span v-if="loadError" class="portrait-model__error">3D PORTRAIT OFFLINE</span>
  </div>
</template>
