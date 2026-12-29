import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "チコリータ" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "頭の 葉っぱから ほのかに 甘い 香りが 漂う。 おとなしくて 日差しを 浴びるのが 大好き。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "さぐりあてる" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分の山札にあるグッズを1枚、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "はっぱカッター" },
			damage: 50,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598450,
				cardmarket: 471499,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [152],
}

export default card
