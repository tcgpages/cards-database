import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "ゴース" },
	illustrator: "Taira Akitsu",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "ガスから 生まれた 生命体。 毒を含んだ ガスの 体に 包まれると だれでも 気絶する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぱっときえる" },
			damage: 20,
			cost: ["Psychic"],
			effect: { ja: "このポケモンと、ついているすべてのカードを、手札にもどす。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568536 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [92],
}

export default card
