import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ヌオー" },
	illustrator: "hncl",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "のんびりとした 性格で 泳いでいては 川底の 岩や 船底に 頭を ぶつけている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ウパー" },

	attacks: [
		{
			name: { ja: "ねっけつヘッド" },
			damage: "20+",
			cost: ["Water"],
			effect: { ja: "のぞむなら、自分の手札から「マキシの熱血」を1枚選び、相手に見せる。その場合、120ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735183 },
		},
	],
	regulationMark: "J",
	rarity: "Uncommon",
	dexId: [195],
}

export default card
