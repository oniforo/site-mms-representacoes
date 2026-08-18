export const year = new Date().getFullYear()

export const formatPhone = phone => {
	const ddd = phone.substring(2, 4)
	const tel = phone.slice(4)
	const pos = tel.length - 4
	return `(${ddd}) ${tel.slice(0, pos)}-${tel.slice(pos)}`
}

export const openLink = link => window.open(link, '_blank')
