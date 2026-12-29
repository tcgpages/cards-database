import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "カイオーガ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "大雨を 降らせる 能力で 海を 広げたと 言われている。 海溝の 底で 眠っていた。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おおしお" },
			damage: "30×",
			cost: ["Water", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×30ダメージ。" },
		},
		{
			name: { ja: "オーシャンサイクロン" },
			damage: 80,
			cost: ["Water", "Water", "Water", "Colorless"],
			effect: { ja: "相手のベンチポケモン全員にも、それぞれ10ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602081,
				cardmarket: 553593,
			},
		},
	],
	rarity: "Promo",
	dexId: [382],
}

export default card
