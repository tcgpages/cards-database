import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "ビードル" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "毒針は とても 強力。 目立つ 体の 色は 相手に 警戒を させるためだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ふえる" },
			cost: ["Grass"],
			effect: { ja: "自分の山札から「ビードル」を1枚選び、ベンチに出す。そして山札を切る。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563755,
				tcgplayer: 603800,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563755,
				tcgplayer: 603800,
			},
		},
	],
	rarity: "Common",
	dexId: [13],
}

export default card
