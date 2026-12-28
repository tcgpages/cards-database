import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "ラブカス" },
	illustrator: "Motofumi Fujiwara",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "あたたかい うみに せいそくする。 ラブカスを みつけた カップルは えいえんの あいが つづくという。" },
	stage: "Basic",
	level: 28,

	attacks: [
		{
			name: { ja: "ランデブー" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札の一番上のカードをオモテにして、相手プレイヤーに見せてから、手札に加える。そのカードが「ポケモン」だったなら、自分の山札から、さらに2枚引く。" },
		},
		{
			name: { ja: "シンクロダンス" },
			damage: "10+",
			cost: ["Water"],
			effect: { ja: "自分と相手のエネルギーの数が同じなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698616,
				tcgplayer: 606854,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698616,
				tcgplayer: 606854,
			},
		},
	],
	rarity: "Common",
	dexId: [370],
}

export default card
