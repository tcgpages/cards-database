import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ジーランス" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],
	stage: "Basic",
	level: 36,

	attacks: [
		{
			name: { ja: "グランドスウェル" },
			cost: ["Fighting"],
			effect: { ja: "場にある相手の「ポケモンのどうぐ」「スタジアム」の合計×30ダメージを、相手のポケモン1匹に与える。" },
		},
		{
			name: { ja: "ドわすれ" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "相手のワザを1つ選ぶ。次の相手の番、その相手は、そのワザを使えない。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677611,
				tcgplayer: 607461,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677611 },
		},
	],
	rarity: "Uncommon",
	dexId: [369],
}

export default card
