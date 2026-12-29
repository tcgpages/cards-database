import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "メェークル" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "人と 暮らすようになった 最初の ポケモンと 言われる。 穏やかな 性格の ポケモン。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とっしん" },
			damage: 30,
			cost: ["Grass", "Grass"],
			effect: { ja: "このポケモンにも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 601916,
				cardmarket: 552724,
			},
		},
	],
	rarity: "Promo",
	dexId: [672],
}

export default card
