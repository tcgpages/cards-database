import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "ランターン" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "チョンチー" },

	attacks: [
		{
			name: { ja: "ピッカリだま" },
			damage: 20,
			cost: ["Lightning"],
		},
		{
			name: { ja: "スプラッシュボルト" },
			damage: "30+",
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613712,
				cardmarket: 571221,
			},
		},
	],
	rarity: "Promo",
	dexId: [171],
}

export default card
