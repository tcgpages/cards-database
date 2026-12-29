import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "マクノシタ" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "たいぼくに なんども たいあたりして きょうじんな からだと くじけない こころを きたえ あげるのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はたきこみ" },
			damage: "20+",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×10ダメージを追加。" },
		},
		{
			name: { ja: "はりて" },
			damage: 40,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669035,
				tcgplayer: 608829,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669035 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669035 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669035 },
		},
	],
	rarity: "Common",
	dexId: [296],
}

export default card
