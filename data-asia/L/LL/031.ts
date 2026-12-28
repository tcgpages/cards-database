import { Card } from "../../../interfaces"
import Set from "../LL"

const card: Card = {
	set: Set,
	name: { ja: "カイリュー" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 140,
	types: ["Colorless"],
	stage: "Stage2",
	evolveFrom: { ja: "ハクリュー" },

	attacks: [
		{
			name: { ja: "やすらぎウインド" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンの特殊状態をすべて回復する。" },
		},
		{
			name: { ja: "ドラゴンスタンプ" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、すべてオモテなら、相手のバトルポケモンをマヒにする。すべてウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 668965,
				tcgplayer: 608650,
			},
		},
	],
	rarity: "Rare",
	dexId: [149],
}

export default card
