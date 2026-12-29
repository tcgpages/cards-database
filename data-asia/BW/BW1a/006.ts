import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "シキジカ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "体毛が 野山の 草と 同じ 色と 香りに 変わる。 敵意を 感じると 草むらに 隠れる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "にどげり" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×10ダメージ。" },
		},
		{
			name: { ja: "やどりぎのたね" },
			damage: 20,
			cost: ["Grass", "Colorless"],
			effect: { ja: "このポケモンのHPを「10」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569996,
				tcgplayer: 600798,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569996,
				tcgplayer: 600798,
			},
		},
	],
	rarity: "Common",
	dexId: [585],
}

export default card
