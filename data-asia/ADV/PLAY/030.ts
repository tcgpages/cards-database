import { Card } from "../../../interfaces"
import Set from "../PLAY"

const card: Card = {
	set: Set,
	name: { ja: "ホウオウex" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],
	stage: "Basic",
	suffix: "ex",

	attacks: [
		{
			name: { ja: "もえあがる" },
			damage: 30,
			cost: ["Fire", "Colorless"],
		},
		{
			name: { ja: "ホーリーフレイム" },
			damage: 70,
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613923,
				cardmarket: 570957,
			},
		},
	],
	rarity: "Promo",
	dexId: [250],
}

export default card
