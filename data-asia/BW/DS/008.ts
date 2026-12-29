import { Card } from "../../../interfaces"
import Set from "../DS"

const card: Card = {
	set: Set,
	name: { ja: "ボーマンダ" },
	illustrator: "BERUBURI",
	category: "Pokemon",
	hp: 140,
	types: ["Dragon"],

	description: { ja: "空を 飛ぶことを 願い続けた 結果 体の 細胞が 変化して 翼が 生えてきた。" },
	stage: "Stage2",
	evolveFrom: { ja: "コモルー" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ごうまんなかぜ" },
			effect: { ja: "相手は相手自身の手札が4枚になるまで、手札をトラッシュする。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "ひきさく" },
			damage: 90,
			cost: ["Fire", "Water", "Colorless", "Colorless"],
			effect: { ja: "このワザのダメージは、相手のバトルポケモンにかかっている効果の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569195,
				tcgplayer: 602822,
			},
		},
	],
	rarity: "None",
	dexId: [373],
}

export default card
