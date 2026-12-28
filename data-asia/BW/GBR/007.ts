import { Card } from "../../../interfaces"
import Set from "../GBR"

const card: Card = {
	set: Set,
	name: { ja: "ガブリアス" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 140,
	types: ["Dragon"],

	description: { ja: "高速で 駆け抜けると 翼は 空気の 刃を 生み出し まわりの木は 切断 されている。" },
	stage: "Stage2",
	evolveFrom: { ja: "ガバイト" },

	attacks: [
		{
			name: { ja: "ジェットヘッド" },
			damage: 40,
			cost: ["Colorless"],
		},
		{
			name: { ja: "すなじごく" },
			damage: 80,
			cost: ["Water", "Fighting", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手のバトルポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 604858,
				cardmarket: 568964,
			},
		},
	],
	rarity: "None",
	dexId: [445],
}

export default card
