import { Card } from "../../../interfaces"
import Set from "../PLAY"

const card: Card = {
	set: Set,
	name: { ja: "カイオーガex" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],
	stage: "Basic",
	suffix: "ex",

	attacks: [
		{
			name: { ja: "アクアサプライ" },
			damage: 30,
			cost: ["Water", "Colorless"],
		},
		{
			name: { ja: "つなみ" },
			damage: 40,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン全員にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613907,
				cardmarket: 570954,
			},
		},
	],
	rarity: "Promo",
	dexId: [382],
}

export default card
