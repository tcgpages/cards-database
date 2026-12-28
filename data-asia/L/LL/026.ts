import { Card } from "../../../interfaces"
import Set from "../LL"

const card: Card = {
	set: Set,
	name: { ja: "ルカリオ" },
	illustrator: "Takashi Yamaguchi",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "リオル" },

	attacks: [
		{
			name: { ja: "じげんだん" },
			damage: "30+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のロストゾーンのポケモンの枚数×20ダメージを追加。" },
		},
		{
			name: { ja: "スカイアッパー" },
			damage: 70,
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "このワザのダメージは抵抗力の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 668960,
				tcgplayer: 608645,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [448],
}

export default card
