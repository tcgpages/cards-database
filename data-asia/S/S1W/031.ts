import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "ネンドール" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],

	description: { ja: "２万年前の 古代人が つくった 泥人形から 生まれたらしい 謎の ポケモン。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤジロン" },

	attacks: [
		{
			name: { ja: "サイケこうせん" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "だいばくはつ" },
			damage: 200,
			cost: ["Fighting", "Fighting"],
			effect: { ja: "このポケモンにも120ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568544 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [344],
}

export default card
