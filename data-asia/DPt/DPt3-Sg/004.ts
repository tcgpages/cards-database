import { Card } from "../../../interfaces"
import Set from "../DPt3-Sg"

const card: Card = {
	set: Set,
	name: { ja: "ルカリオC" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],
	stage: "Basic",
	level: 60,

	attacks: [
		{
			name: { ja: "メタルクロー" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "くうちゅうさっぽう" },
			damage: "30+",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 676472 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676472,
				tcgplayer: 608750,
			},
		},
	],
	rarity: "None",
	dexId: [448],
	suffix: "SP",
}

export default card
