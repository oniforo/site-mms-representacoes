import Image from 'next/image'

import { Container, Logo } from './Utils'
import { mapsLink, year } from '../utils'

const columnTitle = 'label text-steel'

const Credit = () => (
    <div className='flex items-center gap-3 font-mono text-xs text-steel'>
        <span>Desenvolvido por Gabriel Orofino</span>
        <span className='flex items-center gap-2'>
            <a
                href='https://nextjs.org/'
                target='_blank'
                rel='noopener noreferrer'
                aria-label='Next.js'
                className='opacity-70 transition-opacity hover:opacity-100'
            >
                <Image src='/social/nextjs.svg' alt='' width={16} height={16} />
            </a>
            <a
                href='https://linkedin.com/in/g-orofino'
                target='_blank'
                rel='noopener noreferrer'
                aria-label='LinkedIn de Gabriel Orofino'
                className='opacity-70 transition-opacity hover:opacity-100'
            >
                <Image src='/social/linkedin.svg' alt='' width={16} height={16} />
            </a>
            <a
                href='mailto:g.orofino@protonmail.com'
                aria-label='E-mail de Gabriel Orofino'
                className='opacity-70 transition-opacity hover:opacity-100'
            >
                <Image src='/social/mail.svg' alt='' width={16} height={16} />
            </a>
        </span>
    </div>
)

const Footer = ({ data }) => {

    const endereco = data.meta.endereco.join(', ')

    return (
        <footer className='border-t-2 border-ink bg-paper'>
            <Container>

                <div className='grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4'>

                    <div>
                        <Logo className='h-9 w-auto' />
                        <p className='mt-6 font-mono text-sm text-steel'>{data.meta.nome}</p>
                    </div>

                    <nav aria-label='Rodapé'>
                        <p className={columnTitle}>Navegação</p>
                        <ul className='mt-4 space-y-2'>
                            {
                                data.secoes.map(secao => (
                                    <li key={secao.id}>
                                        <a href={secao.id} className='hover:text-brand hover:underline'>
                                            {secao.nome}
                                        </a>
                                    </li>
                                ))
                            }
                        </ul>
                    </nav>

                    <div>
                        <p className={columnTitle}>Onde estamos</p>
                        <a
                            href={mapsLink(endereco)}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='mt-4 block hover:text-brand hover:underline'
                        >
                            {data.meta.endereco.map(linha => <span key={linha} className='block'>{linha}</span>)}
                        </a>
                    </div>

                    <div>
                        <p className={columnTitle}>Redes sociais</p>
                        <ul className='mt-4 flex gap-4'>
                            {
                                data.social.map(social => (
                                    <li key={social.name}>
                                        <a
                                            href={social.link}
                                            target='_blank'
                                            rel='noopener noreferrer'
                                            aria-label={social.name}
                                            className='block opacity-80 transition-opacity hover:opacity-100'
                                        >
                                            <Image src={social.logo} alt='' width={32} height={32} />
                                        </a>
                                    </li>
                                ))
                            }
                        </ul>
                    </div>

                </div>

                <div className='flex flex-col gap-4 border-t border-line py-6 sm:flex-row sm:items-center sm:justify-between'>
                    <p className='font-mono text-xs text-steel'>
                        &copy; {year} {data.meta.nome} · CNPJ {data.meta.cnpj}
                    </p>
                    <Credit />
                </div>

            </Container>
        </footer>
    )
}

export default Footer
