import { Card } from "../../../interfaces"
import Set from "../SMD"

const card: Card = {
	set: Set,
	name: { ja: "キテルグマ" },
	illustrator: "Nakano Satoshi",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: { ja: "圧倒的な 筋力を 持つ 非常に 危険な ポケモン。 生息地は 基本 立ち入り禁止。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヌイコグマ" },

	attacks: [
		{
			name: { ja: "パンチ" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "かっさらう" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーを、1個トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 561359,
				tcgplayer: 598647,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [760],
}

export default card
