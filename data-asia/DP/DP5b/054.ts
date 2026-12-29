import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "メタモン" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "ぜんしんの さいぼうを くみかえて みたものの かたち そっくりに へんしんする のうりょくを もつ。" },
	stage: "Basic",
	level: 33,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "メタモルDNA" },
			effect: {
				ja: "このポケモンは、バトル場にいるかぎり、相手のバトルポケモンに書いてある最大HPと同じ最大HPになり、そのポケモンに書いてあるワザを、このポケモンのワザとして使える（エネルギーは必要）。",
			},
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698410,
				tcgplayer: 606963,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 698410 },
		},
	],
	rarity: "Rare",
	dexId: [132],
}

export default card
