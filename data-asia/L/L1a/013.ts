import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "ガーディ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "じぶんより つよくて おおきな あいてにも おそれずに たちむかう ゆうかんで たのもしい せいかく。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "かえん" },
			damage: 40,
			cost: ["Fire", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 669927 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669927 },
		},
	],
	rarity: "Common",
	dexId: [58],
}

export default card
