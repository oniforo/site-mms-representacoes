import Image from 'next/image'

import logoColor from '../images/icons/logo-color.png'
import logoWhite from '../images/icons/logo-white.png'

export const Logo = ({ variant = 'color', className = 'h-8 w-auto', priority = false }) => (
    <Image
        src={variant === 'white' ? logoWhite : logoColor}
        alt='MMS Representações'
        className={className}
        priority={priority}
    />
)

export const Container = ({ children, className = '' }) => (
    <div className={`mx-auto w-full max-w-screen-xl px-6 sm:px-8 ${className}`}>
        {children}
    </div>
)

const tones = {
    white: 'bg-white text-ink',
    paper: 'bg-paper text-ink',
    ink: 'bg-ink text-white on-ink',
    brand: 'bg-brand text-white on-ink',
}

export const Section = ({ children, id, tone = 'white', className = '' }) => (
    <section id={id} className={`${tones[tone]} py-20 sm:py-28 ${className}`}>
        <Container>{children}</Container>
    </section>
)

// The orange square is the rail node from the hero, reused as the section marker.
// Orange text only clears contrast on ink; on the indigo field the label goes white.
const eyebrowTones = {
    light: 'text-brand',
    ink: 'text-signal',
    brand: 'text-white',
}

export const Eyebrow = ({ children, tone = 'light' }) => (
    <p className={`label flex items-center gap-3 ${eyebrowTones[tone]}`}>
        <span className='h-2 w-2 shrink-0 bg-signal' aria-hidden='true' />
        {children}
    </p>
)

export const Title = ({ children, className = '' }) => (
    <h2 className={`wdth-expanded mt-6 text-3xl font-extrabold uppercase leading-[1.1] tracking-tight sm:text-5xl ${className}`}>
        {children}
    </h2>
)

const actions = {
    // signal + ghostLight sit on dark fields, ghostDark on light ones, plain on brand indigo.
    signal: 'bg-signal text-ink hover:bg-white',
    ghostLight: 'border-2 border-white/60 text-white hover:bg-white hover:text-ink',
    ghostDark: 'border-2 border-ink text-ink hover:bg-ink hover:text-white',
    plain: 'bg-white text-brand hover:bg-signal hover:text-ink',
}

export const Action = ({ children, href, variant = 'signal', className = '', ...rest }) => (
    <a
        href={href}
        className={`inline-flex items-center justify-center px-6 py-4 font-mono text-sm font-semibold uppercase tracking-label transition-colors ${actions[variant]} ${className}`}
        {...rest}
    >
        {children}
    </a>
)

export const Stat = ({ value, label }) => (
    <div className='border-t-2 border-ink pt-4'>
        <div className='font-mono text-3xl font-semibold tabular-nums sm:text-4xl'>{value}</div>
        <div className='label mt-2 text-steel'>{label}</div>
    </div>
)

// Wraps each highlighted phrase in <mark> without disturbing the surrounding copy.
export const Highlighted = ({ text, highlights, markClassName }) => {
    const parts = []
    let cursor = 0

    highlights.forEach((phrase, i) => {
        const start = text.indexOf(phrase, cursor)
        if (start === -1) return
        parts.push(<span key={`text-${i}`}>{text.slice(cursor, start)}</span>)
        parts.push(
            <mark key={`mark-${i}`} className={`bg-transparent ${markClassName}`}>
                {phrase}
            </mark>
        )
        cursor = start + phrase.length
    })

    parts.push(<span key='text-end'>{text.slice(cursor)}</span>)
    return parts
}
