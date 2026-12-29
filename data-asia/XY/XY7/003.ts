import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ラフレシア" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 130,
	types: ["Grass"],

	description: { ja: "世界一 大きな 花びらは 歩くたびに 揺れて 大量の 毒花粉を ばらまいている。" },
	stage: "Stage2",
	evolveFrom: { ja: "クサイハナ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "イライラかふん" },
			effect: { ja: "このポケモンがいるかぎり、おたがいのプレイヤーは、手札からグッズを出して使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ソーラービーム" },
			damage: 70,
			cost: ["Grass", "Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563515,
				tcgplayer: 603989,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563515,
				tcgplayer: 603989,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [45],
}

export default card
