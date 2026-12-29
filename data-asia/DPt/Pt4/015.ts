import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ヒトカゲ" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],
	stage: "Basic",
	level: 13,

	attacks: [
		{
			name: { ja: "たすけをよぶ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札の炎の「たねポケモン」を1枚、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。" },
		},
		{
			name: { ja: "ひをはく" },
			damage: 20,
			cost: ["Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676148,
				tcgplayer: 607665,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676148 },
		},
	],
	rarity: "Common",
	dexId: [4],
}

export default card
