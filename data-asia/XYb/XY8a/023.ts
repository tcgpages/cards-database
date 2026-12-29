import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "ゴースト" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "ガス状の 舌で なめられると 魂を 取られてしまう。 闇に 隠れて 獲物を ねらう。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゴース" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ゴシックフィアー" },
			effect: { ja: "この特性は、このカードを手札から出して進化させたとき、1回使える。おたがいのバトルポケモンを、それぞれこんらんにする。" },
		},
	],

	attacks: [
		{
			name: { ja: "ポイズンサークル" },
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563341 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563341 },
		},
	],
	rarity: "Uncommon",
	dexId: [93],
}

export default card
