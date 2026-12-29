import { Card } from "../../../interfaces"
import Set from "../Bk"

const card: Card = {
	set: Set,
	name: { ja: "フローゼル" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "うきぶくろを ふくらませると ひとを せなかに のせる ことが できる。 うきぶくろを しぼませて もぐる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ブイゼル" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ウォーターアクセル" },
			effect: { ja: "自分の番に1回使える。自分の手札の水エネルギーを1枚、このポケモンにつける。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "たきのぼり" },
			damage: 60,
			cost: ["Water", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669898,
				tcgplayer: 609425,
			},
		},
	],
	rarity: "None",
	dexId: [419],
}

export default card
