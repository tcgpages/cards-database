import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "ギャロップ" },
	illustrator: "Akira Komayama",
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
			effect: { ja: "相手のベンチポケモンを1匹選び、そのポケモンにも20ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564316,
				tcgplayer: 603394,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564316 },
		},
	],
	rarity: "Uncommon",
	dexId: [78],
}

export default card
