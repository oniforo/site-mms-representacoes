import Image from 'next/image'

import logo from '../images/icons/logo.png'

export const Logo = () => {
    return (
        <a href='#home' className='rounded-2xl text-center p-2 mx-auto'>
            <Image src={logo} width={120} height={100} />
        </a>
    )
}

export const Section = ({ children, className, id }) => {
    return (
        <section className={`py-16 snap-start ${className}`} id={id}>
            <Container>
                {children}
            </Container>
        </section>
    )
}

export const Container = ({ children }) => {
    return (
        <div className='max-w-screen-xl mx-auto'>
            {children}
        </div>
    )
}

export const Stats = ({ title, subtitle }) => {
    return (
        <div className='text-center'>
            <div className='text-3xl font-bold mb-2'>{title}</div>
            <div className='text-xl'>{subtitle}</div>
        </div>
    )
}

export const TextHighlight = ({ children }) => {
    return (
        <span className='font-bold text-blue-700 underline decoration-blue-400 decoration-2'>
            {children}
        </span>
    )
}

export const HighlightedSection = ({ data }) => {
    let acc = 0
    return (
        <Section className='bg-gray-300'>
            <div className='text-center text-xl mx-8'>
                {
                    data.highlights.map((hl, i) => {
                        const stt = data.text.indexOf(hl)
                        const end = stt + hl.length
                        const normalText = data.text.substring(acc, stt)
                        acc = end
                        return <span key={i}>
                            {normalText}
                            <TextHighlight>{data.text.substring(acc, stt)}</TextHighlight>
                        </span>
                    })
                }
                <span>{data.text.substring(acc, data.text.length)}</span>
            </div>
        </Section>
    )
}

export const ContactInfo = () => (
    <div className='border-t mx-auto py-4 text-sm text-center w-96'>
        <div>Desenvolvido por Gabriel Orofino</div>
        <div className='flex justify-center mt-1'>
            <Image className='cursor-pointer' src='/social/nextjs.svg' width={24} height={24} onClick={() => window.open('https://nextjs.org/')} />
            <div className='mx-2'>|</div>
            <Image className='cursor-pointer' src='/social/linkedin.svg' width={24} height={24} onClick={() => window.open('https://linkedin.com/in/g-orofino')} />
            <a href='mailto:g.orofino@protonmail.com'>
                <Image className='cursor-pointer' src='/social/mail.svg' width={24} height={24} />
            </a>
        </div>
    </div>
)