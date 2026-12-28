import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "ラッキー" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "もっている タマゴを わらないように きをつけて あるく。 でも にげあしは とても はやい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はたく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "しあわせパンチ" },
			damage: 30,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、このポケモンのHPを「30」回復する。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669966,
				tcgplayer: 608054,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669966,
				tcgplayer: 608153,
			},
		},
	],
	rarity: "Common",
	dexId: [113],
}

export default card
