import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "イーブイ" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "今 現在の 調査では なんと ８種類もの ポケモンへ 進化する 可能性を 持つ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ともだちをさがす" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分の山札にあるポケモンを1枚、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "けとばす" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598372,
				cardmarket: 470034,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [133],
}

export default card
