import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ズガイドス" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "およそ 1おくねんまえに こだいの みつりんで くらしていた。 てつのように かたい ずがいこつ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ずがいの化石" },
	level: 24,

	attacks: [
		{
			name: { ja: "ずつき" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "つきとおす" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699075,
				tcgplayer: 605846,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699075,
				tcgplayer: 605846,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [408],
}

export default card
