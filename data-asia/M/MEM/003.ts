import { Card } from "../../../interfaces"
import Set from "../MEM"

const card: Card = {
	set: Set,
	name: { ja: "ニャオハ" },
	illustrator: "Makura Tami",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "体から 発する 甘い香りで まわりを 魅了する。 日光に 当たると 香りは さらに強まる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "じゃれつく" },
			damage: "10+",
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 709143 },
		},
	],
	regulationMark: "J",
	rarity: "None",
	dexId: [906],
}

export default card
