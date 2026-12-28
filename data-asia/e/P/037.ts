import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "ハッサム" },
	illustrator: "Hisao Nakamura",
	category: "Pokemon",
	hp: 80,
	types: ["Metal"],
	stage: "Stage1",
	evolveFrom: { ja: "ストライク" },

	attacks: [
		{
			name: { ja: "ねらってつかむ" },
			damage: 20,
			cost: ["Metal", "Colorless"],
		},
		{
			name: { ja: "ヘビーメタル" },
			damage: "30+",
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613730,
				cardmarket: 571227,
			},
		},
	],
	rarity: "Promo",
	dexId: [212],
}

export default card
