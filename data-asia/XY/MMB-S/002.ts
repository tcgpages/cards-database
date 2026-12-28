import { Card } from "../../../interfaces"
import Set from "../MMB-S"

const card: Card = {
	set: Set,
	name: { ja: "ジュプトル" },
	illustrator: "match",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "密林に 生息する。 枝から 枝へ 飛び移りながら 移動して 獲物に 接近する。" },
	stage: "Stage1",
	evolveFrom: { ja: "キモリ" },

	attacks: [
		{
			name: { ja: "はたく" },
			damage: 20,
			cost: ["Grass"],
		},
		{
			name: { ja: "こうそくいどう" },
			damage: 40,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 792310,
				tcgplayer: 606477,
			},
		},
	],
	rarity: "None",
	dexId: [253],
}

export default card
