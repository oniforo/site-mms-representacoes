import { Action, Container, Eyebrow } from './Utils'

import brands from '../data/brands.json'

// The rail is the argument: factory, representative, jobsite — nothing in between.
const Rail = ({ rail }) => (
    <div className='border-2 border-white/15 p-6 sm:p-8'>
        <p className='label text-white/60'>Da fábrica à obra</p>

        <ol className='relative mt-8'>
            {
                rail.nodes.map((node, i) => {
                    const last = i === rail.nodes.length - 1
                    const detail = node.from === 'brands'
                        ? brands.map(brand => brand.nome).join(' · ')
                        : node.detail

                    return (
                        <li key={node.label} className={`relative pl-10 ${last ? '' : 'pb-10'}`}>
                            <span
                                className='rail-node absolute left-0 top-1 h-4 w-4 bg-signal'
                                style={{ animationDelay: `${400 + i * 200}ms` }}
                                aria-hidden='true'
                            />
                            {
                                !last &&
                                <span
                                    className='rail-y absolute bottom-0 left-[7px] top-6 w-0.5 bg-white/30'
                                    style={{ animationDelay: `${500 + i * 200}ms` }}
                                    aria-hidden='true'
                                />
                            }
                            <p className='wdth-wide text-lg font-extrabold uppercase tracking-tight sm:text-xl'>
                                {node.label}
                            </p>
                            <p className='mt-1 font-mono text-sm text-white/70'>{detail}</p>
                        </li>
                    )
                })
            }
        </ol>

        <p className='mt-8 border-t border-white/15 pt-6 font-mono text-sm text-white/70'>
            {rail.caption}
        </p>
    </div>
)

const Hero = ({ hero, portfolio }) => (
    <section id='home' className='on-ink bg-ink text-white'>
        <Container>
            <div className='grid gap-14 py-20 sm:py-28 lg:grid-cols-12 lg:gap-16'>

                <div className='lg:col-span-7'>
                    <Eyebrow tone='ink'>{hero.eyebrow}</Eyebrow>

                    <h1 className='wdth-expanded mt-8 text-[2rem] font-extrabold uppercase leading-[1.03] tracking-tight sm:text-5xl lg:text-6xl'>
                        {hero.title}
                    </h1>

                    <p className='mt-8 max-w-measure text-lg leading-relaxed text-white/75'>
                        {hero.lede}
                    </p>

                    <div className='mt-10 flex flex-col gap-4 sm:flex-row'>
                        <Action href='#contact'>{hero.primary}</Action>
                        <Action
                            href={portfolio.link}
                            variant='ghostLight'
                            target='_blank'
                            rel='noopener noreferrer'
                        >
                            {hero.secondary}
                        </Action>
                    </div>
                </div>

                <div className='lg:col-span-5'>
                    <Rail rail={hero.rail} />
                </div>

            </div>
        </Container>
    </section>
)

export default Hero
