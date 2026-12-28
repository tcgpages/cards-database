import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 40,
	types: ["Lightning"],

	description: { ja: "ほっぺたの りょうがわに ちいさい でんきぶくろを もつ。 ピンチのときに ほうでんする。" },
	stage: "Basic",
	level: 12,

	attacks: [
		{
			name: { ja: "かじる" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "でんげき" },
			damage: 30,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、自分にも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 678168 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 678168 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [25],
}

export default card
