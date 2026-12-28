import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "チルタリス" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "いっしょに歌うと 気分はふわふわ。 あーなんだか 眠くなってきた…" },
	stage: "Stage1",
	evolveFrom: { ja: "チルット" },

	attacks: [
		{
			name: { ja: "はばたく" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "フェアリーフレンド" },
			damage: "30+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のベンチに妖ポケモンがいるなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 602195,
				cardmarket: 554173,
			},
		},
	],
	rarity: "Promo",
	dexId: [334],
}

export default card
