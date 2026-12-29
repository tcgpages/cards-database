import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "スピアー" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],

	description: { ja: "両手と お尻にある ３本の 毒針で 相手を 刺して 刺して 刺しまくって 攻撃する。" },
	stage: "Stage2",
	evolveFrom: { ja: "コクーン" },

	attacks: [
		{
			name: { ja: "どくづき" },
			damage: 20,
			cost: ["Grass"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
		{
			name: { ja: "フラッシュニードル" },
			damage: "40×",
			cost: ["Grass", "Grass"],
			effect: { ja: "コインを3回投げ、オモテの数×40ダメージ。すべてオモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564430,
				tcgplayer: 603145,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564430,
				tcgplayer: 603145,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [15],
}

export default card
