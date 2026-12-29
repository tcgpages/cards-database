import { Card } from "../../../interfaces"
import Set from "../MG"

const card: Card = {
	set: Set,
	name: { ja: "ワニノコ" },
	illustrator: "REND",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "小さいながらも 暴れん坊。 目の前で 動くものが あれば とにかく 噛みついてくる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ちょっとつっこむ" },
			damage: 40,
			cost: ["Water", "Water"],
			effect: { ja: "このポケモンにも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 732885 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 732886 },
		},
	],
	regulationMark: "J",
	rarity: "None",
	dexId: [158],
}

export default card
