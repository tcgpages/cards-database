import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "サイドン" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "サイホーン" },
	level: 45,

	attacks: [
		{
			name: { ja: "みだれづき" },
			damage: "20×",
			cost: ["Fighting"],
			effect: { ja: "コインを3回投げ、オモテ×20ダメージ。" },
		},
		{
			name: { ja: "がんせきおとし" },
			damage: 60,
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "このワザは、相手の抵抗力に関係なく、ダメージを与える。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677608,
				tcgplayer: 607462,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 677608,
				tcgplayer: 607462,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [112],
}

export default card
