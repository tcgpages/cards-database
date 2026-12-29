import { Card } from "../../../interfaces"
import Set from "../BTV"

const card: Card = {
	set: Set,
	name: { ja: "シビシラス" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 30,
	types: ["Lightning"],

	description: { ja: "１匹の 電力は 小さいが たくさんの シビシラスが つながると 雷と 同じ 威力になる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 604662 },
		},
	],
	rarity: "None",
	dexId: [602],
}

export default card
