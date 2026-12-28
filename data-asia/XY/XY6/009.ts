import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "ツチニン" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],

	description: { ja: "１０年以上 土の 中で 暮らす ことも ある。 樹木の 根っこから 栄養を 吸い取る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ちょっとつっこむ" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "このポケモンにも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563618,
				tcgplayer: 603849,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563618,
				tcgplayer: 603849,
			},
		},
	],
	rarity: "Common",
	dexId: [290],
}

export default card
