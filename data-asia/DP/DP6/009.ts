import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "チェリム" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "チェリンボ" },
	level: 30,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "にほんばれ" },
			effect: { ja: "自分の草ポケモンと炎ポケモンが使うワザの、相手のバトルポケモンに与えるダメージは、すべて「+10」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "あまからかふん" },
			damage: 20,
			cost: [],
			effect: { ja: "自分のポケモン1匹から、ダメージカウンターを2個とる。" },
		},
		{
			name: { ja: "ソーラービーム" },
			damage: 50,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690568,
				tcgplayer: 608122,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690568,
				tcgplayer: 608122,
			},
		},
	],
	rarity: "Rare",
	dexId: [421],
}

export default card
