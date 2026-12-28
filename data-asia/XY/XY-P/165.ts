import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ビビヨン" },
	illustrator: "match",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],

	description: { ja: "住んでいる 気候や 風土によって 羽の 模様が 違う ポケモン。 色鮮やかな りんぷんを まく。" },
	stage: "Stage2",
	evolveFrom: { ja: "コフーライ" },

	attacks: [
		{
			name: { ja: "フラフラどく" },
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをどくとこんらんにする。" },
		},
		{
			name: { ja: "ふんじん" },
			damage: "30+",
			cost: ["Grass"],
			effect: { ja: "相手のバトルポケモンについている炎エネルギーの数×30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602069,
				cardmarket: 553531,
			},
		},
	],
	rarity: "Promo",
	dexId: [666],
}

export default card
