import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "スリープ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "ユメを 食べるという 伝説の 生き物 バクの 子孫。 催眠術が 得意だ。" },
	stage: "Basic",
	level: 12,

	attacks: [
		{
			name: { ja: "はたく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "あやしいひかり" },
			damage: 10,
			cost: ["Psychic", "Psychic"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562503,
				tcgplayer: 606099,
			},
		},
	],
	rarity: "Common",
	dexId: [96],
}

export default card
