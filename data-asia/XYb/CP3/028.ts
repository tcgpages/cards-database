import { Card } from "../../../interfaces"
import Set from "../CP3"

const card: Card = {
	set: Set,
	name: { ja: "チルット" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 40,
	types: ["Colorless"],

	description: { ja: "はね くちばし。 キミのも ボクのも お気に入り。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きずをなおす" },
			cost: ["Colorless"],
			effect: { ja: "自分のポケモンを1匹選び、HPを「20」回復する。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563143,
				tcgplayer: 605477,
			},
		},
	],
	rarity: "Common",
	dexId: [333],
}

export default card
