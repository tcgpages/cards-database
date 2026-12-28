import { Card } from "../../../interfaces"
import Set from "../BKZ"

const card: Card = {
	set: Set,
	name: { ja: "ルクシオ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "鋭い ツメの 先には 強い 電気が 流れており ほんの少し かするだけで 相手を気絶させる。" },
	stage: "Stage1",
	evolveFrom: { ja: "コリンク" },

	attacks: [
		{
			name: { ja: "クイックターン" },
			damage: "20×",
			cost: ["Lightning"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージ。" },
		},
		{
			name: { ja: "かみつく" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604706,
				cardmarket: 569368,
			},
		},
	],
	rarity: "None",
	dexId: [404],
}

export default card
