import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "タッツー" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],

	description: { ja: "はったつした おおきな ヒレを すばやく うごかすことで まえを むいたまま うしろに いどうできる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たたく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ひれビンタ" },
			damage: "20×",
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669009,
				tcgplayer: 608806,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669009 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669009,
				tcgplayer: 608887,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669009 },
		},
	],
	rarity: "Common",
	dexId: [116],
}

export default card
