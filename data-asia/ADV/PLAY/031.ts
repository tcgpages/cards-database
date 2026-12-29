import { Card } from "../../../interfaces"
import Set from "../PLAY"

const card: Card = {
	set: Set,
	name: { ja: "ルギアex" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "ex",

	attacks: [
		{
			name: { ja: "ストリームリバース" },
			damage: 20,
			cost: ["Psychic"],
		},
		{
			name: { ja: "サイコバーン" },
			damage: 70,
			cost: ["Psychic", "Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613924,
				cardmarket: 570958,
			},
		},
	],
	rarity: "Promo",
	dexId: [249],
}

export default card
