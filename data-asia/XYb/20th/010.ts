import { Card } from "../../../interfaces"
import Set from "../20th"

const card: Card = {
	set: Set,
	name: { ja: "リザードンEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 180,
	types: ["Fire"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ほのおをまとう" },
			damage: 30,
			cost: ["Fire", "Colorless"],
			effect: { ja: "自分のトラッシュから炎エネルギーを1枚選び、このポケモンにつける。" },
		},
		{
			name: { ja: "しゃくねつブレス" },
			damage: "80+",
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563041,
				tcgplayer: 605199,
			},
		},
	],
	rarity: "None",
	dexId: [6],
}

export default card
