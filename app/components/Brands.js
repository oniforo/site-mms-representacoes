import Image from 'next/image'

import { Action, Eyebrow, Section, Title } from './Utils'

import brands from '../data/brands.json'

// Each factory is a catalogue row: the plate, the name, and the lines it actually supplies.
const Brand = ({ brand }) => (
    <li className='grid gap-6 border-t-2 border-ink py-8 sm:grid-cols-12 sm:gap-8 sm:py-10'>

        <div className='sm:col-span-3'>
            <div className='flex h-24 w-56 items-center justify-center bg-white p-5 sm:h-28 sm:w-full'>
                <Image
                    src={brand.logo}
                    alt={`Logo ${brand.nome}`}
                    width={500}
                    height={200}
                    className='max-h-full w-auto object-contain'
                />
            </div>
        </div>

        <div className='sm:col-span-3'>
            <h3 className='wdth-wide text-2xl font-extrabold uppercase tracking-tight text-brand sm:text-3xl'>
                {brand.nome}
            </h3>
        </div>

        <ul className='space-y-3 font-mono text-sm leading-snug sm:col-span-6'>
            {
                brand.bullets.map(bullet => (
                    <li key={bullet} className='flex gap-3'>
                        <span className='text-signal' aria-hidden='true'>—</span>
                        <span>{bullet}</span>
                    </li>
                ))
            }
        </ul>

    </li>
)

const Brands = ({ content, portfolio }) => (
    <Section id='portfolio' tone='paper'>

        <div className='flex flex-col justify-between gap-8 sm:flex-row sm:items-end'>
            <div>
                <Eyebrow>{content.eyebrow}</Eyebrow>
                <Title>{content.title}</Title>
            </div>
            <p className='label shrink-0 text-steel'>
                {brands.length} fábricas representadas
            </p>
        </div>

        <ul className='mt-14 border-b-2 border-ink'>
            {brands.map(brand => <Brand key={brand.nome} brand={brand} />)}
        </ul>

        <Action
            href={portfolio.link}
            variant='ghostDark'
            target='_blank'
            rel='noopener noreferrer'
            className='mt-12'
        >
            {content.action}
        </Action>

    </Section>
)

export default Brands
