import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ハスボー" },
	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],

	description: { ja: "みずくさに そっくりな ポケモン。 およげない ポケモンを はっぱに のせて むこうぎしまで はこぶ。" },
	stage: "Basic",
	level: 13,

	attacks: [
		{
			name: { ja: "みずあそび" },
			damage: "10+",
			cost: ["Water"],
			effect: { ja: "自分のエネルギーの数が、相手のエネルギーの数より少ないなら、20ダメージを追加。" },
		},
		{
			name: { ja: "ぶつかる" },
			damage: 20,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698807,
				tcgplayer: 605933,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698807,
				tcgplayer: 605933,
			},
		},
	],
	rarity: "Common",
	dexId: [270],
}

export default card
