import { Card } from "../../../interfaces"
import Set from "../Bk"

const card: Card = {
	set: Set,
	name: { ja: "ブイゼル" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "くびの うきぶくろを ふくらませて すいめんに かおを だし ちじょうの えものの うごきを さぐるのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "だくりゅう" },
			damage: 10,
			cost: ["Water"],
			effect: { ja: "相手のベンチポケモン1匹にも、10ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669897,
				tcgplayer: 609429,
			},
		},
	],
	rarity: "None",
	dexId: [418],
}

export default card
