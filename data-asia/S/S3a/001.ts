import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "ビードル" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],

	description: { ja: "毒針は とても 強力。 目立つ 体の 色は 相手に 警戒を させるためだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "むしのよかん" },
			cost: ["Grass"],
			effect: { ja: "自分の山札から草ポケモンを2枚まで選び、相手に見せて、手札に加える。そして山札を切る。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 571985 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [13],
}

export default card
