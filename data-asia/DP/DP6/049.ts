import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ワンリキー" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],
	stage: "Basic",
	level: 18,

	attacks: [
		{
			name: { ja: "キック" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "なぐりとばす" },
			damage: 20,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "相手を相手のベンチポケモンと入れ替える。入れ替えるベンチポケモンは相手プレイヤーが選ぶ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690608,
				tcgplayer: 608177,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690608,
				tcgplayer: 608177,
			},
		},
	],
	rarity: "Common",
	dexId: [66],
}

export default card
