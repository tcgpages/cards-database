import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ゴローン" },
	illustrator: "Sachiko Adachi",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "イシツブテ" },
	level: 37,

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "すてみタックル" },
			damage: 70,
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "自分にも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+20" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676180,
				tcgplayer: 607682,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 676180,
				tcgplayer: 607682,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [75],
}

export default card
