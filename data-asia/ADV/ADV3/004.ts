import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "ツチニン" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きゅうけつ" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "相手に与えたダメージぶんのダメージカウンターを、自分からとりのぞく。" },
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
				cardmarket: 784324,
				tcgplayer: 612964,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784324,
				tcgplayer: 612964,
			},
		},
	],
	rarity: "Common",
	dexId: [290],
}

export default card
