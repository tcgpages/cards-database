import { Card } from "../../../interfaces"
import Set from "../HXY"

const card: Card = {
	set: Set,
	name: { ja: "グランブル" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 100,
	types: ["Fairy"],

	description: { ja: "顔に 似合わず 臆病。 しかし ひとたび 怒りはじめると 大きな キバで 反撃する。" },
	stage: "Stage1",
	evolveFrom: { ja: "ブルー" },

	attacks: [
		{
			name: { ja: "ずつき" },
			damage: 30,
			cost: ["Fairy", "Colorless"],
		},
		{
			name: { ja: "ダブルスタンプ" },
			damage: "50+",
			cost: ["Fairy", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564576,
				tcgplayer: 606198,
			},
		},
	],
	rarity: "None",
	dexId: [210],
}

export default card
