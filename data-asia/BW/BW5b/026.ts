import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "ノズパス" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "ピンチになると 磁力を 強め まわりにある 鉄の 塊を 引き寄せて 身を守ることも ある。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "いわおとし" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569100,
				tcgplayer: 601503,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569100,
				tcgplayer: 601503,
			},
		},
	],
	rarity: "Common",
	dexId: [299],
}

export default card
