export const year = new Date().getFullYear()

export const formatPhone = phone => {
	const ddd = phone.substring(2, 4)
	const tel = phone.slice(4)
	const pos = tel.length - 4
	return `(${ddd}) ${tel.slice(0, pos)}-${tel.slice(pos)}`
}

export const whatsappLink = (name, phone) => {
	const fname = name.split(' ')[0]
	const text = `Olá, ${fname}! Gostaria de solicitar um orçamento.`
	return encodeURI(`https://wa.me/${phone}?text=${text}`)
}

export const mapsLink = address =>
	`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
