import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "グライオン" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "しっぽで きのえだに ぶらさがり えものを かんさつする。すきを みて じょうくうから おそいかかる。" },
	stage: "Stage1",
	evolveFrom: { ja: "グライガー" },
	level: 42,

	attacks: [
		{
			name: { ja: "バーニングポイズン" },
			cost: [],
			effect: { ja: "どくまたはやけどを選び、相手をその特殊状態にする。のぞむなら、自分と自分についているすべてのカードを、自分の手札にもどしてよい。" },
		},
		{
			name: { ja: "ついげき" },
			damage: "40+",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "相手が特殊状態なら、40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698496,
				tcgplayer: 606901,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698496,
				tcgplayer: 606901,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [472],
}

export default card
