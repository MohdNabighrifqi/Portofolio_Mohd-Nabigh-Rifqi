import { useEffect, useRef } from 'react'
import * as THREE from 'three'

type LogoOrbProps = {
    logoSrc: string
    className?: string
}

export function LogoOrb({ logoSrc, className }: LogoOrbProps) {
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const container = containerRef.current
        if (!container) return

        const width = container.clientWidth || 400
        const height = container.clientHeight || 400

        const scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000)
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
        renderer.setSize(width, height)
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
        container.appendChild(renderer.domElement)

        const group = new THREE.Group()
        scene.add(group)

        // Logo is a square 1:1 image. Unlit material keeps the source colors true (no lighting wash-out).
        const textureLoader = new THREE.TextureLoader()
        const logoTexture = textureLoader.load(logoSrc)
        logoTexture.colorSpace = THREE.SRGBColorSpace

        const planeGeom = new THREE.PlaneGeometry(3.2, 3.2)
        const planeMat = new THREE.MeshBasicMaterial({
            map: logoTexture,
            transparent: true,
            side: THREE.DoubleSide,
        })
        const corePhoto = new THREE.Mesh(planeGeom, planeMat)
        group.add(corePhoto)

        camera.position.z = 6

        // Mouse tilt is measured relative to the orb's own center, not the page.
        let mX = 0
        let mY = 0
        const handleMouseMove = (e: MouseEvent) => {
            const rect = container.getBoundingClientRect()
            const cx = rect.left + rect.width / 2
            const cy = rect.top + rect.height / 2
            mX = rect.width ? (e.clientX - cx) / (rect.width / 2) : 0
            mY = rect.height ? (e.clientY - cy) / (rect.height / 2) : 0
        }
        window.addEventListener('mousemove', handleMouseMove)

        let autoRotation = 0
        let frameId = 0
        const animate = () => {
            frameId = requestAnimationFrame(animate)
            autoRotation += 0.002
            group.position.y = Math.sin(Date.now() * 0.0008) * 0.1
            group.rotation.y = autoRotation + mX * 0.3
            group.rotation.x = mY * 0.2
            renderer.render(scene, camera)
        }
        animate()

        const handleResize = () => {
            const w = container.clientWidth || window.innerWidth
            const h = container.clientHeight || window.innerHeight
            camera.aspect = w / h
            camera.updateProjectionMatrix()
            renderer.setSize(w, h)
        }
        window.addEventListener('resize', handleResize)

        return () => {
            cancelAnimationFrame(frameId)
            window.removeEventListener('mousemove', handleMouseMove)
            window.removeEventListener('resize', handleResize)
            renderer.dispose()
            planeGeom.dispose()
            planeMat.dispose()
            logoTexture.dispose()
            container.removeChild(renderer.domElement)
        }
    }, [logoSrc])

    return <div ref={containerRef} className={className} />
}
