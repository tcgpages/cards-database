import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "ライコウ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 120,
	types: ["Lightning"],

	description: { ja: "雨雲を 背負っているので どんなときでも 雷を 出せる。 雷とともに 落ちてきたという。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とどろくらいめい" },
			damage: 30,
			cost: ["Lightning"],
			effect: { ja: "自分のトラッシュにある雷エネルギーを1枚、ベンチポケモンにつける。" },
		},
		{
			name: { ja: "ライトニングボール" },
			damage: 90,
			cost: ["Lightning", "Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564913,
				tcgplayer: 599250,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [243],
}

export default card
