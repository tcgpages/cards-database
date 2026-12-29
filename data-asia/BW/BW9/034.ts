import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ユニラン" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 30,
	types: ["Psychic"],

	description: { ja: "体が 特殊な 液体に 包まれているので どんな 厳しい 状況でも 平気なのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かくれる" },
			cost: ["Psychic"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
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
				cardmarket: 567546,
				tcgplayer: 602775,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567546,
				tcgplayer: 602775,
			},
		},
	],
	rarity: "Common",
	dexId: [577],
}

export default card
