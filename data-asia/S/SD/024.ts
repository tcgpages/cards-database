import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ホエルオーV" },
	illustrator: "PLANETA Mochizuki",
	category: "Pokemon",
	hp: 280,
	types: ["Water"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "くみあげる" },
			cost: ["Water"],
			effect: { ja: "自分のトラッシュから水エネルギーを3枚まで選び、このポケモンにつける。" },
		},
		{
			name: { ja: "オーシャンウェーブ" },
			damage: "120×",
			cost: ["Water", "Water", "Water", "Water"],
			effect: { ja: "コインを3回投げ、オモテの数×120ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 481814 },
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [321],
}

export default card
