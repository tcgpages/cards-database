import { Card } from "../../../interfaces"
import Set from "../20th"

const card: Card = {
	set: Set,
	name: { ja: "フリーザー" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: { ja: "雪山で 寒くて 死にそうなとき 目の前に 現れるといわれる 伝説の ポケモン。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "アイスコール" },
			cost: ["Water"],
			effect: { ja: "自分の山札から水エネルギーを3枚まで選び、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "フリーズウインド" },
			damage: 100,
			cost: ["Water", "Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563048,
				tcgplayer: 605193,
			},
		},
	],
	rarity: "None",
	dexId: [144],
}

export default card
