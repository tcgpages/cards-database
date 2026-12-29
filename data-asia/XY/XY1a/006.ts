import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "コフキムシ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],

	description: { ja: "とりポケモンに 襲われると 黒い 粉を まき散らす。 触れると マヒする 毒の粉だ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "むしくい" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564496,
				tcgplayer: 603084,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564496,
				tcgplayer: 603084,
			},
		},
	],
	rarity: "Common",
	dexId: [664],
}

export default card
