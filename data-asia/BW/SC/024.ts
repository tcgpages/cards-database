import { Card } from "../../../interfaces"
import Set from "../SC"

const card: Card = {
	set: Set,
	name: { ja: "ミュウEX" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 120,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "オールマイティー" },
			effect: { ja: "このポケモンは、おたがいのポケモンが持つワザをすべて使える。[ワザを使うためのエネルギーは必要。]" },
		},
	],

	attacks: [
		{
			name: { ja: "リプレイス" },
			cost: ["Psychic"],
			effect: { ja: "自分のポケモンについているエネルギーを好きなだけ選び、自分のポケモンに好きなようにつけ替える。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 567622 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [151],
}

export default card
