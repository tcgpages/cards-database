import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "エムリット" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "エムリットが 飛び回ったことで 人々に 生きるときの 喜び 悲しみ というものが 生まれた。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "いしきのとばり" },
			effect: { ja: "このポケモンと「ユクシー」「アグノム」が自分の場にいるかぎり、自分のポケモン全員の弱点は、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "サイコショット" },
			damage: 30,
			cost: ["Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567541,
				tcgplayer: 602750,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 567541,
				tcgplayer: 602750,
			},
		},
	],
	rarity: "Rare",
	dexId: [481],
}

export default card
