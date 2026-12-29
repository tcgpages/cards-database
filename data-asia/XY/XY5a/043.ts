import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "モグリュー" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "体を スピンさせることで 時速５０キロの スピードのまま まっすぐ 地面を 掘り進む。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みだれひっかき" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563877,
				tcgplayer: 603660,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563877,
				tcgplayer: 603660,
			},
		},
	],
	rarity: "Common",
	dexId: [529],
}

export default card
