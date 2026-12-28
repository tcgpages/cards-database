import { Card } from "../../../interfaces"
import Set from "../S8a-P"

const card: Card = {
	set: Set,
	name: { ja: "ゼクロム" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 130,
	types: ["Lightning"],

	description: { ja: "神話に 登場する ポケモン。 しっぽの 中に 電気を 作る 巨大な 発電器を 持つ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "げきりん" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数×10ダメージを追加。" },
		},
		{
			name: { ja: "らいげき" },
			damage: 120,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "このポケモンにも40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["25th-celebration"],
			thirdParty: { tcgplayer: 594638 },
		},
	],
	rarity: "Classic Collection",
	dexId: [644],
}

export default card
