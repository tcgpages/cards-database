import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "ハスブレロ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "釣り人を 見つけると 水中から 釣り糸を 引っ張り ジャマして 喜ぶ いたずらもの。" },
	stage: "Stage1",
	evolveFrom: { ja: "ハスボー" },

	attacks: [
		{
			name: { ja: "ひっかける" },
			damage: 20,
			cost: ["Grass"],
		},
		{
			name: { ja: "たたく" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563759,
				tcgplayer: 603765,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563759,
				tcgplayer: 603765,
			},
		},
	],
	rarity: "Common",
	dexId: [271],
}

export default card
