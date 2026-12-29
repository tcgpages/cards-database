import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "ヨマワル" },
	illustrator: "match",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "どこまでも 獲物を 追い続ける。 執念深い 性格だが 朝日が 昇ると あきらめる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "よみがえり" },
			cost: ["Colorless"],
			effect: { ja: "相手のトラッシュからたねポケモンを1枚選び、相手のベンチに出す。" },
		},
		{
			name: { ja: "そっとのせる" },
			cost: ["Psychic"],
			effect: { ja: "相手のバトルポケモンにダメカンを1個のせる。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564336,
				tcgplayer: 603345,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564336,
				tcgplayer: 603345,
			},
		},
	],
	rarity: "Common",
	dexId: [355],
}

export default card
