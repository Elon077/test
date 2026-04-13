import { useEffect, useRef } from "react"
import MagicRings from "./MagicRings"

const SCENES = [
  {
    gid: "sc1",
    ids: ["s1p1", "s1p2", "s1p3", "s1p4", "s1p5", "s1p6", "s1p7"],
  },
  {
    gid: "sc2",
    ids: ["s2p1", "s2p2", "s2p3", "s2p4", "s2p5", "s2p6", "s2p7", "s2p8", "s2p9"],
  },
  {
    gid: "sc3",
    ids: ["s3p1", "s3p2", "s3p3", "s3p4", "s3p5", "s3p6", "s3p7", "s3p8", "s3p9"],
  },
]

function getLen(el: SVGGeometryElement): number {
  try {
    return el.getTotalLength()
  } catch {
    const w = parseFloat((el as SVGRectElement).getAttribute("width") ?? "0")
    const h = parseFloat((el as SVGRectElement).getAttribute("height") ?? "0")
    return 2 * (w + h)
  }
}

export default function ExtAdsLoader() {
  const running = useRef(true)

  useEffect(() => {
    const delay = (ms: number) => new Promise((r) => setTimeout(r, ms))

    function g(id: string) {
      return document.getElementById(id) as unknown as SVGGeometryElement | null
    }

    function hideAll() {
      SCENES.forEach((sc) => {
        document.getElementById(sc.gid)?.setAttribute("opacity", "0")
        sc.ids.forEach((id) => {
          const el = g(id)
          if (!el) return
          const len = getLen(el)
          el.style.transition = "none"
          el.style.strokeDasharray = String(len)
          el.style.strokeDashoffset = String(len)
        })
      })
    }

    async function drawIn(ids: string[]) {
      await Promise.all(
        ids.map(
          (id, i) =>
            new Promise<void>((res) => {
              setTimeout(() => {
                const el = g(id)
                if (!el) return res()
                el.style.transition =
                  "stroke-dashoffset 0.55s cubic-bezier(0.22,1,0.36,1)"
                el.style.strokeDashoffset = "0"
                setTimeout(res, 580)
              }, i * 100)
            })
        )
      )
    }

    async function eraseOut(ids: string[]) {
      await Promise.all(
        ids.map(
          (id, i) =>
            new Promise<void>((res) => {
              setTimeout(() => {
                const el = g(id)
                if (!el) return res()
                const len = getLen(el)
                el.style.transition = "stroke-dashoffset 0.45s ease-in"
                el.style.strokeDashoffset = String(-len)
                setTimeout(res, 480)
              }, i * 80)
            })
        )
      )
    }

    async function loop() {
      while (running.current) {
        for (const sc of SCENES) {
          hideAll()
          document.getElementById(sc.gid)?.setAttribute("opacity", "1")
          await delay(150)
          await drawIn(sc.ids)
          await delay(1000)
          await eraseOut(sc.ids)
          await delay(350)
        }
      }
    }

    loop()
    return () => {
      running.current = false
    }
  }, [])

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100vh",
        background: "#161414",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <MagicRings
          color="#fc42ff"
          colorTwo="#42fcff"
          ringCount={6}
          speed={1}
          attenuation={10}
          lineThickness={2}
          baseRadius={0.35}
          radiusStep={0.1}
          scaleRate={0.1}
          opacity={0.4}
          blur={0}
          noiseAmount={0.1}
          rotation={0}
          ringGap={1.5}
          fadeIn={0.7}
          fadeOut={0.5}
          followMouse={false}
          mouseInfluence={0.2}
          hoverScale={1.2}
          parallax={0.05}
          clickBurst={false}
        />
      </div>

      <svg
        width="340"
        height="160"
        viewBox="0 0 340 160"
        xmlns="http://www.w3.org/2000/svg"
        overflow="visible"
        style={{ position: "relative", zIndex: 1 }}
      >
        {/* SCENE 1: API Key */}
        <g id="sc1" opacity="0" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path id="s1p1" d="M110 80 L230 80" />
          <path id="s1p2" d="M110 80 C110 55 150 55 150 80" />
          <path id="s1p3" d="M150 80 C150 55 190 55 190 80" />
          <path id="s1p4" d="M220 73 L220 87" />
          <path id="s1p5" d="M230 76 L230 84" />
          <path id="s1p6" d="M200 80 L200 90 L208 90 L208 80" />
          <path id="s1p7" d="M212 80 L212 95 L220 95 L220 80" />
        </g>

        {/* SCENE 2: Signal / Broadcast */}
        <g id="sc2" opacity="0" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round">
          <circle id="s2p1" cx="170" cy="80" r="8" />
          <path id="s2p2" d="M148 58 A31 31 0 0 1 192 58" />
          <path id="s2p3" d="M148 102 A31 31 0 0 0 192 102" />
          <path id="s2p4" d="M132 42 A54 54 0 0 1 208 42" />
          <path id="s2p5" d="M132 118 A54 54 0 0 0 208 118" />
          <path id="s2p6" d="M116 26 A77 77 0 0 1 224 26" />
          <path id="s2p7" d="M116 134 A77 77 0 0 0 224 134" />
          <line id="s2p8" x1="60" y1="80" x2="162" y2="80" />
          <line id="s2p9" x1="178" y1="80" x2="280" y2="80" />
        </g>

        {/* SCENE 3: Bar chart / Earnings */}
        <g id="sc3" opacity="0" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <line id="s3p1" x1="80" y1="120" x2="260" y2="120" />
          <line id="s3p2" x1="80" y1="120" x2="80" y2="40" />
          <rect id="s3p3" x="95" y="90" width="22" height="30" rx="2" />
          <rect id="s3p4" x="128" y="70" width="22" height="50" rx="2" />
          <rect id="s3p5" x="161" y="52" width="22" height="68" rx="2" />
          <rect id="s3p6" x="194" y="60" width="22" height="60" rx="2" />
          <rect id="s3p7" x="227" y="44" width="22" height="76" rx="2" />
          <path id="s3p8" d="M106 85 L139 65 L172 46 L205 54 L238 38" />
          <path id="s3p9" d="M232 32 L238 38 L244 32" />
        </g>
      </svg>
    </div>
  )
}
