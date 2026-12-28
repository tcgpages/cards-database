import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "ユキメノコ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "マイナス５０どの れいきを はいて あいてを こおらせる。どうたいに みえる ぶぶんは じつは くうどう。" },
	stage: "Stage1",
	evolveFrom: { ja: "ユキワラシ" },
	level: 46,

	attacks: [
		{
			name: { ja: "みちづれ" },
			cost: ["Psychic"],
			effect: { ja: "自分の超エネルギーを1個トラッシュ。次の相手の番、ワザのダメージで自分の残りHPがなくなったなら、そのワザを使ったポケモンをきぜつさせる。" },
		},
		{
			name: { ja: "こごえるいぶき" },
			damage: 40,
			cost: ["Water", "Colorless"],
			effect: { ja: "相手をねむりにする。相手のベンチポケモン全員に、ダメージカウンターを、それぞれ1個ずつのせる。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698349,
				tcgplayer: 606967,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698349,
				tcgplayer: 606967,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [478],
}

export default card
