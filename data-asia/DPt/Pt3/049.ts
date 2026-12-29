import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "チリーン" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],
	stage: "Basic",
	level: 30,

	attacks: [
		{
			name: { ja: "いやしのすず" },
			cost: ["Colorless"],
			effect: { ja: "自分のポケモン全員から、ダメージカウンターをそれぞれ3個ずつとる。" },
		},
		{
			name: { ja: "ネオサイコウェーブ" },
			cost: ["Psychic"],
			effect: { ja: "相手のポケモン1匹に、そのポケモンのエネルギーの数ぶんのダメージカウンターをのせる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677600,
				tcgplayer: 607374,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 677600,
				tcgplayer: 607374,
			},
		},
	],
	rarity: "Common",
	dexId: [358],
}

export default card
