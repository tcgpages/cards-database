import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "イシツブテ" },
	illustrator: "Motofumi Fujiwara",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],
	stage: "Basic",
	level: 14,

	attacks: [
		{
			name: { ja: "れんぞくいしなげ" },
			damage: "10×",
			cost: ["Fighting"],
			effect: { ja: "ウラが出るまでコインを投げ続け、オモテ×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+10" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676179,
				tcgplayer: 607679,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676179 },
		},
	],
	rarity: "Common",
	dexId: [74],
}

export default card
