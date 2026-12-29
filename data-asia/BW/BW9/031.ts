import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ムンナ" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "悪い 夢に うなされている ポケモンや 人の 前に 現われ その夢を 食べてしまう ポケモン。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つぶやく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ねんじる" },
			damage: "10+",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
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
				cardmarket: 567543,
				tcgplayer: 602751,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567543,
				tcgplayer: 602751,
			},
		},
	],
	rarity: "Common",
	dexId: [517],
}

export default card
