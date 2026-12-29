import { Card } from "../../../interfaces"
import Set from "../Bk"

const card: Card = {
	set: Set,
	name: { ja: "カメール" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "ながいきの シンボルと されている。 こうらに コケが ついているのは とくに ながいきの カメールだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゼニガメ" },

	attacks: [
		{
			name: { ja: "ウォーターアロー" },
			cost: ["Water"],
			effect: { ja: "相手のポケモン1匹に、20ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "なみのり" },
			damage: 50,
			cost: ["Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669895,
				tcgplayer: 609428,
			},
		},
	],
	rarity: "None",
	dexId: [8],
}

export default card
