import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "キャタピー" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 30,
	types: ["Grass"],

	description: { ja: "あしの さきは どんなところにも すいつく きゅうばん。 ひっしに きのぼりをして はっぱを たべる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 20,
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
				cardmarket: 669994,
				tcgplayer: 608236,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669994 },
		},
	],
	rarity: "Common",
	dexId: [10],
}

export default card
