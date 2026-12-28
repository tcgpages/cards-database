import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "シードラ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "トゲが てきから みを まもる。 ひれや ホネが かんぽうやくの ざいりょうとして ちょうほうされる。" },
	stage: "Stage1",
	evolveFrom: { ja: "タッツー" },
	level: 35,

	attacks: [
		{
			name: { ja: "アクアポンプ" },
			damage: "30+",
			cost: ["Water"],
			effect: { ja: "のぞむなら、自分の手札の水エネルギーを2枚までトラッシュしてよい。その場合、トラッシュしたエネルギーの枚数×10ダメージを追加。" },
		},
		{
			name: { ja: "たきのぼり" },
			damage: 50,
			cost: ["Water", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698336,
				tcgplayer: 606998,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698336,
				tcgplayer: 606998,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [117],
}

export default card
