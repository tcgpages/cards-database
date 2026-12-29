import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "スバメ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "強い 相手にも 勇敢に 立ち向かう 根性の 持ち主。 暖かい 土地を 目指して 飛ぶ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つばめがえし" },
			damage: "10+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564537,
				tcgplayer: 603125,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564537,
				tcgplayer: 603125,
			},
		},
	],
	rarity: "Common",
	dexId: [276],
}

export default card
