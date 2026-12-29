import { Card } from "../../../interfaces"
import Set from "../SC"

const card: Card = {
	set: Set,
	name: { ja: "ツタージャ" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "太陽の 光を 浴びると いつもよりも すばやく 動ける。 手よりも ツルを うまく使う。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "せいちょう" },
			cost: ["Colorless"],
			effect: { ja: "自分の手札から草エネルギーを1枚選び、このポケモンにつける。" },
		},
		{
			name: { ja: "はっぱカッター" },
			damage: 30,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567599,
				tcgplayer: 602851,
			},
		},
	],
	rarity: "Common",
	dexId: [495],
}

export default card
