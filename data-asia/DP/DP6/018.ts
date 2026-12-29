import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ビーダル" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "ビッパ" },
	level: 29,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "てんねん" },
			effect: { ja: "このポケモンは、相手のワザの効果を受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ドわすれ" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のワザを1つ選ぶ。次の相手の番、その相手は、そのワザを使えない。" },
		},
		{
			name: { ja: "なみのり" },
			damage: 60,
			cost: ["Water", "Water"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "+30" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690577,
				tcgplayer: 608111,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690577,
				tcgplayer: 608111,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [400],
}

export default card
