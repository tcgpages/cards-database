import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "モココ" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],
	stage: "Stage1",
	evolveFrom: { ja: "メリープ" },
	level: 22,

	attacks: [
		{
			name: { ja: "スパーク" },
			damage: 10,
			cost: ["Lightning"],
			effect: { ja: "相手のベンチポケモン2匹にも、それぞれ10ダメージ。" },
		},
		{
			name: { ja: "テールコード" },
			damage: 30,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "相手のエネルギーを1個、相手の別のポケモンにつけ替える。（相手のポケモンが1匹なら、この効果はなくなる。）" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678621,
				tcgplayer: 607095,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678621,
				tcgplayer: 607095,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [180],
}

export default card
