import { Card } from "../../../interfaces"
import Set from "../SO"

const card: Card = {
	set: Set,
	name: { ja: "モココ" },
	illustrator: "OKACHEKE",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "ふかふかの 毛に 電気を ためこむ。 蓄えすぎて ところどころ つるつるに 禿げあがって しまった。" },
	stage: "Stage1",
	evolveFrom: { ja: "メリープ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "エレキダイナモ" },
			effect: { ja: "自分の番に1回使える。自分のトラッシュから雷エネルギーを1枚選び、ベンチポケモンにつける。" },
		},
	],

	attacks: [
		{
			name: { ja: "エレキボール" },
			damage: 50,
			cost: ["Lightning", "Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 681837,
				tcgplayer: 594002,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [180],
}

export default card
