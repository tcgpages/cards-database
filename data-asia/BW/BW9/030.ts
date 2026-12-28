import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "アグノム" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "アグノムが 飛び回ったことで 人々に なにかを するための 決意 というものが 生まれた。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "いれかわる" },
			cost: ["Colorless"],
			effect: { ja: "このポケモンをベンチポケモンと入れ替える。" },
		},
		{
			name: { ja: "サイコジャミング" },
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手の場のポケモンについている特殊エネルギーを好きなだけ選び、相手の場のポケモンに好きなようにつけ替える。" },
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
				cardmarket: 567542,
				tcgplayer: 602709,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567542,
				tcgplayer: 602709,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [482],
}

export default card
