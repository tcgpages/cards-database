import { Card } from "../../../interfaces"
import Set from "../CP3"

const card: Card = {
	set: Set,
	name: { ja: "ペロリーム" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 90,
	types: ["Fairy"],

	description: { ja: "ペロリームが お手伝いする ケーキは いつも 仲良しのあの子に そっくりーむ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ペロッパフ" },

	attacks: [
		{
			name: { ja: "したでとる" },
			cost: ["Fairy"],
			effect: { ja: "自分の山札を3枚引く。" },
		},
		{
			name: { ja: "ようせいのかぜ" },
			damage: 40,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563139,
				tcgplayer: 605475,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [685],
}

export default card
