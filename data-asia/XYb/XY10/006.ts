import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "ジャノビー" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "体が 汚れると 葉っぱで 光合成が できなくなるので いつも 清潔に している。" },
	stage: "Stage1",
	evolveFrom: { ja: "ツタージャ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "へびしばり" },
			effect: { ja: "この特性は、このカードを手札から出して進化させたとき、1回使える。コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	attacks: [
		{
			name: { ja: "つるのムチ" },
			damage: 20,
			cost: ["Grass"],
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
				cardmarket: 562948,
				tcgplayer: 602890,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562948 },
		},
	],
	rarity: "Common",
	dexId: [496],
}

export default card
