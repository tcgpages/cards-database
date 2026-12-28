import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "インテレオンV" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 200,
	types: ["Water"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "ねらいうち" },
			cost: ["Water"],
			effect: { ja: "相手のポケモン1匹に、40ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
		{
			name: { ja: "アクアリポート" },
			damage: 130,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "相手の手札を見る。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570205 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare V",
	dexId: [818],
}

export default card
