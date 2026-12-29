import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "スピアー" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],

	description: { ja: "集団で 現れることもある。 猛スピードで 飛び回り お尻の 毒針で 刺しまくる。" },
	stage: "Stage2",
	evolveFrom: { ja: "コクーン" },

	attacks: [
		{
			name: { ja: "アレルギーショック" },
			cost: ["Grass"],
			effect: { ja: "次の自分の番、このワザを受けたポケモンは、ワザのダメージを受けたらきぜつする。" },
		},
		{
			name: { ja: "ダブルニードル" },
			damage: "50×",
			cost: ["Grass", "Grass"],
			effect: { ja: "コインを2回投げ、オモテの数×50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563757,
				tcgplayer: 603730,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563757,
				tcgplayer: 603730,
			},
		},
	],
	rarity: "Common",
	dexId: [15],
}

export default card
