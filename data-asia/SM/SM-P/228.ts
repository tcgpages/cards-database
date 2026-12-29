import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ジュカイン" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 140,
	types: ["Grass"],

	description: { ja: "ジャングルを 身軽に 走り回り 腕に 生えた 切れ味 鋭い 葉っぱで 獲物を しとめるのだ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ジュプトル" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ネイチャーパワー" },
			effect: { ja: "このポケモンがいるかぎり、草エネルギーがついている自分のポケモン全員は、相手の「ウルトラビースト」からワザのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "パワフルストーム" },
			damage: "20×",
			cost: ["Grass"],
			effect: { ja: "自分の場のポケモンについているエネルギーの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598305,
				cardmarket: 469724,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [254],
}

export default card
