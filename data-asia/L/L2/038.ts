import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "ヤミカラス" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: { ja: "おいかけてくるものが いると くらい やまみちに さそいこみ さんざん まよわせるという。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かっくう" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ダークカッター" },
			damage: 30,
			cost: ["Darkness", "Colorless", "Colorless"],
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
				cardmarket: 669040,
				tcgplayer: 608832,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669040,
				tcgplayer: 608832,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669040 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669040 },
		},
	],
	rarity: "Common",
	dexId: [198],
}

export default card
