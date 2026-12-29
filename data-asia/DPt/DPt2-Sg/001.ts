import { Card } from "../../../interfaces"
import Set from "../DPt2-Sg"

const card: Card = {
	set: Set,
	name: { ja: "ギャロップ四" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],
	stage: "Basic",
	level: 53,

	attacks: [
		{
			name: { ja: "ピックアップ" },
			cost: [],
			effect: { ja: "コインを3回投げ、オモテの数ぶんの基本エネルギーを、自分のトラッシュから選び、相手プレイヤーに見せてから、手札に加える。" },
		},
		{
			name: { ja: "ほのおのたてがみ" },
			damage: 20,
			cost: ["Fire"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{ type: "normal" },
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { tcgplayer: 608774 },
		},
	],
	rarity: "None",
	dexId: [78],
	suffix: "SP",
}

export default card
