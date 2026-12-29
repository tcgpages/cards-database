import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ミミッキュ" },
	illustrator: "Hasuno",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "恐ろしい 姿を ボロ布で 隠し 人や 他のポケモンに 近づく 寂しがりや。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "さけび" },
			cost: ["Colorless"],
			effect: { ja: "おたがいのバトルポケモンを、それぞれこんらんにする。" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 470004 },
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [778],
}

export default card
