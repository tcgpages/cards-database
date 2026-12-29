import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "キングドラ" },
	illustrator: "hatachu",
	category: "Pokemon",
	hp: 130,
	types: ["Dragon"],

	description: { ja: "どんな 生き物も 降りられない 深い 海の底で 眠りながら 力を 蓄えている という。" },
	stage: "Stage2",
	evolveFrom: { ja: "シードラ" },

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "α（アルファ）グロウ" },
			effect: { ja: "このポケモンに、手札からエネルギーをつけるとき、同時に2枚までつけられる。（ワザ・特性・トレーナーズでつける場合はのぞく。）" },
		},
	],

	attacks: [
		{
			name: { ja: "ちからをあつめる" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から基本エネルギーを4枚まで選び、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "ドラゴンブラスト" },
			damage: 150,
			cost: ["Water", "Water", "Lightning"],
			effect: { ja: "このポケモンについている水エネルギーと雷エネルギーを、それぞれ1個ずつ選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563807 },
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563807,
				tcgplayer: 603760,
			},
		},
	],
	rarity: "Rare",
	dexId: [230],
}

export default card
