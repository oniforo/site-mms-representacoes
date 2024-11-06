import Image from 'next/image'
import whatsapp from './icons/whatsapp.png'
import placeholder1 from './images/placeholder-1.jpg'
import placeholder2 from './images/placeholder-2.jpg'
import placeholder3 from './images/placeholder-3.jpg'

const styles = {
	title: 'text-4xl sm:text-5xl font-bold mb-8 leading-tight',
	button: 'px-8 py-4 bg-gray-200 hover:bg-gray-400 transition-colors rounded-xl',
}

const Header = () => {
	return (
		<header className='sticky top-0 bg-white border-b shadow-lg'>
			<Container>
				<div className='flex py-4 px-8 justify-between gap-8'>
					<LogoPlaceholder />
					<div className='hidden sm:flex flex-1 justify-around'>
						<a href='#home' className='p-2'>Home</a>
						<a href='#about' className='p-2'>Sobre nós</a>
						<a href='#portfolio' className='p-2'>Portfólio</a>
						<a href='#contact' className='p-2'>Contato</a>
					</div>
					<div className='flex border gap-4 p-2 px-4 rounded-full cursor-pointer'>
						<Image src={whatsapp} width={24} height={24} />
						<div className='hidden sm:block'>solicitar orçamento</div>
					</div>
				</div>
			</Container>
		</header>
	)
}

const Footer = () => {
	return (
		<footer className='border' id='contact'>
			<Container>
				<div className='py-8'>
					<div className='flex flex-col sm:flex-row mx-8'>
						<div className='sm:w-2/5 mb-4'>
							<div className='font-bold'>MMS Representações</div>
							<a href='#home' className='block'>Home</a>
							<a href='#about' className='block'>Sobre nós</a>
							<a href='#portfolio' className='block'>Portfólio</a>
							<a href='#contact' className='block'>Contato</a>
						</div>
						<div className='sm:w-2/5 mb-4'>
							<div className='font-bold'>Contato</div>
							<div>Endereço completo</div>
							<div>mms.marcelom@gmail.com</div>
							<div>(21) 96480-9145</div>
							<div><a href='tel:+552138604243'>(21) 3860-4243</a></div>
							<div><a href='tel:+552125802761'>(21) 2580-2761</a></div>
						</div>
						<div className='sm:w-1/5 mb-4'>
							<div className='font-bold'>Redes sociais</div>
							<div className='flex'>
								<div className='border aspect-square w-8 rounded-full mt-2 mr-2 bg-gray-300' />
								<div className='border aspect-square w-8 rounded-full mt-2 mr-2 bg-gray-300' />
								<div className='border aspect-square w-8 rounded-full mt-2 mr-2 bg-gray-300' />
								<div className='border aspect-square w-8 rounded-full mt-2 mr-2 bg-gray-300' />
							</div>
						</div>
					</div>
					<div className='flex flex-col items-center border-t p-2 mt-8 text-sm'>
						<div className='text-center mb-4'>
							<div>&copy; 2024 MMS Representações Ltda.</div>
							<div>CNPJ 12.345.678/0009-10. Todos os direitos reservados</div>
						</div>
						<LogoPlaceholder />
					</div>
				</div>
			</Container>
		</footer>
	)
}

const LogoPlaceholder = () => {
	return (
		<div className='border w-64 rounded-2xl text-center p-2'>
			Logo Placeholder
		</div>
	)
}

const Section = ({ children, className, id }) => {
	return (
		<section className={`py-16 ${className}`} id={id}>
			<Container>
				{children}
			</Container>
		</section>
	)
}

const Container = ({ children }) => {
	return (
		<div className='max-w-screen-2xl mx-auto'>
			{children}
		</div>
	)
}

const Card = ({ title, className }) => {
	return (
		<div className={`border rounded-2xl mb-4 ${className}`}>
			<div className='px-4 py-2 font-bold text-xl text-center'>{title}</div>
			<div className='aspect-square rounded-2xl overflow-hidden'>
				<Image src={placeholder1} width={640} height={640} />
			</div>
			{/* <div className='px-4 py-2'>{title}</div> */}
		</div>
	)
}

const Stats = ({ title, subtitle }) => {
	return (
		<div className='text-center'>
			<div className='text-3xl font-bold mb-2'>{title}</div>
			<div className='text-xl'>{subtitle}</div>
		</div>
	)
}

const Home = () => {
	return (
		<div>
			<Header />

			<Section className='bg-gray-300' id='home'>
				<div className='sm:w-3/5 mx-8'>
					<div className={styles.title}>MMS Representações</div>
					<div className='mb-8 text-lg'>
						Fundada em 26 de maio de 2008, nossa empresa de representações comerciais atua principalmente no setor de materiais de construção, oferecendo aos nossos clientes soluções de alta qualidade diretamente das principais fábricas do Brasil. Representamos grandes marcas renomadas, como Akzo Nobel (Tintas Coral), SIL (fios e cabos elétricos) e Fortlev (caixas d'água, tubos e conexões), além de outras empresas líderes dos seus setores, garantindo uma ampla variedade de produtos confiáveis e com excelente custo-benefício.
					</div>
					<div className='flex gap-8'>
						<button className={styles.button}>Botão 1</button>
						<button className={styles.button}>Botão 2</button>
					</div>
				</div>
			</Section>

			<Section id='about'>
				{/* <div className={`${styles.title} text-center mb-16`}>Sobre a MMS Representações</div> */}
				<div className='flex gap-16 flex-col sm:flex-row'>
					<div className='sm:w-2/5 rounded-2xl overflow-hidden self-start mx-8'>
						<Image src={placeholder3} width={640} height={427} />
					</div>
					<div className='sm:w-3/5 mx-8'>
						<div className={`${styles.title} text-2xl`}>
							Atendimento ágil, preços competitivos, prazos reduzidos.
						</div>
						<div className='mb-8 text-lg'>
							Trabalhar com produtos direto de fábrica traz inúmeras vantagens para nossos clientes. Além de contar com produtos de qualidade comprovada, você tem acesso a preços mais competitivos, prazos de entrega reduzidos e maior controle sobre o estoque. Esse modelo de negócios permite uma compra eficiente, com menos intermediários, assegurando agilidade no atendimento e garantindo que o produto chegue até você com rapidez e segurança.							
						</div>
						<div className='grid grid-cols-3 gap-4 mx-4'>
							<Stats title='15' subtitle='anos de experiência' />
							<Stats title='+20k' subtitle='obras realizadas' />
							<Stats title='+4k' subtitle='clientes satisfeitos' />
						</div>
					</div>

				</div>
			</Section>

			<Section className='bg-gray-300'>
				<div className='text-center text-xl'>
					Nosso compromisso é proporcionar um atendimento personalizado, ágil e eficiente, sempre focado nas necessidades dos nossos parceiros comerciais. Ao longo de mais de 15 anos de experiência no mercado, construímos uma sólida reputação por entregar resultados consistentes, valorizando a transparência e a ética em todas as nossas relações.
				</div>
			</Section>

			<Section id='portfolio'>
				<div className={`${styles.title} text-center mb-16`}>Quem representamos</div>
				<div className='grid grid-cols-2 sm:grid-cols-5 gap-4 mb-8 mx-8'>
					<div className=''>
						<Card title='Coral' />
						<ul className='list-disc list-inside ml-2'>
							<li>Tinta esmalte e acrílica</li>
							<li>Massa corrida</li>
							<li>Selador acrílico</li>
						</ul>
					</div>
					<div>
						<Card title='Fortlev' />
						<ul className='list-disc list-inside ml-2'>
							<li>Caixa d'água de até 15 mil litros</li>
							<li>Tanques de até 30 mil litros</li>
							<li>Tubos e conexões prediais</li>
						</ul>
					</div>
					<div>
						<Card title='SIL' />
						<ul className='list-disc list-inside ml-2'>
							<li>Cabo Flexsil 750V de até 300mm</li>
							<li>Cabo Flexível Silnax 0,6/1 kV HEPR 90 ºC de até 5x16mm</li>
							<li>Cabo Flexível Atoxsil 750V de até 300mm</li>
						</ul>
					</div>
					<div>
						<Card title='VPTEX' />
						<ul className='list-disc list-inside ml-2'>
							<li>Tela de Sinalização</li>
							<li>Tela Fachadeira</li>
							<li>Tela Mosquiteiro</li>
							<li>Tela de sombreamento</li>
						</ul>
					</div>
					<div>
						<Card title='Coval' className='hidden sm:block' />
						<ul className='list-disc list-inside ml-2'>
							<li>Registro de Esfera c/ união de 20mm até 160mm</li>
							<li>Registro de Esfera s/ união de 20mm até 110mm</li>
							<li>Adaptador de 110mm x 101,6mm</li>
						</ul>
					</div>

				</div>
				{/* <div className={`${styles.button} w-fit mx-auto cursor-pointer`}>Saiba mais</div> */}
			</Section>

			<Section className='bg-gray-300'>
				<div className='text-center text-xl'>
					Com nossa equipe especializada, garantimos que o processo de compra seja prático e direto, proporcionando uma experiência diferenciada e vantajosa para o seu negócio.
				</div>
			</Section>

			<Footer />
		</div>
	)
}

export default Home
export { Header, Footer, Section }
export { styles }