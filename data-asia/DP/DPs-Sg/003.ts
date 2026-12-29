import { Card } from "../../../interfaces"
import Set from "../DPs-Sg"

const card: Card = {
	set: Set,
	name: { ja: "シェイミ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],
	stage: "Basic",
	level: 44,

	attacks: [
		{
			name: { ja: "エナジーブロー" },
			damage: "10+",
			cost: [],
			effect: { ja: "自分のエネルギー×10ダメージを追加。" },
		},
		{
			name: { ja: "アロマセラピー" },
			damage: 40,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "自分のポケモン全員から、ダメージカウンターをそれぞれ2個ずつとる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690548,
				tcgplayer: 609085,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690548,
				tcgplayer: 609085,
			},
		},
	],
	rarity: "None",
	dexId: [492],
}

export default card
