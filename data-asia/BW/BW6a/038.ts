import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "コジョフー" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 50,
	types: ["Fighting"],

	description: { ja: "技を繰りだす スピードが 自慢。 たとえ パワーは 低くても 手数の 多さで カバーする。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はたく" },
			damage: 20,
			cost: ["Fighting"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568680,
				tcgplayer: 601561,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568680,
				tcgplayer: 601561,
			},
		},
	],
	rarity: "Common",
	dexId: [619],
}

export default card
