import { Card } from "../../../interfaces"
import Set from "../HXY"

const card: Card = {
	set: Set,
	name: { ja: "ゲコガシラ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "泡で 包んだ 小石を 投げる 技を 使う。 ３０メートル 先の 空き缶に 当てる コントロール。" },
	stage: "Stage1",
	evolveFrom: { ja: "ケロマツ" },

	attacks: [
		{
			name: { ja: "みずきり" },
			damage: 20,
			cost: ["Water"],
		},
		{
			name: { ja: "アクアウェーブ" },
			damage: "40+",
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564566,
				tcgplayer: 606195,
			},
		},
	],
	rarity: "None",
	dexId: [657],
}

export default card
