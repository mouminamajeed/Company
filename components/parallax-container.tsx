"use client"

import { useScroll, useTransform, motion } from "framer-motion"
import { useRef } from "react"

interface ParallaxContainerProps {
    children: React.ReactNode
    offset?: number
}

export function ParallaxContainer({ children, offset = 50 }: ParallaxContainerProps) {
    const ref = useRef(null)
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    })

    const y = useTransform(scrollYProgress, [0, 1], [-offset, offset])

    return (
        <div ref={ref} className="overflow-hidden">
            <motion.div style={{ y }}>{children}</motion.div>
        </div>
    )
}
