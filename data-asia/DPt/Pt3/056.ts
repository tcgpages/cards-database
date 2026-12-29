import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "サイホーン" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],
	stage: "Basic",
	level: 23,

	attacks: [
		{
			name: { ja: "ふみつけ" },
			damage: "10+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
		{
			name: { ja: "つのドリル" },
			damage: 50,
			cost: ["Fighting", "Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677607,
				tcgplayer: 607390,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677607 },
		},
	],
	rarity: "Common",
	dexId: [111],
}

export default card
