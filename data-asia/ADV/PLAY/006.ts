import { Card } from "../../../interfaces"
import Set from "../PLAY"

const card: Card = {
	set: Set,
	name: { ja: "セレビィex" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],
	stage: "Basic",
	suffix: "ex",

	attacks: [
		{
			name: { ja: "スパイラルリーフ" },
			cost: ["Grass"],
		},
		{
			name: { ja: "タイムトラップ" },
			damage: 30,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613916,
				cardmarket: 570933,
			},
		},
	],
	rarity: "Promo",
	dexId: [251],
}

export default card
