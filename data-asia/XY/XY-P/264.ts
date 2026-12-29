import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "なみのりピカチュウ" },
	illustrator: "Toshinao Aoki",
	category: "Pokemon",
	hp: 50,
	types: ["Lightning"],

	description: { ja: "ある 夏休み。 波の 高い 海岸で なみのりを している ピカチュウが 発見 された。" },
	stage: "Basic",
	level: "13",

	attacks: [
		{
			name: { ja: "なみのり" },
			damage: 30,
			cost: ["Water", "Water"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602168,
				cardmarket: 554033,
			},
		},
	],
	rarity: "Promo",
	dexId: [25],
}

export default card
