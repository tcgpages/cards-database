import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "コフキムシ" },
	illustrator: "Akira Komayama",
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
			thirdParty: {
				tcgplayer: 601925,
				cardmarket: 552799,
			},
		},
	],
	rarity: "Promo",
	dexId: [664],
}

export default card
