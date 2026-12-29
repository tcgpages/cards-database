import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "トサキント" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "背びれ 胸びれ 尾びれが 優雅に たなびくので 水の踊り子 と呼ばれる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とつげき" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "このポケモンにも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563396,
				tcgplayer: 604079,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563396 },
		},
	],
	rarity: "Common",
	dexId: [118],
}

export default card
