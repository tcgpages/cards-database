import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "ヒトデマン" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "体の 中心で 光る コアが ある限り 体が ちぎれても 再生できる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とつげき" },
			damage: 30,
			cost: ["Water", "Colorless"],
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
				cardmarket: 564506,
				tcgplayer: 603094,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564506,
				tcgplayer: 603094,
			},
		},
	],
	rarity: "Common",
	dexId: [120],
}

export default card
