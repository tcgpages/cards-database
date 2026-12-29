import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "キングドラ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "かいていどうくつに すんでいる。 キングドラが みうごきすると きょだいな うずしおが うまれる。" },
	stage: "Stage2",
	evolveFrom: { ja: "シードラ" },
	level: 52,

	attacks: [
		{
			name: { ja: "アクアストリーム" },
			damage: "10×",
			cost: [],
			effect: { ja: "自分のトラッシュの水エネルギーを好きなだけ選び、相手プレイヤーに見せて、そのエネルギーの枚数×10ダメージ。その後、そのエネルギーをすべて山札にもどし、切る。" },
		},
		{
			name: { ja: "ドラゴンポンプ" },
			damage: "40+",
			cost: ["Water"],
			effect: { ja: "のぞむなら、自分の手札を2枚トラッシュしてよい。その場合、20ダメージを追加し、相手のベンチポケモン1匹にも、20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+30" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698337,
				tcgplayer: 606977,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698337,
				tcgplayer: 606977,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [230],
}

export default card
