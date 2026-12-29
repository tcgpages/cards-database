import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "ビビヨン" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 130,
	types: ["Grass"],

	description: { ja: "世界には さまざまな 羽模様の ビビヨンがいる。 住んでいる 土地の 気候が 影響しているようだ。" },
	stage: "Stage2",
	evolveFrom: { ja: "コフーライ" },

	attacks: [
		{
			name: { ja: "コンバートパウダー" },
			cost: ["Grass"],
			effect: { ja: "どくまたはねむりのどちらかを選び、相手のバトルポケモンをその特殊状態にする。" },
		},
		{
			name: { ja: "カラフルウインド" },
			damage: "30+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている基本エネルギーのタイプの数×30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
		},
		{ type: "holo" },
	],
	rarity: "Rare",
	dexId: [666],
}

export default card
