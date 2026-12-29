import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "スイクンex" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],
	stage: "Basic",
	suffix: "ex",

	attacks: [
		{
			name: { ja: "エネターン" },
			cost: ["Water"],
		},
		{
			name: { ja: "ぎゃくすいりゅう" },
			damage: "50+",
			cost: ["Water", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784229,
				tcgplayer: 612874,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784229 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [245],
}

export default card
