import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "アローラ コラッタ" },
	illustrator: "Shibuzoh.",
	category: "Pokemon",
	hp: 40,
	types: ["Darkness"],

	description: { ja: "日が 暮れると 活動。 群れの ボスである ラッタのため いい餌を 求めて 街中を 駆け廻る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かしらをよぶ" },
			cost: [],
			effect: { ja: "自分の山札にある「アローラ ラッタ（GXをふくむ）」を1枚、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "かじる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598237,
				cardmarket: 469324,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [19],
}

export default card
