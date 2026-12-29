import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "ペンドラー" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 150,
	types: ["Psychic"],

	description: { ja: "獲物を 首のツメで 挟みこみ 身動きを とれなくしてから 猛毒を 与え とどめを 刺す。" },
	stage: "Stage2",
	evolveFrom: { ja: "ホイーガ" },

	attacks: [
		{
			name: { ja: "つつきまわす" },
			damage: "20+",
			cost: ["Psychic"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージを追加。" },
		},
		{
			name: { ja: "ポイズンサークル" },
			damage: 70,
			cost: ["Psychic", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 564453 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564453,
				tcgplayer: 603188,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [545],
}

export default card
