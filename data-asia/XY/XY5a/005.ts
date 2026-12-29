import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "ジュカイン" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 130,
	types: ["Grass"],

	description: { ja: "ジャングルを 身軽に 走り回り 腕に 生えた 切れ味 鋭い 葉っぱで 獲物を しとめるのだ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ジュプトル" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "グロウヒーリング" },
			effect: { ja: "自分の手札から草エネルギーを1枚選び、自分のポケモンにつける。その後、つけたポケモンのHPを「30」回復する。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "ジャングルエッジ" },
			damage: 70,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563839,
				tcgplayer: 603698,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563839 },
		},
	],
	rarity: "Uncommon",
	dexId: [254],
}

export default card
