import { Card } from "../../../interfaces"
import Set from "../XYC"

const card: Card = {
	set: Set,
	name: { ja: "ペロリーム" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Fairy"],

	description: { ja: "わずかな においでも かぎわける 敏感な きゅうかくを 活かして パティシエの 手伝いを している。" },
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
			type: "normal",
			thirdParty: {
				cardmarket: 563924,
				tcgplayer: 605144,
			},
		},
	],
	rarity: "None",
	dexId: [685],
}

export default card
