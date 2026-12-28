import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "バクガメス" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: { ja: "背中の 甲羅は 爆発物。 うっかり 殴れば 大爆発。 お腹の 穴が 弱点。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ほのおをまとう" },
			damage: 30,
			cost: ["Fire", "Colorless"],
			effect: { ja: "自分のトラッシュにある炎エネルギーを1枚、このポケモンにつける。" },
		},
		{
			name: { ja: "ヒートブラスト" },
			damage: 70,
			cost: ["Fire", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598089,
				cardmarket: 468414,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [776],
}

export default card
