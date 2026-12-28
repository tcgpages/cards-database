import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "名探偵ピカチュウ" },
	illustrator: "Framestore",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "失踪した ティムの 父親 ハリーの パートナー。 ハイハットカフェの 濃い コーヒーが お気に入り。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "コーヒーブレイク" },
			cost: ["Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
		{
			name: { ja: "どつく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 598416,
				cardmarket: 471029,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [25],
}

export default card
