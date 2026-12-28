import { Card } from "../../../interfaces"
import Set from "../SEK"

const card: Card = {
	set: Set,
	name: { ja: "カメックスVMAX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 330,
	types: ["Water"],
	stage: "VMAX",
	evolveFrom: { ja: "カメックスV" },

	attacks: [
		{
			name: { ja: "グランフォール" },
			damage: 120,
			cost: ["Water", "Water", "Water"],
			effect: { ja: "自分の山札から水エネルギーを3枚まで選び、ベンチポケモンに好きなようにつける。そして山札を切る。" },
		},
		{
			name: { ja: "キョダイボンバード" },
			damage: 220,
			cost: ["Water", "Water", "Water", "Water"],
			effect: { ja: "相手のベンチポケモン2匹にも、それぞれ30ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 523725,
				tcgplayer: 594260,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [9],
}

export default card
