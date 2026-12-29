import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ヘルガー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: { ja: "ヘルガーの ぶきみな とおぼえは じごくから しにがみが よぶ こえと むかしの ひとは そうぞうしていた。" },
	stage: "Stage1",
	evolveFrom: { ja: "デルビル" },
	level: 41,

	attacks: [
		{
			name: { ja: "あんこくのキバ" },
			damage: 20,
			cost: ["Darkness"],
			effect: { ja: "相手の手札から、オモテを見ないでカードを1枚選び、トラッシュ。" },
		},
		{
			name: { ja: "くろいほのお" },
			damage: "40+",
			cost: ["Fire", "Colorless"],
			effect: {
				ja: "のぞむなら、自分の炎エネルギーを1個、または悪エネルギーを1個トラッシュしてよい。炎をトラッシュしたなら、相手をやけどにする。悪をトラッシュしたなら、30ダメージを追加。",
			},
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698718,
				tcgplayer: 606764,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698718,
				tcgplayer: 606764,
			},
		},
	],
	rarity: "Rare",
	dexId: [229],
}

export default card
