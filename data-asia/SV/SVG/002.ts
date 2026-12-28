import { Card } from "../../../interfaces"
import Set from "../SVG"

const card: Card = {
	set: Set,
	name: { ja: "フシギソウ" },
	illustrator: "Yuu Nishida",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],

	description: { ja: "太陽の 光を 浴びるほど 体に 力が わいて 背中の つぼみが 育っていく。" },
	stage: "Stage1",
	evolveFrom: { ja: "フシギダネ" },

	attacks: [
		{
			name: { ja: "やどりぎのタネ" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "このポケモンのHPを「20」回復する。" },
		},
		{
			name: { ja: "つるのムチ" },
			damage: 80,
			cost: ["Grass", "Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 744965,
				tcgplayer: 589039,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [2],
}

export default card
