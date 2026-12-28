import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "オーダイル" },
	illustrator: "Kazuyuki Kano",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "ふだんは ゆっくりとした うごきだが えものに かみつくときは めにも とまらない スピードだ。" },
	stage: "Stage2",
	evolveFrom: { ja: "アリゲイツ" },
	level: 53,

	attacks: [
		{
			name: { ja: "エナジーサイクロン" },
			damage: "20×",
			cost: ["Water", "Water"],
			effect: { ja: "自分の手札のエネルギーを好きなだけ選び、相手プレイヤーに見せて、そのエネルギーの枚数×20ダメージ。その後、そのエネルギーをすべて山札にもどし、切る。" },
		},
		{
			name: { ja: "はかいのしっぽ" },
			damage: 60,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "相手の手札から、オモテを見ないでカードを1枚選び、トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+30" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699027,
				tcgplayer: 605809,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 699027,
				tcgplayer: 605809,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [160],
}

export default card
