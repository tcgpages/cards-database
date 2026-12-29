import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "モクロー" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "警戒心が 強い。 昼は 光合成で 力を 溜めて 夜になったら 活動開始。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "リーフブレード" },
			damage: "10+",
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598281,
				cardmarket: 469564,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [722],
}

export default card
