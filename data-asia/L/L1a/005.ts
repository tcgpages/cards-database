import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "アリアドス" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "おしりからだけでなく くちからも いとを だすので みただけでは どっちが あたまか わからない。" },
	stage: "Stage1",
	evolveFrom: { ja: "イトマル" },

	attacks: [
		{
			name: { ja: "きゅうけつ" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手のバトルポケモンに与えたダメージぶん、このポケモンのHPを回復する。" },
		},
		{
			name: { ja: "どくエキス" },
			damage: 50,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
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
				cardmarket: 669919,
				tcgplayer: 608007,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669919,
				tcgplayer: 608078,
			},
		},
	],
	rarity: "Rare",
	dexId: [168],
}

export default card
