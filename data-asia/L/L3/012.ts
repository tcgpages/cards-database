import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ブビィ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 30,
	types: ["Fire"],

	description: { ja: "かざんの ふんかこうで みつかる。 たいおんは 600ども あるので こがらだが あなどれない。" },
	stage: "Basic",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "てんしのねがお" },
			effect: { ja: "このポケモンは、ねむりならワザのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ひあそび" },
			cost: [],
			effect: { ja: "相手のバトルポケモンをやけどにする。このポケモンをねむりにする。" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668796,
				tcgplayer: 608388,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668796 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 668796,
				tcgplayer: 608469,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668796 },
		},
	],
	rarity: "Uncommon",
	dexId: [240],
}

export default card
