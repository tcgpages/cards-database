import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "インテレオンVMAX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 320,
	types: ["Water"],
	stage: "VMAX",
	evolveFrom: { ja: "インテレオンV" },

	attacks: [
		{
			name: { ja: "ハイドロスナイプ" },
			damage: 60,
			cost: ["Water"],
			effect: { ja: "のぞむなら、相手のバトルポケモンについているエネルギーを1個選び、相手の手札にもどす。" },
		},
		{
			name: { ja: "ダイバレット" },
			damage: 160,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、60ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570206 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare VMAX",
	dexId: [818],
}

export default card
