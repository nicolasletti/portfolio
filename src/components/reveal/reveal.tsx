import { useEffect, useRef, useState, type ReactNode } from 'react'
import './reveal.css'

type RevealProps = {
	children: ReactNode
}

// Faz o conteúdo surgir (fade + subida) na primeira vez que entra na tela.
function Reveal({ children }: RevealProps) {
	const ref = useRef<HTMLDivElement>(null)
	const [visible, setVisible] = useState(false)

	useEffect(() => {
		const el = ref.current
		if (!el) return
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setVisible(true)
					// Só anima na primeira vez.
					observer.disconnect()
				}
			},
			{ threshold: 0.15 },
		)
		observer.observe(el)
		return () => observer.disconnect()
	}, [])

	return (
		<div ref={ref} className={`reveal${visible ? ' is-visible' : ''}`}>
			{children}
		</div>
	)
}

export default Reveal
