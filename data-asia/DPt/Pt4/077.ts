import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "アルセウス LV.X" },
	illustrator: "Shizurow",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "アルセウス" },
	level: "X",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "しんらばんしょう" },
			effect: { ja: "このポケモンは、自分の場の「アルセウス」に書いてあるワザをすべて、このポケモンのワザとして使える（ワザエネルギーが、このポケモンについていないなら、使えない）。" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 676227 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 676227 },
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [493],
}

export default card
