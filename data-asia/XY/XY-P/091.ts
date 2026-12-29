import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ニンフィア" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 90,
	types: ["Fairy"],

	description: { ja: "リボンのような 触角から 気持ちを 和らげる 波動を 送りこみ 戦いを やめさせる。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },

	attacks: [
		{
			name: { ja: "チャームボイス" },
			damage: 20,
			cost: ["Fairy"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "ようせいのかぜ" },
			damage: 60,
			cost: ["Fairy", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 601996,
				cardmarket: 553174,
			},
		},
	],
	rarity: "Promo",
	dexId: [700],
}

export default card
