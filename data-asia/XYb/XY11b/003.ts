import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "ハネッコ" },
	illustrator: "Mina Nakai",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],

	description: { ja: "風に 流されて 漂う。 野山に ハネッコが 集まり出すと 春が 訪れると 言われている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はねる" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562562,
				tcgplayer: 603285,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562562,
				tcgplayer: 603285,
			},
		},
	],
	rarity: "Common",
	dexId: [187],
}

export default card
