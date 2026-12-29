import { Card } from "../../../interfaces"
import Set from "../MEM"

const card: Card = {
	set: Set,
	name: { ja: "オリーニョ" },
	illustrator: "Eri Kamei",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "日光を 存分に 浴びて 頭の 実が 熟してくると 人里を 離れ 旅に 出る。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミニーブ" },

	attacks: [
		{
			name: { ja: "リーフステップ" },
			damage: 40,
			cost: ["Grass"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 709147 },
		},
	],
	regulationMark: "J",
	rarity: "None",
	dexId: [929],
}

export default card
