import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "オオタチ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "ははおやは ほそながい からだで こどもを つつみこみ ねむらせる。 はやい うごきで てきを おいこむ。" },
	stage: "Stage1",
	evolveFrom: { ja: "オタチ" },
	level: 35,

	attacks: [
		{
			name: { ja: "するどいめ" },
			cost: [],
			effect: { ja: "自分の山札の好きなカードを2枚まで選び、手札に加える。その後、山札を切る。" },
		},
		{
			name: { ja: "バトンタッチ" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "のぞむなら、自分を自分のベンチポケモンと入れ替えてよい。その場合、自分のエネルギーを好きなだけ選び、新しく出したバトルポケモンにつけ替える。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698878,
				tcgplayer: 605915,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 698878 },
		},
	],
	rarity: "Rare",
	dexId: [162],
}

export default card
