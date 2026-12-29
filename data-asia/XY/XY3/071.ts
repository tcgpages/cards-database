import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "フライゴン" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 130,
	types: ["Dragon"],

	description: { ja: "羽の 羽ばたきで 砂漠の 砂を 巻き上げて 姿を 隠す。 赤い カバーが 砂から 目を 守る。" },
	stage: "Stage2",
	evolveFrom: { ja: "ビブラーバ" },

	attacks: [
		{
			name: { ja: "レインボーシャワー" },
			cost: ["Colorless"],
			effect: { ja: "自分の手札から基本エネルギーを好きなだけ選び、自分のポケモンに好きなようにつける。" },
		},
		{
			name: { ja: "サンドスイープ" },
			damage: 70,
			cost: ["Grass", "Fighting", "Colorless"],
			effect: { ja: "エネルギーがついている自分のポケモン全員のHPを、それぞれ「30」回復する。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564126,
				tcgplayer: 603463,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564126 },
		},
	],
	rarity: "Uncommon",
	dexId: [330],
}

export default card
