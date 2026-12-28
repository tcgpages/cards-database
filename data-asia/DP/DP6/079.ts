import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "レジギガス" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: { ja: "" },
	stage: "Basic",
	level: 47,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "レジフォーム" },
			effect: { ja: "自分の場に「レジロック」「レジアイス」「レジスチル」がいるなら、このポケモンのワザエネルギーは、それぞれ無エネルギー1個ぶんずつ少なくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "メガトンパンチ" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "ギガパワー" },
			damage: "60+",
			cost: ["Water", "Fighting", "Metal", "Colorless"],
			effect: { ja: "のぞむなら、40ダメージを追加してよい。その場合、自分にも40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690638,
				tcgplayer: 608207,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 690638,
				tcgplayer: 608207,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [486],
}

export default card
