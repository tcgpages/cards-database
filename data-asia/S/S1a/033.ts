import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "ストリンダー" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 130,
	types: ["Lightning"],

	description: { ja: "胸の 突起を 掻きむしり 電気を 起こすとき あたりに ギターのような 音が 響く。" },
	stage: "Stage1",
	evolveFrom: { ja: "エレズン" },

	attacks: [
		{
			name: { ja: "ポイズンシャウト" },
			cost: ["Lightning"],
			effect: { ja: "相手のポケモン全員に、それぞれ20ダメージ。相手のバトルポケモンをどくにする。［ベンチは弱点・抵抗力を計算しない。］" },
		},
		{
			name: { ja: "ぶちかます" },
			damage: 90,
			cost: ["Lightning", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570216 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [849],
}

export default card
