import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ドータクン" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "ドーミラー" },
	level: 46,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "サイクラー" },
			effect: {
				ja: "自分の番に1回使える。自分の手札を1枚、山札にもどす。その後、自分の山札の基本エネルギーを2枚まで選び、相手プレイヤーに見せてから手札に加え、山札を切る。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "あやしいかいてん" },
			damage: "20+",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "自分の手札と相手の手札が同じ枚数なら、40ダメージを追加し、相手をこんらんにする。" },
		},
		{
			name: { ja: "ヘビーポテンシャル" },
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のポケモン全員に、それぞれのにげるエネルギーの数ぶん、ダメージカウンターをのせる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [{ type: "Fire", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690606,
				tcgplayer: 608114,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690606,
				tcgplayer: 608114,
			},
		},
	],
	rarity: "Rare",
	dexId: [437],
}

export default card
