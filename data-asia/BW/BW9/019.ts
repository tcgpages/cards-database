import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ユキカブリ" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "人間に 興味が あるのか 雪山で 足跡を 見つけると そのまわりに 集まって来る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たたく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "はっぱカッター" },
			damage: 40,
			cost: ["Grass", "Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567531,
				tcgplayer: 602774,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567531,
				tcgplayer: 602774,
			},
		},
	],
	rarity: "Common",
	dexId: [459],
}

export default card
