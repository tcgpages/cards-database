import { Card } from "../../../interfaces"
import Set from "../BKv"

const card: Card = {
	set: Set,
	name: { ja: "クルマユ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "葉っぱで 体を 包み込んで 寒さを 防ぐ。 手近な 落ち葉を 食べながら 森を 移動する。" },
	stage: "Stage1",
	evolveFrom: { ja: "クルミル" },

	attacks: [
		{
			name: { ja: "かじる" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ダブルはっぱカッター" },
			damage: "50×",
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 569803 },
		},
	],
	rarity: "None",
	dexId: [541],
}

export default card
