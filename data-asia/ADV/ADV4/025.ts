import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "カブト" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "ちていのかせき" },

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "かたいからだ" },
			effect: { ja: "このポケモンがワザによって受けるダメージは、「-20」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "よんでくる" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "つきさす" },
			damage: 20,
			cost: ["Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784227,
				tcgplayer: 612884,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784227 },
		},
	],
	rarity: "Uncommon",
	dexId: [140],
}

export default card
