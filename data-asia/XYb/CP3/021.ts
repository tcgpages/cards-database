import { Card } from "../../../interfaces"
import Set from "../CP3"

const card: Card = {
	set: Set,
	name: { ja: "フラベベ" },
	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 40,
	types: ["Fairy"],

	description: { ja: "大丈夫。 誰もキミのお花を とったりしないよ。 怒った顔も かわいいね。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はっぱカッター" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563136,
				tcgplayer: 605460,
			},
		},
	],
	rarity: "Common",
	dexId: [669],
}

export default card
