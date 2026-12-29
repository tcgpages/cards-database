import { Card } from "../../../interfaces"
import Set from "../XYH"

const card: Card = {
	set: Set,
	name: { ja: "タブンネEX" },
	illustrator: "Ayaka Yoshida",
	category: "Pokemon",
	hp: 180,
	types: ["Colorless"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ドレインビンタ" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "このポケモンのHPを「20」回復する。" },
		},
		{
			name: { ja: "ともだちのわ" },
			damage: "60+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分のベンチポケモンの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562883,
				tcgplayer: 605430,
			},
		},
	],
	rarity: "None",
	dexId: [531],
}

export default card
