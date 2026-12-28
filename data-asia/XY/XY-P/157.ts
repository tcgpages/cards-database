import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "フーパ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "気に入った ものを リングを 使い 秘密の 住処へ 集めている。 リングを 潜って テレポートする。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おでましドロー" },
			cost: ["Colorless"],
			effect: { ja: "自分のベンチに「ピカチュウ」がいるなら、山札を3枚引く。" },
		},
		{
			name: { ja: "ダブルスピン" },
			damage: "30×",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602062,
				cardmarket: 553499,
			},
		},
	],
	rarity: "Promo",
	dexId: [720],
}

export default card
