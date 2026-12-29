import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ウインディ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],
	stage: "Stage1",
	evolveFrom: { ja: "ガーディ" },
	level: 53,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "フレアコンディション" },
			effect: { ja: "このポケモンに炎エネルギーがついているなら、このポケモンの弱点は、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "オーバーダウン" },
			damage: "30+",
			cost: ["Fire", "Colorless"],
			effect: { ja: "のぞむなら、30ダメージを追加してよい。その場合、自分をやけどにする。" },
		},
		{
			name: { ja: "いかりのほのお" },
			damage: "60+",
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "自分の炎エネルギーを1個トラッシュし、自分のダメージカウンター×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678090,
				tcgplayer: 607168,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 678090 },
		},
	],
	rarity: "Holo Rare",
	dexId: [59],
}

export default card
