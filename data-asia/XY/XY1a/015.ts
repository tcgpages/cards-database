import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "マフォクシー" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 140,
	types: ["Fire"],

	description: { ja: "杖の 先端で 燃える 炎を 見つめて 精神統一すると 未来の 出来事を 見通せる。" },
	stage: "Stage2",
	evolveFrom: { ja: "テールナー" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "マジカルフレイム" },
			effect: { ja: "自分の手札が6枚になるように、山札を引く。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "ブレイズボール" },
			damage: "50+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている炎エネルギーの数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564505,
				tcgplayer: 603093,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564505,
				tcgplayer: 603093,
			},
		},
	],
	rarity: "Rare",
	dexId: [655],
}

export default card
