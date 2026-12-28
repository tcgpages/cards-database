import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "ヒノアラシ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "いつもは せなかを まるめている。 おこったとき おどろいたとき せなかから ほのおが ふきだす。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たたく" },
			damage: 10,
			cost: ["Fire"],
		},
		{
			name: { ja: "ほのお" },
			damage: 20,
			cost: ["Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670007,
				tcgplayer: 608249,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 670007 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 670007 },
		},
	],
	rarity: "Common",
	dexId: [155],
}

export default card
