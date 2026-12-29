import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "なみのりピカチュウ" },
	illustrator: "Toshinao Aoki",
	category: "Pokemon",
	hp: 50,
	types: ["Lightning"],

	description: { ja: "ある なつやすみ。なみの たかい かいがんで、なみのりを している ピカチュウが はっけん された。" },
	stage: "Basic",
	level: 13,

	attacks: [
		{
			name: { ja: "なみのり" },
			damage: 30,
			cost: ["Water", "Water"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 678169 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 678169 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [25],
}

export default card
