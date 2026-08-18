import Image from 'next/image'

import { Container, Logo } from './Utils'
import { year, formatPhone, openLink } from '../utils'


const Social = ({ social }) => (
    <div
        onClick={() => openLink(social.link)}
        className='cursor-pointer'
    >
        <Image src={social.logo} width={48} height={48} />
    </div>
)

const Contact = ({ contact }) => (
    <div>
        <div className='font-semibold mt-4'>
            {contact.nome}
        </div>
        {
            contact.emails.map(email => (
                <a key={email} href={`mailto:${email}`}>
                    <div>{email}</div>
                </a>
            ))
        }
        {
            contact.telefones.map(tel => {
                const a = formatPhone(tel)
                return (
                    <a key={tel} href={`tel:+${tel}`}>
                        <div>{a}</div>
                    </a>
                )
            })
        }
    </div>
)

const FooterSection = ({ children, title }) => (
    <div className='mb-4'>
        <div className='font-bold'>{title}</div>
        {children}
    </div>
)

const Footer = ({ data }) => {
    return (
        <footer id='contact'>
            <Container>
                <div className='pt-8'>
                    <div className='flex flex-col sm:flex-row mx-8'>

                        <div className='sm:w-2/5'>

                            <FooterSection title='MMS Representações'>
                                <div>
                                    {
                                        data.secoes.map(s => (
                                            <a key={s.id} href={s.id} className='block'>{s.nome}</a>
                                        ))
                                    }
                                </div>
                            </FooterSection>

                            <FooterSection title='Redes sociais'>
                                <div className='flex'>
                                    {
                                        data.social.map(s => <Social key={s.name} social={s} />)
                                    }
                                </div>
                            </FooterSection>

                            <FooterSection title='Onde estamos'>
                                <div>{data.meta.endereco[0]}</div>
                                <div>{data.meta.endereco[1]}</div>
                            </FooterSection>

                        </div>

                        <div className='sm:w-3/5'>

                            <FooterSection title='Contatos'>
                                <div className='grid sm:grid-cols-2'>
                                    <div>
                                        {
                                            data.contatos[0].map(c =>
                                                <Contact key={c.nome} contact={c} />
                                            )
                                        }
                                    </div>
                                    <div>
                                        {
                                            data.contatos[1].map(c =>
                                                <Contact key={c.nome} contact={c} />
                                            )
                                        }
                                    </div>
                                </div>
                            </FooterSection>

                        </div>

                    </div>
                    <div className='flex flex-col items-center border-t p-2 mt-8 text-sm'>
                        <div className='text-center mb-4'>
                            <div>&copy; {year} {data.meta.nome}</div>
                            <div>CNPJ {data.meta.cnpj}. Todos os direitos reservados</div>
                        </div>
                        <Logo />
                    </div>
                </div>
            </Container>
        </footer>
    )
}

export default Footer