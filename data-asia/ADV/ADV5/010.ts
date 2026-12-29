import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "タネボー" },
	illustrator: "Hisao Nakamura",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ちょっとせいちょう" },
			cost: ["Colorless"],
			effect: { ja: "自分の手札から草エネルギーを1枚選び出し、自分につける。" },
		},
		{
			name: { ja: "ころばす" },
			damage: "10+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 783918,
				tcgplayer: 612487,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 783918,
				tcgplayer: 612487,
			},
		},
	],
	rarity: "Common",
	dexId: [273],
}

export default card
