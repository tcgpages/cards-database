import { Card } from "../../../interfaces"
import Set from "../MEE"

const card: Card = {
	set: Set,
	name: { ja: "ケンタロス" },
	illustrator: "Uta",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: { ja: "ツノを つきあわせて 戦う。 群れを守る 強い ケンタロスは キズだらけの ツノを 自慢する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "いかりのつの" },
			damage: "50+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数×10ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 709121 },
		},
	],
	regulationMark: "J",
	rarity: "None",
	dexId: [128],
}

export default card
