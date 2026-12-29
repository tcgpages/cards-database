import { Card } from "../../../interfaces"
import Set from "../CLK"

const card: Card = {
	set: Set,
	name: { ja: "スリーパー" },
	illustrator: "OOYAMA",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "スリープ" },

	attacks: [
		{
			name: { ja: "ヨガのポーズ" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "さいみんはどう" },
			damage: 70,
			cost: ["Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 744637,
				tcgplayer: 591886,
			},
		},
	],
	rarity: "None",
	dexId: [97],
}

export default card
