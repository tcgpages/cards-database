import { Card } from "../../../interfaces"
import Set from "../20th"

const card: Card = {
	set: Set,
	name: { ja: "ギャロップ" },
	illustrator: "DemizuPosuka",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],

	description: { ja: "速く 動く 物体を 見ると 競争したくなり 猛烈な スピードで 追いかけはじめる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ポニータ" },

	attacks: [
		{
			name: { ja: "こうそくいどう" },
			damage: 20,
			cost: ["Fire"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "かけぬける" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、そのポケモンにも20ダメージ。[ベンチは弱点・抵抗力の計算をしない。]" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563044,
				tcgplayer: 605251,
			},
		},
	],
	rarity: "None",
	dexId: [78],
}

export default card
