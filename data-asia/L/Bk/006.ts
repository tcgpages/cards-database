import { Card } from "../../../interfaces"
import Set from "../Bk"

const card: Card = {
	set: Set,
	name: { ja: "マナフィ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "どんな ポケモンとでも こころを かよいあわせる ことが できる ふしぎな のうりょくを もっている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "しんかいのうず" },
			cost: ["Colorless"],
			effect: { ja: "自分の手札をすべて山札にもどし、山札を切る。その後、山札からカードを5枚引く。" },
		},
		{
			name: { ja: "スプラッシュ" },
			damage: 20,
			cost: ["Water"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669899,
				tcgplayer: 609430,
			},
		},
	],
	rarity: "None",
	dexId: [490],
}

export default card
