import Image from 'next/image'

import placeholder1 from '../images/placeholders/placeholder-1.jpg'

import brands from '../data/brands.json'

const Card = ({ title, className, image }) => {
    return (
        <div className={`border rounded-2xl mb-4 ${className}`}>
            <div className='px-4 py-2 font-bold text-xl text-center'>{title}</div>
            <div className='aspect-square rounded-2xl overflow-hidden'>
                <Image src={image || placeholder1} width={640} height={640} />
            </div>
        </div>
    )
}

const Brands = () => (
    <div className='grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8 mx-8'>
        {
            brands.map((brand, i) => (
                <div key={i}>
                    <Card title={brand.nome} image={brand.logo} />
                    <ul className='list-disc list-inside ml-2'>
                        {
                            brand.bullets.map((bullet, j) => <li key={j}>{bullet}</li>)
                        }
                    </ul>
                </div>
            ))
        }
    </div>
)

export default Brands