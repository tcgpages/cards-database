import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "フローゼルGL LV.X" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "フローゼルGL" },
	level: "X",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ウォーターレスキュー" },
			effect: {
				ja: "自分の水ポケモン（「フローゼルGL」はのぞく）が、相手のワザのダメージできぜつしてトラッシュされたとき、そのポケモン（進化前・レベルアップ前のカードをふくむ）と、そのポケモンについていたすべてのカードを、自分の手札にもどしてよい。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "エナジーサイクロン" },
			damage: "20×",
			cost: ["Water", "Water"],
			effect: { ja: "自分の手札のエネルギーを好きなだけ選び、相手プレイヤーに見せて、そのエネルギーの枚数×20ダメージ。その後、そのエネルギーをすべて山札にもどし、切る。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678100,
				tcgplayer: 607199,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 678100 },
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [419],
	suffix: "SP",
}

export default card
