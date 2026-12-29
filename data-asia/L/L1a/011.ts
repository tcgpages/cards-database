import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "ツボツボ" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "つぼのような こうらの なかに たくわえられた きのみは とけて ドロドロの えきたいに なるという。" },
	stage: "Basic",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ツボごもり" },
			effect: { ja: "このポケモンは、ベンチにいるかぎり、ワザのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "どくづき" },
			damage: 30,
			cost: ["Fighting", "Fighting"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669925,
				tcgplayer: 608013,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669925 },
		},
	],
	rarity: "Holo Rare",
	dexId: [213],
}

export default card
