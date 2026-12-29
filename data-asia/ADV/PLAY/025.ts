import { Card } from "../../../interfaces"
import Set from "../PLAY"

const card: Card = {
	set: Set,
	name: { ja: "エーフィ☆" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "サイコブーム" },
			damage: "30+",
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "相手のエネルギー×10ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: { tcgplayer: 613902 },
		},
	],
	rarity: "Promo",
	dexId: [196],
}

export default card
