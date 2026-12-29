import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "キテルグマ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],

	description: { ja: "圧倒的な 筋力を 持つ 非常に 危険な ポケモン。 生息地は 基本 立ち入り禁止。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヌイコグマ" },

	attacks: [
		{
			name: { ja: "かきみだす" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手の山札を上から3枚トラッシュする。" },
		},
		{
			name: { ja: "あばれまわる" },
			damage: 120,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598164,
				cardmarket: 468809,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [760],
}

export default card
