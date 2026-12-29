import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "フライゴン" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 140,
	types: ["Dragon"],

	description: { ja: "砂漠の精霊 と 呼ばれる。 はばたくことで 巻き起こした 砂嵐の 中に 隠れている。" },
	stage: "Stage2",
	evolveFrom: { ja: "ビブラーバ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "サンドフラップ" },
			effect: {
				ja: "自分または相手のどちらかを選び、選ばれたプレイヤーは、手札をすべて山札にもどし、山札を切る。その後、選ばれたプレイヤーは山札を4枚引く。この特性は、自分の番に1回使える。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "すなじごく" },
			damage: 80,
			cost: ["Grass", "Fighting", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563888,
				tcgplayer: 603665,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563888 },
		},
	],
	rarity: "Rare",
	dexId: [330],
}

export default card
