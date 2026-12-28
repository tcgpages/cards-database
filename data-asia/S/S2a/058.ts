import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "ホルビー" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 40,
	types: ["Colorless"],

	description: { ja: "耳で 穴を 掘るのが 得意。 地下１０メートルに とどく 巣穴を 一晩で つくってしまう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "マッドパーティ" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のトラッシュにある、ワザ「マッドパーティ」を持つポケモンの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570332 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [659],
}

export default card
