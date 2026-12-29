import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "マリル" },
	illustrator: "saino misaki",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "全身の 体毛は 水を 弾く 性質を 持ち 水浴び しても 乾いている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "バブルドレイン" },
			damage: 20,
			cost: ["Water", "Colorless"],
			effect: { ja: "このポケモンのHPを「20」回復する。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801256,
				tcgplayer: 630183,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [183],
}

export default card
