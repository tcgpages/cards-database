import { Card } from "../../../interfaces"
import Set from "../L2-Sb"

const card: Card = {
	set: Set,
	name: { ja: "デルビル" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 50,
	types: ["Darkness"],

	description: { ja: "なかまに れんらく するときと えものを おいつめるときでは なきごえの しゅるいが ちがうのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "するどいキバ" },
			damage: 30,
			cost: ["Darkness", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 669090 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 669090 },
		},
	],
	rarity: "None",
	dexId: [228],
}

export default card
