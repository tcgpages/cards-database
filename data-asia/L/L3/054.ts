import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "コドラ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Metal"],

	description: { ja: "てっこうせきが だいこうぶつ。 はがねの からだを ぶつけあって なわばり あらそいを する。" },
	stage: "Stage1",
	evolveFrom: { ja: "ココドラ" },

	attacks: [
		{
			name: { ja: "とっしん" },
			damage: 80,
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668839,
				tcgplayer: 608430,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668839 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668839 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668839 },
		},
	],
	rarity: "Uncommon",
	dexId: [305],
}

export default card
