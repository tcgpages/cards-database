import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ゴルダック" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "コダック" },
	level: 47,

	attacks: [
		{
			name: { ja: "およぐ" },
			damage: 30,
			cost: [],
			effect: { ja: "相手の場に水エネルギーがあるとき、のぞむなら、このワザのダメージを、バトルポケモンではなくベンチポケモン1匹に与えてよい。" },
		},
		{
			name: { ja: "ウォータースライド" },
			damage: "40+",
			cost: ["Water", "Colorless"],
			effect: { ja: "のぞむなら、自分のエネルギーをすべて、自分のベンチポケモン1匹につけ替えてよい。その場合、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678609,
				tcgplayer: 607071,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678609,
				tcgplayer: 607071,
			},
		},
	],
	rarity: "Rare",
	dexId: [55],
}

export default card
