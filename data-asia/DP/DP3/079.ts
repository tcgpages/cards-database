import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ドンファン" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: { ja: "からだを まるめて かいてんしながら とっしんする こうげき。いちげきで みんかを ばらばらに ふきとばす。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゴマゾウ" },
	level: 48,

	attacks: [
		{
			name: { ja: "こうそくスピン" },
			damage: 40,
			cost: ["Fighting", "Colorless"],
			effect: {
				ja: "相手を相手のベンチポケモンと入れ替え、自分を自分のベンチポケモンと入れ替える。入れ替えるときは、それぞれのプレイヤーが、自分のベンチポケモンを選ぶ（ベンチポケモンがいないプレイヤーは、入れ替えをしない）。",
			},
		},
		{
			name: { ja: "うちこわす" },
			damage: "70+",
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "相手に「ポケモンのどうぐ」がついているなら、60ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698850,
				tcgplayer: 605907,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698850,
				tcgplayer: 605907,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [232],
}

export default card
