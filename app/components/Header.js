import { useState } from 'react'
import Image from 'next/image'

import { Container, Logo } from './Utils'
import { formatPhone, openLink } from '../utils'

import chevron from '../images/icons/chevron-right.svg'

const whatsapp = (name, phone) => {
    const url   = 'https://wa.me'
    const fname = name.split(' ')[0]
    const text  = `Olá, ${fname}! Gostaria de solicitar um orçamento.`
    const uri   = `${url}/${phone}?text=${text}`
    return encodeURI(uri)
}


const Header = ({ data }) => {

    const [ openPopup, setOpenPopup ] = useState(false)
    
    return (
        <header className='sticky top-0 bg-white border-b shadow-lg opacity-95'>
            <Container>
                <div className='flex py-4 px-8 justify-between gap-8 items-center h-24'>

                    <Logo />
                    <div className='hidden sm:flex flex-1 justify-around'>
                        {
                            data.secoes.map(s => (
                                <a key={s.id} href={s.id} className='font-semibold p-2'>{s.nome}</a>
                            ))
                        }
                    </div>

                    <div className='relative'>
                        <div
                            className='flex gap-4 p-2 px-4 rounded-full cursor-pointer bg-green-500 select-none'
                            onClick={() => setOpenPopup(!openPopup)}
                        >
                            <Image src={data.whatsapp.logo} width={24} height={24} />
                            <div className='hidden sm:block text-white font-semibold'>
                                <p>solicitar orçamento</p>
                            </div>
                        </div>
                        {
                            openPopup &&
                            <div
                                className='absolute top-[120%] right-0 bg-green-300 shadow-xl rounded-xl overflow-hidden'
                                style={{ width: '300px', }}
                            >
                                {
                                    data.whatsapp.contatos.map(w => (
                                        <WhatsappCard key={w.nome} name={w.nome} phone={w.telefone} />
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

const WhatsappCard = ({ name, phone }) => {

    return (
        <div
            className={`flex items-center cursor-pointer hover:bg-green-400 pl-4 border-b border-b-green-400`}
            onClick={() => openLink(whatsapp(name, phone))}
        >
            <div className='mr-4 my-4 aspect-square rounded-full w-12 bg-green-500'></div>
            <div className='flex-grow'>
                <div className='font-semibold'>{name}</div>
                <div>{formatPhone(phone)}</div>
            </div>
            <Image src={chevron} width={48} height={48} />
        </div>
    )
}

export default Header