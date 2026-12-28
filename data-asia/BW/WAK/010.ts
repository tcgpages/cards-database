import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "メラルバ" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "太陽から 生まれたと いわれる。 進化するとき ツノから 吹きだした 炎で 全身を 包みこむ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "にどずつき" },
			damage: "20+",
			cost: ["Fire", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 567912 },
		},
	],
	rarity: "None",
	dexId: [636],
}

export default card
