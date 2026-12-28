import { Card } from "../../../interfaces"
import Set from "../MDB"

const card: Card = {
	set: Set,
	name: { ja: "シビシラス" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 40,
	types: ["Lightning"],

	description: { ja: "１匹の 電力は 小さいが たくさんの シビシラスが つながると 雷と 同じ 威力になる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "でんじは" },
			damage: 10,
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604824,
				cardmarket: 568206,
			},
		},
	],
	rarity: "None",
	dexId: [602],
}

export default card
