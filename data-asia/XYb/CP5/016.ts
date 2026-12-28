import { Card } from "../../../interfaces"
import Set from "../CP5"

const card: Card = {
	set: Set,
	name: { ja: "ミュウ" },
	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "遺伝子には すべての ポケモンの 情報が 含まれているので あらゆる 技が 使えるという。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "よみとる" },
			cost: ["Colorless"],
			effect: { ja: "相手の手札を見る。" },
		},
		{
			name: { ja: "サイコキネシス" },
			damage: "40+",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 560390,
				tcgplayer: 606044,
			},
		},
	],
	rarity: "None",
	dexId: [151],
}

export default card
