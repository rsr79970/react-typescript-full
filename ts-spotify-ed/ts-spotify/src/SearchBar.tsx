import type { ChangeEvent, FormEvent, KeyboardEvent } from 'react'

export function SearchBar() {
	const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
		const query = e.target.value
		// поиск
		console.log('Searching for:', query)
	}

	const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault()
		// отправка
	}

	const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
		if (e.key === 'Enter') {
			// быстрый поиск
		}
	}

	return (
		<form onSubmit={handleSubmit}>
			<input
				onChange={handleSearch}
				onKeyDown={handleKeyDown}
				placeholder="Search tracks..."
			/>
		</form>
	)
}
