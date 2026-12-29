import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "アチャモ" },
	illustrator: "Hironobu Yoshida",
	category: "Pokemon",
	hp: 50,
	types: ["Fire"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひをふく" },
			damage: "20+",
			cost: ["Fire", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784218,
				tcgplayer: 612822,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784218,
				tcgplayer: 612822,
			},
		},
	],
	rarity: "Common",
	dexId: [255],
}

export default card
