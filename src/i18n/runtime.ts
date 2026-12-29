/** The few strings that scripts write after the page has loaded. */
const STRINGS: Record<string, [string, string]> = {
	Close: ['Fechar', 'Cerrar'],
	'Tap to enlarge': ['Toque para ampliar', 'Toca para ampliar'],
	'Play motion': ['Ativar animações', 'Activar animaciones'],
	'Pause motion': ['Pausar animações', 'Pausar animaciones'],
	Play: ['Tocar', 'Reproducir'],
	Pause: ['Pausar', 'Pausar'],
	'Play the episode': ['Tocar o episódio', 'Reproducir el episodio'],
	'Pause the episode': ['Pausar o episódio', 'Pausar el episodio'],
	'You still remember this song?': ['Você ainda lembra dessa música?', '¿Todavía recuerdas esta canción?'],
	'I tried to forget it.': ['Eu tentei esquecer.', 'Intenté olvidarla.'],
	'Then dance with me.': ['Então dança comigo.', 'Entonces baila conmigo.'],
	'One more time.': ['Mais uma vez.', 'Una vez más.'],
};

export const t = (text: string) => {
	const lang = document.documentElement.lang.slice(0, 2);
	return lang === 'pt' ? (STRINGS[text]?.[0] ?? text) : lang === 'es' ? (STRINGS[text]?.[1] ?? text) : text;
};
