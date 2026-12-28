import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "グラードンEX" },
	illustrator: "Ryota Murayama",
	category: "Pokemon",
	hp: 180,
	types: ["Fighting"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "はかいのツメ" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "だいせつだん" },
			damage: 130,
			cost: ["Fighting", "Fighting", "Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563873,
				tcgplayer: 603666,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563873,
				tcgplayer: 603666,
			},
		},
	],
	rarity: "Double rare",
	dexId: [383],
}

export default card
