import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ラブカス" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "ハートの かたちが だいにんき。 すきな ひとに ラブカスを おくる ふうしゅうの のこる とちが ある。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ランデブードロー" },
			cost: ["Colorless"],
			effect: { ja: "おたがいのプレイヤーは、それぞれの山札からカードを1枚、オモテを見せ合いながら引く。" },
		},
		{
			name: { ja: "ふしぎなはどう" },
			damage: 30,
			cost: ["Water"],
			effect: { ja: "ダメージを与える前に、相手のバトルポケモンのHPを「10」回復する。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668809,
				tcgplayer: 608400,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 668809,
				tcgplayer: 608400,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668809 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668809 },
		},
	],
	rarity: "Uncommon",
	dexId: [370],
}

export default card
