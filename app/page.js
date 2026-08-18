'use client'

import Image from 'next/image'

import placeholder2 from './images/placeholders/placeholder-2.jpg'

import {
	Section, Stats, HighlightedSection, ContactInfo
} from './components/Utils'

import Header from './components/Header'
import Footer from './components/Footer'
import Brands from './components/Brands'

import data from './data/data.json'
import texts from './data/texts.json'

import { openLink } from './utils'

const styles = {
	title: 'text-2xl sm:text-4xl font-bold mb-8 leading-tight text-blue-700',
	button: 'px-8 py-4 text-white bg-blue-700  hover:bg-gray-500 transition-colors rounded-xl',
}


const Home = () => (

		<div>

			<Header data={data} />

			<Section className='bg-[url(/pexels3.png)] bg-cover' id='home'>
				<div className='sm:w-3/5 mx-8'>
					<p className={`${styles.title}`}>{texts.section1.title}</p>
					<p className='mb-8 text-lg antialiased'>{texts.section1.text}</p>
					<div className='flex gap-8'>
						<button className={styles.button} onClick={() => openLink(data.portfolio.link)}>
							Confira nosso portfólio
						</button>
					</div>
				</div>
			</Section>

			<Section id='about'>
				<div className='flex gap-16 flex-col sm:flex-row'>
					<div className='sm:w-2/5 rounded-2xl overflow-hidden self-start mx-8'>
						<Image src={placeholder2} width={640} height={427} />
					</div>
					<div className='sm:w-3/5 mx-8'>
						<div className={`${styles.title} text-2xl`}>
							{texts.section2.title}
						</div>
						<div className='mb-8 text-lg'>
							{texts.section2.text}
						</div>
						<div className='grid grid-cols-3 gap-4 mx-4'>
							<Stats title='15' subtitle='anos de experiência' />
							<Stats title='+20k' subtitle='obras realizadas' />
							<Stats title='+4k' subtitle='clientes satisfeitos' />
						</div>
					</div>

				</div>
			</Section>

			<HighlightedSection data={texts.section3} />

			<Section id='portfolio'>
				<div className={`${styles.title} text-center mb-12`}>Quem representamos</div>
				<Brands />
				<div
					className={`${styles.button} w-fit mx-auto cursor-pointer`}
					onClick={() => openLink(data.portfolio.link)}
				>
					Ver todas as marcas
				</div>
			</Section>

			<HighlightedSection data={texts.section5} />			

			<Footer data={data} />
			<ContactInfo />

		</div>
	)

export default Home