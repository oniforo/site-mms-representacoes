'use client'

import { useEffect, useRef, useState } from 'react'

import { Container, Logo } from './Utils'
import { WhatsappIcon } from './Icons'
import { formatPhone, whatsappLink } from '../utils'

const Header = ({ data }) => {

    const [open, setOpen] = useState(false)
    const menu = useRef(null)

    useEffect(() => {
        if (!open) return

        const onKeyDown = event => {
            if (event.key === 'Escape') setOpen(false)
        }

        const onPointerDown = event => {
            if (menu.current && !menu.current.contains(event.target)) setOpen(false)
        }

        document.addEventListener('keydown', onKeyDown)
        document.addEventListener('mousedown', onPointerDown)

        return () => {
            document.removeEventListener('keydown', onKeyDown)
            document.removeEventListener('mousedown', onPointerDown)
        }
    }, [open])

    return (
        <header className='sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur'>
            <Container>
                <div className='flex h-16 items-center justify-between gap-6 sm:h-20'>

                    <a href='#home' className='shrink-0' aria-label='MMS Representações — início'>
                        <Logo className='h-7 w-auto sm:h-9' priority />
                    </a>

                    <nav className='hidden md:flex md:gap-8' aria-label='Seções'>
                        {
                            data.secoes.map(secao => (
                                <a
                                    key={secao.id}
                                    href={secao.id}
                                    className='label border-b-2 border-transparent py-1 text-steel transition-colors hover:border-signal hover:text-ink'
                                >
                                    {secao.nome}
                                </a>
                            ))
                        }
                    </nav>

                    <div className='relative shrink-0' ref={menu}>
                        <button
                            type='button'
                            onClick={() => setOpen(!open)}
                            aria-expanded={open}
                            aria-controls='rep-menu'
                            className='inline-flex items-center gap-3 border-2 border-ink bg-signal px-4 py-3 font-mono text-xs font-semibold uppercase tracking-label text-ink transition-colors hover:bg-ink hover:text-signal'
                        >
                            <WhatsappIcon className='h-4 w-4' />
                            <span className='hidden sm:inline'>Solicitar orçamento</span>
                            <span className='sm:hidden'>Orçamento</span>
                        </button>

                        {
                            open &&
                            <div
                                id='rep-menu'
                                className='absolute right-0 top-[calc(100%+0.5rem)] w-[19rem] border-2 border-ink bg-white shadow-[8px_8px_0_0_rgba(15,19,48,0.12)]'
                            >
                                <p className='label border-b border-line px-4 py-3 text-steel'>
                                    Escolha um representante
                                </p>
                                {
                                    data.whatsapp.contatos.map(contato => (
                                        <a
                                            key={contato.telefone}
                                            href={whatsappLink(contato.nome, contato.telefone)}
                                            target='_blank'
                                            rel='noopener noreferrer'
                                            className='flex items-center justify-between gap-4 border-b border-line px-4 py-3 transition-colors last:border-b-0 hover:bg-paper'
                                        >
                                            <span>
                                                <span className='block font-semibold'>{contato.nome}</span>
                                                <span className='block font-mono text-sm text-steel'>
                                                    {formatPhone(contato.telefone)}
                                                </span>
                                            </span>
                                            <WhatsappIcon className='h-5 w-5 text-brand' />
                                        </a>
                                    ))
                                }
                            </div>
                        }
                    </div>

                </div>
            </Container>
        </header>
    )
}

export default Header
