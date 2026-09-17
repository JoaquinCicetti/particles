import { useThree } from '@react-three/fiber'
import { EffectComposer, Bloom, Vignette, Noise } from '@react-three/postprocessing'
import { HalfFloatType, UnsignedByteType } from 'three'
import { useSceneTheme } from './theme'

/**
 * Bloom carries the holographic glow; vignette + noise add the cinematic
 * finish. True DepthOfField is intentionally omitted — additive particles
 * don't write depth, so the particle shader fakes bokeh instead (size and
 * alpha scale with distance from the camera's focus plane).
 *
 * The composer renders into half-float buffers, which WebGL2 can only draw
 * into with a float colour-buffer extension. Plenty of Android GPUs ship
 * without one, and there the incomplete framebuffer drew nothing at all — so
 * those fall back to 8-bit buffers: a little banding in the glow, but a scene.
 */
export default function Effects() {
  const floatBuffers = useThree(
    (s) => s.gl.extensions.has('EXT_color_buffer_half_float') || s.gl.extensions.has('EXT_color_buffer_float'),
  )
  // over the light ground there is no glow to bloom (the ground itself would),
  // and the vignette and grain go lighter (scene/theme)
  const { dark } = useSceneTheme()
  return (
    <EffectComposer multisampling={0} frameBufferType={floatBuffers ? HalfFloatType : UnsignedByteType}>
      {dark ? <Bloom mipmapBlur intensity={0.6} luminanceThreshold={0.45} luminanceSmoothing={0.2} /> : <></>}
      <Noise premultiply opacity={dark ? 0.35 : 0.18} />
      <Vignette offset={0.3} darkness={dark ? 0.6 : 0.22} />
    </EffectComposer>
  )
}
