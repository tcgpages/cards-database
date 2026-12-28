import { Card } from "../../../interfaces"
import Set from "../PLAY"

const card: Card = {
	set: Set,
	name: { ja: "ミュウex" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "ex",

	attacks: [
		{
			name: { ja: "ミューテーション" },
			damage: 10,
			cost: ["Psychic"],
		},
		{
			name: { ja: "サイコテレポート" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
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
				tcgplayer: 613927,
				cardmarket: 570934,
			},
		},
	],
	rarity: "Promo",
	dexId: [151],
}

export default card
