import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ジラーチ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "目覚めた とき 頭の 短冊に 書かれた 願い事を かなえると 大昔から 語り継がれてきた。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ゆめにいざなう" },
			cost: ["Psychic"],
			effect: { ja: "おたがいのバトルポケモンを、それぞれねむりにする。" },
		},
		{
			name: { ja: "ごしきのねがい" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを5回投げ、オモテの数ぶん、自分の山札を引く。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598166,
				cardmarket: 468819,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [385],
}

export default card
