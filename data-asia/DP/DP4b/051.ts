import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "トゲピー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "カラの なかに たくさん しあわせが つまっていて やさしい ひとに しあわせを わけあたえるという。" },
	stage: "Basic",
	level: 4,

	attacks: [
		{
			name: { ja: "あくび" },
			cost: ["Colorless"],
			effect: { ja: "相手をねむりにする。" },
		},
		{
			name: { ja: "ともだちをさがす" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分の山札の「ポケモン」を1枚、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698641,
				tcgplayer: 606870,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698641,
				tcgplayer: 606870,
			},
		},
	],
	rarity: "Common",
	dexId: [175],
}

export default card
