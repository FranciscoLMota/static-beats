import FaultyTerminal from './components/FaultyTerminal';
import FoggyGlass from './components/FoggyGlass';

import './App.css'

function App() {

  return (
    <>
      <div className="relative w-screen h-screen">
        <div className="absolute inset-0 -z-10">
          <FaultyTerminal
            scale={3}
            gridMul={[2, 1]}
            digitSize={1.2}
            timeScale={1}
            pause={false}
            scanlineIntensity={0.3}
            glitchAmount={1}
            flickerAmount={1}
            noiseAmp={1}
            chromaticAberration={0}
            dither={1}
            curvature={0.1}
            tint="#56827e"
            mouseReact={false}
            mouseStrength={0}
            pageLoadAnimation={true}
            brightness={1}
          />
        </div>

        <div className="flex items-start md:items-center w-full h-full font-clash py-5 text-white " >
          <div className="px-5 xl:px-12 py-6  px-10">
            <h1 className="text-3xl md:text-5xl text-white font-plank">Static Beats</h1>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>
            <FoggyGlass />
          </div>
        </div>
      </div>
    </>
  )
}

export default App
