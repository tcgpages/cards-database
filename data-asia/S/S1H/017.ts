import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "チョンチー" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "暗い 海底では いつも 点滅している 触手の 灯り だけが 通信手段。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひっぱたく" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568441 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [170],
}

export default card
