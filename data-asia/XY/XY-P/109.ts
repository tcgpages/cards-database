import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ミズゴロウ" },
	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "頭の ヒレで 水の 流れを 感じて まわりの 様子を 知る。 岩を 持ち上げる 力持ち。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Water"],
		},
		{
			name: { ja: "どろかけ" },
			damage: 20,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602014,
				cardmarket: 553264,
			},
		},
	],
	rarity: "Promo",
	dexId: [258],
}

export default card
