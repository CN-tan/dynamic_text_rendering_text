import React, { useState, useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Sky, Text } from '@react-three/drei'
import { MeshBasicMaterial } from 'three'
import Stats from "three/examples/jsm/libs/stats.module.js"

// 文字组件
function Texts() {
  const [data, setData] = useState([])
  const statsRef = useRef(null)

  useEffect(() => {
    // 初始化 Stats 面板
    const stats = new Stats()
    stats.dom.style.cssText = "position:absolute;top:0px;left:500px;"
    document.body.appendChild(stats.dom)
    statsRef.current = stats

    // 定时更新数据
    const interval = setInterval(() => {
      const d = []
      const rand = () => (Math.random() - 0.5) * 6
      for (let i = 0; i < 3000; i++) {
        const color = Math.round(Math.random() * 0xffffff)
        d.push({
          position: [rand(), rand(), rand()],
          text: '#' + color.toString(16).toUpperCase(),
          color
        })
      }
      setData(d)
    }, 125)

    return
  }, [])

  // 每帧更新 Stats
  useFrame(() => {
    statsRef.current?.update()
  })

  return (
    <group>
      {data.map((d, i) => (
        <Text key={i} fontSize={0.25} position={d.position} color={d.color}>
          {d.text}
        </Text>
      ))}
    </group>
  )
}

// 入口
const root = createRoot(document.getElementById('root'))
root.render(
  <Canvas>
    <Sky />
    <OrbitControls />
    <Texts />
  </Canvas>
)