import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ポチエナ" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 50,
	types: ["Darkness"],
	stage: "Basic",
	level: 12,

	attacks: [
		{
			name: { ja: "とおぼえ" },
			cost: [],
			effect: { ja: "自分の山札の「ポチエナ」を1枚、自分のベンチに出す。その後、山札を切る。" },
		},
		{
			name: { ja: "とびかかる" },
			damage: 20,
			cost: ["Darkness"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 678645 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678645,
				tcgplayer: 607032,
			},
		},
	],
	rarity: "Common",
	dexId: [261],
}

export default card
