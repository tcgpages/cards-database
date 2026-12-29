import { Card } from "../../../interfaces"
import Set from "../LL"

const card: Card = {
	set: Set,
	name: { ja: "ゴース" },
	illustrator: "Takashi Yamaguchi",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "そっとのせる" },
			cost: ["Psychic"],
			effect: { ja: "相手のポケモン1匹に、ダメカンを1個のせる。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 668947,
				tcgplayer: 608632,
			},
		},
	],
	rarity: "Common",
	dexId: [92],
}

export default card
