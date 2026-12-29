import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "バルキー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 30,
	types: ["Fighting"],

	description: { ja: "てごろな あいてを みつけると すぐに なぐりかかってくるので ちいさくても ゆだんならない。" },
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
			name: { ja: "やんちゃパンチ" },
			damage: 30,
			cost: [],
			effect: { ja: "このワザのダメージは弱点・抵抗力の計算をしない。このポケモンをねむりにする。" },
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
				cardmarket: 670041,
				tcgplayer: 608283,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 670041,
				tcgplayer: 608354,
			},
		},
	],
	rarity: "Rare",
	dexId: [236],
}

export default card
