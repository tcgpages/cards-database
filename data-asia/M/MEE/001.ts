import { Card } from "../../../interfaces"
import Set from "../MEE"

const card: Card = {
	set: Set,
	name: { ja: "サンダース" },
	illustrator: "hncl",
	category: "Pokemon",
	hp: 110,
	types: ["Lightning"],

	description: { ja: "空気中の マイナスイオンを 吸いこんで 約１００００ボルトの 電気を 吐き出すことができる。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 30,
			cost: ["Lightning"],
		},
		{
			name: { ja: "10まんボルト" },
			damage: 220,
			cost: ["Lightning", "Lightning", "Lightning"],
			effect: { ja: "このポケモンについているエネルギーを、すべてトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 709115 },
		},
	],
	regulationMark: "J",
	rarity: "None",
	dexId: [135],
}

export default card
