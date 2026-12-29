import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "メノクラゲ" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "海の 浅い ところを 漂う。 釣り人が 間違って 釣り上げ 刺されることが 多いと 聞く。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なみにまぎれる" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "このポケモンと、ついているすべてのカードを、手札にもどす。" },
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
				cardmarket: 563794,
				tcgplayer: 603793,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563794 },
		},
	],
	rarity: "Common",
	dexId: [72],
}

export default card
