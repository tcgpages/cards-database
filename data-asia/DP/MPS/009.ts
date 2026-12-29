import { Card } from "../../../interfaces"
import Set from "../MPS"

const card: Card = {
	set: Set,
	name: { ja: "はじまりの樹のミュウ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "せかいのはじまりのきに すむ まぼろしの ポケモン。 はじまりのきと いのちを きょうゆうしている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "テレポート" },
			cost: [],
			effect: { ja: "自分を自分のベンチポケモンと入れ替える。" },
		},
		{
			name: { ja: "サイコキネシス" },
			damage: "20+",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のエネルギー×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 566549,
				tcgplayer: 613783,
			},
		},
	],
	rarity: "None",
	dexId: [151],
}

export default card
