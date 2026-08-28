import { Action, Eyebrow, Section, Title } from './Utils'
import { WhatsappIcon } from './Icons'
import { formatPhone, whatsappLink } from '../utils'

const Rep = ({ contact, whatsappNumbers, label }) => {

    const whatsappNumber = contact.telefones.find(tel => whatsappNumbers.has(tel))

    return (
        <li className='flex flex-col border-2 border-white/20 p-6'>

            <h3 className='wdth-wide text-xl font-extrabold uppercase tracking-tight'>
                {contact.nome}
            </h3>

            <ul className='mt-4 flex-1 space-y-2 font-mono text-sm text-white/80'>
                {
                    contact.telefones.map(tel => (
                        <li key={tel}>
                            <a href={`tel:+${tel}`} className='hover:text-white hover:underline'>
                                {formatPhone(tel)}
                            </a>
                        </li>
                    ))
                }
                {
                    contact.emails.map(email => (
                        <li key={email}>
                            <a href={`mailto:${email}`} className='break-all hover:text-white hover:underline'>
                                {email}
                            </a>
                        </li>
                    ))
                }
            </ul>

            {
                whatsappNumber &&
                <Action
                    href={whatsappLink(contact.nome, whatsappNumber)}
                    variant='plain'
                    target='_blank'
                    rel='noopener noreferrer'
                    className='mt-6 gap-3'
                >
                    <WhatsappIcon className='h-4 w-4' />
                    {label}
                </Action>
            }

        </li>
    )
}

const Reps = ({ content, data }) => {

    const whatsappNumbers = new Set(data.whatsapp.contatos.map(contato => contato.telefone))

    return (
        <Section id='contact' tone='brand'>

            <Eyebrow tone='brand'>{content.eyebrow}</Eyebrow>
            <Title>{content.title}</Title>
            <p className='mt-6 max-w-measure text-lg text-white/80'>{content.text}</p>

            <ul className='mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
                {
                    data.contatos.flat().map(contact => (
                        <Rep
                            key={contact.nome}
                            contact={contact}
                            whatsappNumbers={whatsappNumbers}
                            label={content.whatsapp}
                        />
                    ))
                }
            </ul>

        </Section>
    )
}

export default Reps
