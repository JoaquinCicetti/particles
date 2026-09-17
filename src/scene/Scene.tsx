import ParticleEngine from './particles/ParticleEngine'
import Structures from './Structures'
import Network from './Network'
import CameraRig from './CameraRig'
import Effects from './Effects'
import { useSceneTheme } from './theme'

export default function Scene({ started }: { started: boolean }) {
  const { bg, fog } = useSceneTheme()
  return (
    <>
      <color attach="background" args={[bg]} />
      <fogExp2 attach="fog" args={[fog, 0.024]} />
      <CameraRig started={started} />
      <Structures />
      <Network />
      <ParticleEngine />
      <Effects />
    </>
  )
}
