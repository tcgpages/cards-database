import { Card } from "../../../interfaces"
import Set from "../ADV2"

const card: Card = {
	set: Set,
	name: { ja: "ルンパッパ" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],
	stage: "Stage2",
	evolveFrom: { ja: "ハスブレロ" },

	attacks: [
		{
			name: { ja: "ハイドロパンチ" },
			damage: "50+",
			cost: ["Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784394,
				tcgplayer: 613555,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784394 },
		},
	],
	rarity: "Holo Rare",
	dexId: [272],
}

export default card
