import { Card } from "../../../interfaces"
import Set from "../DPt-GBpi"

const card: Card = {
	set: Set,
	name: { ja: "チェリンボ" },
	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "ちいさな たまには えいようが つまっているだけでなく おいしいので ムックルに ついばまれたりする。" },
	stage: "Basic",
	level: 10,

	attacks: [
		{
			name: { ja: "せいちょう" },
			cost: [],
			effect: { ja: "自分の手札の草エネルギーを1枚、自分につける。" },
		},
		{
			name: { ja: "はっぱカッター" },
			damage: 10,
			cost: ["Grass"],
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678414,
				tcgplayer: 608973,
			},
		},
	],
	rarity: "None",
	dexId: [420],
}

export default card
