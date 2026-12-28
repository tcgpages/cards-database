import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "バクオング" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: { ja: "バクオングの とおぼえは １０キロ さきまで とどく。からだじゅうの あなから さまざまな おとを だす。" },
	stage: "Stage2",
	evolveFrom: { ja: "ドゴーム" },
	level: 58,

	attacks: [
		{
			name: { ja: "そうおん" },
			cost: ["Colorless", "Colorless"],
			effect: {
				ja: "コインを2回投げる。1回目がオモテなら、相手に50ダメージ。1回目がウラなら、相手のベンチポケモン全員に、それぞれ20ダメージ。2回目がオモテなら、相手をこんらんにする。2回目がウラなら、次の相手の番、相手プレイヤーは、手札から「トレーナーのカード」を出して使えない。",
			},
		},
		{
			name: { ja: "ハイパーボイス" },
			damage: 70,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "+30" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698714,
				tcgplayer: 606755,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698714,
				tcgplayer: 606755,
			},
		},
	],
	rarity: "Rare",
	dexId: [295],
}

export default card
