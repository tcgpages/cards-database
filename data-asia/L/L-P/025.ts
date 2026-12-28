import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "ホーホー" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "たいないの じかんの かんかくは どんなときでも せいかくで きまった リズムで くびをかしげる。" },
	stage: "Basic",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ふみん" },
			effect: { ja: "このポケモンはねむりにならない。" },
		},
	],

	attacks: [
		{
			name: { ja: "つつく" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 608564,
				cardmarket: 566101,
			},
		},
	],
	rarity: "Promo",
	dexId: [163],
}

export default card
