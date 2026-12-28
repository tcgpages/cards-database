import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "メルタン" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 60,
	types: ["Metal"],

	description: { ja: "とろりと 溶けた 鋼の 体。 地中の 鉄分や 金属を 溶かして 吸収する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ふえる" },
			cost: ["Metal"],
			effect: { ja: "自分の山札にある「メルタン」を1枚、ベンチに出す。そして山札を切る。" },
		},
		{
			name: { ja: "ビーム" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598361,
				cardmarket: 469979,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [808],
}

export default card
