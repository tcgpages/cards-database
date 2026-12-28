import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "チルット" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 40,
	types: ["Colorless"],

	description: { ja: "真綿の ような 翼の 手入れは 絶対に 欠かさない。 汚れると 水浴びをして きれいに 洗う。" },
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
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563668,
				tcgplayer: 603869,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563668,
				tcgplayer: 603869,
			},
		},
	],
	rarity: "Common",
	dexId: [333],
}

export default card
