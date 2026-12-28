import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "フシギソウ" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "フシギダネ" },
	level: 26,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "しんかのかふん" },
			effect: { ja: "自分の番に、このカードを手札から出してポケモンを進化させたとき、1回使える。相手のバトルポケモンをねむりにする。" },
		},
	],

	attacks: [
		{
			name: { ja: "いあいぎり" },
			damage: 50,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677522,
				tcgplayer: 607451,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677522 },
		},
	],
	rarity: "Uncommon",
	dexId: [2],
}

export default card
