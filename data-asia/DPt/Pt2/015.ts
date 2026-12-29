import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ヌオーGL" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],
	stage: "Basic",
	level: 34,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "もぐる" },
			effect: { ja: "このポケモンは、ベンチにいるかぎり、ワザのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "なぐってひっこむ" },
			damage: 40,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、自分を自分のベンチポケモンと入れ替えてよい。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678095,
				tcgplayer: 607158,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678095,
				tcgplayer: 607158,
			},
		},
	],
	rarity: "Common",
	dexId: [195],
	suffix: "SP",
}

export default card
