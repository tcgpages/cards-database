import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "コイキング" },
	illustrator: "Yusuke Ohmura",
	category: "Pokemon",
	hp: 30,
	types: ["Water"],

	description: { ja: "せかいいち よわいと いわれる コイキングが なぜ いきのこって いるのか だれも わからない。" },
	stage: "Basic",
	level: 13,

	attacks: [
		{
			name: { ja: "じたばた" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "自分のダメージカウンター×10ダメージ。" },
		},
		{
			name: { ja: "りゅうのいかり" },
			damage: 60,
			cost: ["Water", "Water"],
			effect: { ja: "コインを2回投げ、1回でもウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699023,
				tcgplayer: 605786,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699023,
				tcgplayer: 605786,
			},
		},
	],
	rarity: "Common",
	dexId: [129],
}

export default card
