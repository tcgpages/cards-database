import { Card } from "../../../interfaces"
import Set from "../MEM"

const card: Card = {
	set: Set,
	name: { ja: "ニャローテ" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "体毛の 硬さは 気分で 変わる。 臨戦態勢になると 針のように 鋭利に 尖るぞ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ニャオハ" },

	attacks: [
		{
			name: { ja: "きりさく" },
			damage: 60,
			cost: ["Grass", "Grass"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 709144 },
		},
	],
	regulationMark: "J",
	rarity: "None",
	dexId: [907],
}

export default card
