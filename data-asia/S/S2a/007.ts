import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "アママイコ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "踊るように ターンして 甘い 香りを ふりまく。 その においを 嗅ぐと 幸せな 気持ちになる。" },
	stage: "Stage1",
	evolveFrom: { ja: "アマカジ" },

	attacks: [
		{
			name: { ja: "ゆうわく" },
			cost: ["Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。" },
		},
		{
			name: { ja: "ひらてうち" },
			damage: 40,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570280 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [762],
}

export default card
