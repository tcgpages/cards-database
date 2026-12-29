import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "リオル" },
	illustrator: "You Iribi",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "体から 発する 波動は 怖いとき 悲しいときに 強まり ピンチを 仲間に 伝える。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ダブルスマッシュ" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562980,
				tcgplayer: 602922,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562980 },
		},
	],
	rarity: "Common",
	dexId: [447],
}

export default card
