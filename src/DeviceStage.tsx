// Viewer chrome only (not app UI): identical phone frames, scaled to fit the window, no page scroll.
import { type ReactNode, useLayoutEffect, useRef, useState } from 'react'
import './shell.css'

interface StagePhone {
  readonly key: string
  readonly label: string
  readonly render: (device: DeviceSize) => ReactNode
}

interface DeviceStageProps {
  readonly toolbar: ReactNode
  readonly phones: readonly StagePhone[]
}

/** Same logical size for both platforms. */
const DEVICE: DeviceSize = { width: 393, height: 852 }
const BEZEL = 12
const GAP = 48
const CAPTION = 28
const PAD = 16
const MIN_SCALE = 0.1
const FRAME_WIDTH = DEVICE.width + BEZEL * 2
const FRAME_HEIGHT = DEVICE.height + BEZEL * 2

export interface DeviceSize {
  readonly width: number
  readonly height: number
}

export function DeviceStage({ toolbar, phones }: DeviceStageProps): ReactNode {
  const stageRef = useRef<HTMLElement>(null)
  const [scale, setScale] = useState(0)
  const phoneCount = phones.length

  useLayoutEffect(() => {
    const stage = stageRef.current
    if (stage === null) {
      return
    }
    const fitToWindow = (): void => {
      const { width, height } = stage.getBoundingClientRect()
      const byHeight = (height - PAD * 2 - CAPTION) / FRAME_HEIGHT
      const byWidth = (width - PAD * 2 - GAP * (phoneCount - 1)) / (FRAME_WIDTH * phoneCount)
      setScale(Math.max(MIN_SCALE, Math.min(byHeight, byWidth)))
    }
    const observer = new ResizeObserver(fitToWindow)
    observer.observe(stage)
    fitToWindow()
    return (): void => {
      observer.disconnect()
    }
  }, [phoneCount])

  return (
    <div className="stage-root">
      <header className="stage-toolbar">{toolbar}</header>
      <main ref={stageRef} className="stage" style={{ gap: GAP, padding: PAD }}>
        {scale > 0 &&
          phones.map((phone) => (
            <figure key={phone.key} className="stage-phone">
              <figcaption style={{ height: CAPTION }}>{phone.label}</figcaption>
              <div style={{ width: FRAME_WIDTH * scale, height: FRAME_HEIGHT * scale }}>
                <div
                  className="stage-frame"
                  style={{
                    width: FRAME_WIDTH,
                    height: FRAME_HEIGHT,
                    borderWidth: BEZEL,
                    transform: `scale(${scale})`,
                    transformOrigin: 'top left',
                  }}
                >
                  {phone.render(DEVICE)}
                </div>
              </div>
            </figure>
          ))}
      </main>
    </div>
  )
}
