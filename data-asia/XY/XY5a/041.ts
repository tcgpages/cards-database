import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "ヒポポタス" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "全身に 砂を まとうことで ばい菌から 体を 守る。 水に ぬれることが 苦手。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "ころがりタックル" },
			damage: 50,
			cost: ["Fighting", "Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563875,
				tcgplayer: 603670,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563875,
				tcgplayer: 603670,
			},
		},
	],
	rarity: "Common",
	dexId: [449],
}

export default card
