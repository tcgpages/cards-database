import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ラルトス" },
	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 60,
	types: ["Fairy"],

	description: { ja: "人や ポケモンの 感情を 敏感に キャッチ。敵意を 感じると 物陰に 隠れる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つぶやく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "マジカルショット" },
			damage: 20,
			cost: ["Fairy", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602036,
				cardmarket: 553374,
			},
		},
	],
	rarity: "Promo",
	dexId: [280],
}

export default card
