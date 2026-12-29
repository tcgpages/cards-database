import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "メリープ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 50,
	types: ["Lightning"],

	description: { ja: "ふわふわの たいもうは せいでんきが たまると 2ばいに ふくらむ。 さわると かんでんしてしまう。" },
	stage: "Basic",
	level: 11,

	attacks: [
		{
			name: { ja: "でんきショック" },
			damage: 10,
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
		{
			name: { ja: "バチバチ" },
			damage: 20,
			cost: ["Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698816,
				tcgplayer: 605936,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698816,
				tcgplayer: 605936,
			},
		},
	],
	rarity: "Common",
	dexId: [179],
}

export default card
