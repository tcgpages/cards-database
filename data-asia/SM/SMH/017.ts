import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "バオップ" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "知能が 高く 木の実は 焼いてから 食べる 習性。 人の 手伝いを 好んでいる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ほのお" },
			damage: 10,
			cost: ["Fire"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564895,
				tcgplayer: 599232,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [513],
}

export default card
