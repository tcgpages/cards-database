import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "テッカニン" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "あまりに 高速で 動くため 姿が 見えなくなる ことがある。 樹液に 集まってくる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ツチニン" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "からぬけ" },
			effect: { ja: "この特性は、このカードを手札から出して進化させたとき、1回使える。自分の山札から「ヌケニン」を1枚選び、ベンチに出す。そして山札を切る。" },
		},
	],

	attacks: [
		{
			name: { ja: "つじぎり" },
			damage: 60,
			cost: ["Grass", "Colorless"],
			effect: { ja: "のぞむなら、このポケモンをベンチポケモンと入れ替えてよい。" },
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
				cardmarket: 569079,
				tcgplayer: 601540,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 569079 },
		},
	],
	rarity: "Uncommon",
	dexId: [291],
}

export default card
