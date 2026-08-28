import Image from 'next/image'

import { Container, Highlighted } from './Utils'

// Two registers for the same device: a full-bleed dark band, and a quiet light one.
const Quote = ({ quote, photo }) => {
    if (photo) {
        return (
            <section className='on-ink relative isolate overflow-hidden bg-ink py-20 text-white sm:py-28'>
                <Image
                    src={photo}
                    alt=''
                    fill
                    sizes='100vw'
                    className='-z-10 object-cover opacity-25'
                />
                <Container>
                    <p className='max-w-4xl text-xl leading-relaxed sm:text-2xl sm:leading-relaxed'>
                        <Highlighted
                            text={quote.text}
                            highlights={quote.highlights}
                            markClassName='text-white underline decoration-signal decoration-2 underline-offset-4'
                        />
                    </p>
                </Container>
            </section>
        )
    }

    return (
        <section className='bg-white py-16 sm:py-20'>
            <Container>
                <p className='mx-auto max-w-3xl text-center text-lg leading-relaxed sm:text-xl sm:leading-relaxed'>
                    <Highlighted
                        text={quote.text}
                        highlights={quote.highlights}
                        markClassName='font-semibold text-brand underline decoration-signal decoration-2 underline-offset-4'
                    />
                </p>
            </Container>
        </section>
    )
}

export default Quote
