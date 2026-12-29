import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "コモルー" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "タツベイ" },
	level: 35,

	attacks: [
		{
			name: { ja: "のしかかり" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
		{
			name: { ja: "ころがる" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Colorless", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690632,
				tcgplayer: 608218,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690632,
				tcgplayer: 608218,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [372],
}

export default card
