import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "ジャローダ" },
	illustrator: "You Iribi",
	category: "Pokemon",
	hp: 140,
	types: ["Grass"],

	description: { ja: "にらむだけで 相手の 動きを 止めてしまう。 太陽エネルギーを 体内で 増幅させる。" },
	stage: "Stage2",
	evolveFrom: { ja: "ジャノビー" },

	attacks: [
		{
			name: { ja: "とぐろをまく" },
			damage: 40,
			cost: ["Colorless"],
			effect: { ja: "次の自分の番、このポケモンが使うワザの、相手のバトルポケモンへのダメージは「+60」される。" },
		},
		{
			name: { ja: "スラッシュダウン" },
			damage: 80,
			cost: ["Grass"],
			effect: { ja: "次の自分の番、このポケモンは「スラッシュダウン」が使えない。" },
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
				cardmarket: 562949,
				tcgplayer: 602891,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562949 },
		},
	],
	rarity: "Uncommon",
	dexId: [497],
}

export default card
