import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "ムチュール" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 30,
	types: ["Psychic"],

	description: { ja: "くちびるが いちばん びんかん。 なんでも まず くちびるで ふれて どんなものか かくにんする。" },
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
			name: { ja: "おふざけ" },
			cost: [],
			effect: { ja: "相手のポケモンについているエネルギーを1個、相手の別のポケモンにつけ替える。このポケモンをねむりにする。" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669951,
				tcgplayer: 608040,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669951 },
		},
	],
	rarity: "Holo Rare",
	dexId: [238],
}

export default card
