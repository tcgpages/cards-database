import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "ニューラ" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: { ja: "鋭いツメを 指の 中に 隠している。 いきなり 伸ばして 襲ってきた 相手を ひるませる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ごろにゃん" },
			damage: 10,
			cost: ["Darkness"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562587,
				tcgplayer: 603310,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562587 },
		},
	],
	rarity: "Common",
	dexId: [215],
}

export default card
