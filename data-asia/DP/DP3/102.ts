import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "タツベイ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "おおぞらを とぶことを ゆめみて まいにち とぶ れんしゅうのために がけから とびおりている。" },
	stage: "Basic",
	level: 11,

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "いかり" },
			damage: "10+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のダメージカウンター×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "+10" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698885,
				tcgplayer: 605887,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698885,
				tcgplayer: 605887,
			},
		},
	],
	rarity: "Common",
	dexId: [371],
}

export default card
