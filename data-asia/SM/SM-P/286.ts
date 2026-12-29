import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "コダック" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "いつも 頭痛で 悩んでいる。 痛みが ひどいときほど 強力な 念力を 放つ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "さけび" },
			cost: ["Colorless"],
			effect: { ja: "おたがいのバトルポケモンを、それぞれこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598363,
				cardmarket: 469989,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [54],
}

export default card
