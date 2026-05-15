import { Outlet } from 'react-router-dom'
import TabBar from '../ui/TabBar'
import { useAudio } from '../../context/AudioContext'
import MiniPlayer from '../features/AudioPlayer'

export default function AppLayout() {
  const { currentAudio } = useAudio()

  return (
    <div className="app-container relative">
      <main
        className="min-h-[100dvh]"
        style={{ paddingBottom: currentAudio ? 140 : 100 }}
      >
        <Outlet />
      </main>
      {currentAudio && <MiniPlayer />}
      <TabBar />
    </div>
  )
}
