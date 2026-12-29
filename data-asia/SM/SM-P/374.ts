import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ニャビー" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "しつこく 付きまとわれると 心を 開かなくなる。 懐いてきても 過剰な スキンシップは 禁物。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "さぐりあてる" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分の山札にあるグッズを1枚、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "ほのお" },
			damage: 10,
			cost: ["Fire"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598451,
				cardmarket: 471504,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [725],
}

export default card
