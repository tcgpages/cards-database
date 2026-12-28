import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "カマスジョー" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: { ja: "槍のように 尖った 顎は 鋼の 硬さ。 その 身は 驚くほど 美味しいらしい。" },
	stage: "Stage1",
	evolveFrom: { ja: "サシカマス" },

	attacks: [
		{
			name: { ja: "つつく" },
			damage: 30,
			cost: ["Colorless"],
		},
		{
			name: { ja: "スクリュージェット" },
			damage: 130,
			cost: ["Water"],
			effect: { ja: "自分の手札から水エネルギーを2枚トラッシュする。2枚トラッシュできないなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570209 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [847],
}

export default card
