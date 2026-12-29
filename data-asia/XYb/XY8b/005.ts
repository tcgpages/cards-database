import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "ブリガロン" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 160,
	types: ["Grass"],

	description: { ja: "顔の 前で こぶしを 合わせて 防御の ポーズを とると 爆弾の 直撃も 耐える。" },
	stage: "Stage2",
	evolveFrom: { ja: "ハリボーグ" },

	attacks: [
		{
			name: { ja: "トゲつきラリアット" },
			damage: "60+",
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "ダメージを与えるとき、すでに相手のバトルポケモンにダメカンがのっているなら、60ダメージを追加。" },
		},
		{
			name: { ja: "こんごうプレス" },
			damage: 100,
			cost: ["Grass", "Grass", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-20」される。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563388,
				tcgplayer: 604067,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563388 },
		},
	],
	rarity: "Rare",
	dexId: [652],
}

export default card
