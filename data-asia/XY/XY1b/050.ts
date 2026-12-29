import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "ビッパ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "なにごとにも 動じない 図太い 神経の 持ち主。 見かけの 割には 機敏に 活動する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひっさつまえば" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564477,
				tcgplayer: 603147,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564477,
				tcgplayer: 603147,
			},
		},
	],
	rarity: "Common",
	dexId: [399],
}

export default card
