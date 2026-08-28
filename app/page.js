import Image from 'next/image'

import placeholder from './images/placeholders/placeholder-2.jpg'

import { Eyebrow, Section, Stat, Title } from './components/Utils'

import Header from './components/Header'
import Hero from './components/Hero'
import Brands from './components/Brands'
import Quote from './components/Quote'
import Reps from './components/Reps'
import Footer from './components/Footer'

import data from './data/data.json'
import texts from './data/texts.json'

import { year } from './utils'

const statValue = stat => stat.kind === 'since' ? year - stat.value : stat.value

const Home = () => (

	<>
		<Header data={data} />

		<main>

			<Hero hero={texts.hero} portfolio={data.portfolio} />

			<Section id='about'>
				<div className='grid gap-12 lg:grid-cols-12 lg:gap-16'>

					<div className='lg:col-span-5'>
						<div className='border-2 border-ink'>
							<Image
								src={placeholder}
								alt='Planta de obra, furadeira e parafusos sobre uma bancada de trabalho'
								sizes='(min-width: 1024px) 40vw, 100vw'
								className='aspect-[4/5] w-full object-cover'
							/>
						</div>
					</div>

					<div className='lg:col-span-7'>
						<Eyebrow>{texts.about.eyebrow}</Eyebrow>
						<Title>{texts.about.title}</Title>

						<p className='mt-8 max-w-measure text-lg leading-relaxed'>
							{texts.about.text}
						</p>
						<p className='mt-6 max-w-measure leading-relaxed text-steel'>
							{texts.about.history}
						</p>

						<div className='mt-12 grid gap-8 sm:grid-cols-3'>
							{
								texts.about.stats.map(stat => (
									<Stat key={stat.label} value={statValue(stat)} label={stat.label} />
								))
							}
						</div>
					</div>

				</div>
			</Section>

			<Quote quote={texts.quotes[0]} photo='/pexels1.png' />

			<Brands content={texts.brands} portfolio={data.portfolio} />

			<Quote quote={texts.quotes[1]} />

			<Reps content={texts.contact} data={data} />

		</main>

		<Footer data={data} />
	</>
)

export default Home
