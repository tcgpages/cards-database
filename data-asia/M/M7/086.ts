import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ルチャブル" },
	illustrator: "GOSSAN",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "みなぎるおうえん" },
			effect: { ja: "このポケモンがいるかぎり、自分のポケモンは、ワザ「ガッツファイト」を使うためのエネルギーが、無エネルギー1個ぶん少なくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "どつく" },
			damage: 40,
			cost: ["Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 735352 },
		},
	],
	regulationMark: "J",
	rarity: "Illustration rare",
	dexId: [701],
}

export default card
