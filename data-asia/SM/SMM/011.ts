import { Card } from "../../../interfaces"
import Set from "../SMM"

const card: Card = {
	set: Set,
	name: { ja: "アローラ ベトベター" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 80,
	types: ["Darkness"],

	description: { ja: "アローラの ゴミ処分場 には １００匹前後が 棲んでいる。 みな たくさん ゴミを 食う 働きもの。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "もってくる" },
			cost: [],
			effect: { ja: "自分の山札を2枚引く。" },
		},
		{
			name: { ja: "ヘドロばくだん" },
			damage: 30,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564674,
				tcgplayer: 596342,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [88],
}

export default card
