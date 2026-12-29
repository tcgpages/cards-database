import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "メガヤンマ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],

	description: { ja: "高速で 飛んで すれ違った 相手の 首を 一瞬で かみちぎる 戦い方を 好む。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤンヤンマ" },

	attacks: [
		{
			name: { ja: "ふきながし" },
			cost: ["Grass"],
			effect: { ja: "自分の手札をすべて山札にもどし、山札を切る。その後、山札を6枚引く。" },
		},
		{
			name: { ja: "きしゅうこうげき" },
			damage: "50+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "この番、このポケモンがベンチからバトル場に出ていたなら、50ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563962,
				tcgplayer: 603639,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563962 },
		},
	],
	rarity: "Uncommon",
	dexId: [469],
}

export default card
