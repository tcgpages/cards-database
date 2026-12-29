import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ニドクイン" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 120,
	types: ["Psychic"],
	stage: "Stage2",
	evolveFrom: { ja: "ニドリーナ" },
	level: 54,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ははのぬくもり" },
			effect: {
				ja: "ポケモンチェックのたび、自分のポケモン全員から、ダメージカウンターをそれぞれ1個ずつとる。自分の場で、すでに別の「ははのぬくもり」がはたらいているなら、このボディーははたらかない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "メガトンパンチ" },
			damage: 40,
			cost: ["Psychic"],
		},
		{
			name: { ja: "ハッスルテール" },
			damage: "50+",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモンの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+30" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678118,
				tcgplayer: 607194,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678118,
				tcgplayer: 607194,
			},
		},
	],
	rarity: "Rare",
	dexId: [31],
}

export default card
