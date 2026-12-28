import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ベベノム" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "異世界に おいては 旅立ちの パートナーに 選ばれるほど 親しまれている ウルトラビースト。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "アイオープナー" },
			cost: ["Colorless"],
			effect: { ja: "ウラになっている自分のサイドのオモテをすべて見てから、もとにもどす。" },
		},
		{
			name: { ja: "つつく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598344,
				cardmarket: 469894,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [803],
}

export default card
