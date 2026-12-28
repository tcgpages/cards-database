import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "リグレー" },
	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "５０年前 ＵＦＯが 墜落したと うわさされる 砂漠から やってきたと いわれる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "じこあんじ" },
			damage: 10,
			cost: ["Psychic"],
			effect: { ja: "次の自分の番、このポケモンが使う「じこあんじ」のダメージは「+20」される。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563347,
				tcgplayer: 604004,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563347 },
		},
	],
	rarity: "Common",
	dexId: [605],
}

export default card
