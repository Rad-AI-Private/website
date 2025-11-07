"use client"

import React, { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface AuroraBackgroundProps extends React.HTMLProps<HTMLDivElement> {
	children: ReactNode
	showRadialGradient?: boolean
}

export function AuroraBackground({
	className,
	children,
	showRadialGradient = true,
	...props
}: AuroraBackgroundProps) {
	return (
		<div
			className={cn(
				"relative flex flex-col min-h-[70vh] md:min-h-[80vh] items-center justify-center bg-background text-foreground transition-bg overflow-hidden",
				className
			)}
			{...props}
		>
			<div className="absolute inset-0 overflow-hidden pointer-events-none">
				<div
					className={cn(
						`[--white-gradient:repeating-linear-gradient(100deg,white_0%,white_7%,transparent_10%,transparent_12%,white_16%)]
						[--dark-gradient:repeating-linear-gradient(100deg,black_0%,black_7%,transparent_10%,transparent_12%,black_16%)]
						[--aurora:repeating-linear-gradient(100deg,hsl(var(--primary))_10%,hsl(var(--secondary)/0.7)_15%,hsl(var(--primary)/0.7)_20%,hsl(var(--secondary)/0.6)_25%,hsl(var(--primary)/0.8)_30%)]
						[background-image:var(--white-gradient),var(--aurora)]
						dark:[background-image:var(--dark-gradient),var(--aurora)]
						[background-size:300%,_200%]
						[background-position:50%_50%,50%_50%]
						filter blur-[10px] invert dark:invert-0
						after:content-["""] after:absolute after:inset-0 after:[background-image:var(--white-gradient),var(--aurora)]
						after:dark:[background-image:var(--dark-gradient),var(--aurora)]
						after:[background-size:200%,_100%]
						after:animate-aurora after:[background-attachment:fixed] after:mix-blend-difference
						absolute -inset-[10px] opacity-50 will-change-transform`,
						showRadialGradient &&
							`[mask-image:radial-gradient(ellipse_at_100%_0%,black_10%,transparent_70%)]`
					)}
				/>
			</div>
			{children}
		</div>
	)
}

export default AuroraBackground





