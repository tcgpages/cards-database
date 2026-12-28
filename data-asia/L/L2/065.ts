import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "スイクン&エンテイLEGEND" },
	illustrator: "Shinji Higuchi & Sachiko Eba",
	category: "Pokemon",
	hp: 160,
	types: ["Water", "Fire"],
	stage: "Basic",
	suffix: "Legend",

	attacks: [
		{
			name: { ja: "げきりゅうのやいば" },
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "このポケモンについている水エネルギーを2個手札にもどし、相手のベンチポケモン1匹に、100ダメージ。[ベンチへのダメージは弱点・抵抗力の計算をしない。]" },
		},
		{
			name: { ja: "バーストインフェルノ" },
			damage: 80,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをやけどにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }, { type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669067,
				tcgplayer: 608859,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 669067,
				tcgplayer: 608859,
			},
		},
	],
	rarity: "LEGEND",
	dexId: [245, 244],
}

export default card
