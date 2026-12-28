import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ミノムッチ くさきのミノ" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],
	stage: "Basic",
	level: 11,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ミノしんか" },
			effect: { ja: "このポケモンは、自分の番の中でなら、場に出したばかりの番でも進化させられる。" },
		},
	],

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 20,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676141,
				tcgplayer: 607661,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 676141,
				tcgplayer: 607661,
			},
		},
	],
	rarity: "Common",
	dexId: [412],
}

export default card
