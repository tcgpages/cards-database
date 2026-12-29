import { Card } from "../../../interfaces"
import Set from "../BW1b"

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
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569943,
				tcgplayer: 600897,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 569943,
				tcgplayer: 600897,
			},
		},
	],
	rarity: "Rare",
	dexId: [644],
}

export default card
