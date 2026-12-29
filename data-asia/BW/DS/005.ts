import { Card } from "../../../interfaces"
import Set from "../DS"

const card: Card = {
	set: Set,
	name: { ja: "カイリュー" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 150,
	types: ["Dragon"],

	description: { ja: "広い 海の どこかに 住処が あると 言われている。難破した 船を 陸まで 導いてくれる。" },
	stage: "Stage2",
	evolveFrom: { ja: "ハクリュー" },

	attacks: [
		{
			name: { ja: "はかいこうせん" },
			damage: 50,
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "ハリケーンテール" },
			damage: "60×",
			cost: ["Grass", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを4回投げ、オモテの数×60ダメージ。" },
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569192,
				tcgplayer: 602828,
			},
		},
	],
	rarity: "None",
	dexId: [149],
}

export default card
