import { Card } from "../../../interfaces"
import Set from "../CP3"

const card: Card = {
	set: Set,
	name: { ja: "ニャオニクス" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "遥かな静寂。 ふたつの灯火。 明けない夜を 待ち続けてる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ニャスパー" },

	attacks: [
		{
			name: { ja: "みみであやつる" },
			cost: ["Psychic"],
			effect: { ja: "相手の場のポケモンにのっているダメカンを好きなだけ選び、相手の場のポケモンに好きなようにのせ替える。" },
		},
		{
			name: { ja: "サイコキネシス" },
			damage: "60+",
			cost: ["Psychic", "Psychic", "Psychic"],
			effect: { ja: "相手のバトルポケモンについているエネルギーの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563132,
				tcgplayer: 605471,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [678],
}

export default card
