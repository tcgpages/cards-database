import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "ヨーテリー" },
	illustrator: "match",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "顔を 覆う 長い 毛は 優れた レーダー。 周囲の 様子を 敏感に 察知する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "かみつく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564539,
				tcgplayer: 603127,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564539,
				tcgplayer: 603127,
			},
		},
	],
	rarity: "Common",
	dexId: [506],
}

export default card
