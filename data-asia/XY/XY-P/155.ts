import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "フーパ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "気に入った ものを リングを 使い 秘密の 住処へ 集めている。 リングを 潜って テレポートする。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おでましラッシュ" },
			damage: "30×",
			cost: ["Psychic", "Psychic"],
			effect: { ja: "自分のベンチポケモンの数ぶんコインを投げ、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 602060,
				cardmarket: 553491,
			},
		},
	],
	rarity: "Promo",
	dexId: [720],
}

export default card
