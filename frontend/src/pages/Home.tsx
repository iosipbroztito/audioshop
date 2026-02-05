import { GlitchText } from '../styles/LinkStyles'
import reactLogo from '../assets/react.svg'
import viteLogo from '/vite.svg'

export const Home = () => {
  const Logos = () => (
    <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
  )

  return (
    <>
      <Logos />
      <GlitchText data-text="Vite + React">Vite + React</GlitchText>
      <div className="card">
        <p>Главная страница приложения</p>
      </div>
    </>
  )
}

