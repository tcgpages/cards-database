import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "ドーブル" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "大人になると 仲間から 背中に 足跡の マークを つけられる 習性を 持つ。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "かさねぬり" },
			effect: { ja: "自分のバトルポケモンについている基本エネルギーを1枚選び、自分のトラッシュにある別のタイプの基本エネルギー1枚とつけ替える。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "たたく" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563371,
				tcgplayer: 604044,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563371 },
		},
	],
	rarity: "Uncommon",
	dexId: [235],
}

export default card
