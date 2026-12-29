import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "ピクシー" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "どんなに とおくの ものおとも ききわけられるので ふだんは しずかな ところに かくれている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ピッピ" },

	attacks: [
		{
			name: { ja: "ようせいのきせき" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のポケモン1匹と、ついているすべてのカードを、手札にもどす。" },
		},
		{
			name: { ja: "ムーンインパクト" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669965,
				tcgplayer: 608053,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669965 },
		},
	],
	rarity: "Holo Rare",
	dexId: [36],
}

export default card
