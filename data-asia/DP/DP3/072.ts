import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "カゲボウズ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "うらみの かんじょうが だいすき。 うらみを もつ ひとが すむ いえの のきしたに ずらりと ぶらさがる。" },
	stage: "Basic",
	level: 13,

	attacks: [
		{
			name: { ja: "かげぐち" },
			cost: ["Psychic"],
			effect: { ja: "相手のポケモン1匹に、ダメージカウンターを1個のせる。" },
		},
		{
			name: { ja: "ぶらさがる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "+10" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698843,
				tcgplayer: 605974,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698843,
				tcgplayer: 605974,
			},
		},
	],
	rarity: "Common",
	dexId: [353],
}

export default card
