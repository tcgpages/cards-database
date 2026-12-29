import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ムンナ" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "悪い 夢に うなされている ポケモンや 人の 前に 現われ その夢を 食べてしまう ポケモン。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みすかす" },
			cost: ["Psychic"],
			effect: { ja: "相手の手札を見る。" },
		},
		{
			name: { ja: "にどずつき" },
			damage: "20×",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563996,
				tcgplayer: 603610,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563996,
				tcgplayer: 603610,
			},
		},
	],
	rarity: "Common",
	dexId: [517],
}

export default card
