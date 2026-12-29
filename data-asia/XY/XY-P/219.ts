import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "アグノム" },
	illustrator: "chibi",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "ユクシー エムリット アグノムは 同じ タマゴから 生まれた ポケモンと 考えられている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かがやくめ" },
			cost: ["Psychic"],
			effect: { ja: "ダメカンがのっている相手のポケモン全員に、ダメカンをそれぞれ2個ずつのせる。" },
		},
		{
			name: { ja: "サイコトリップ" },
			damage: 30,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602123,
				cardmarket: 553808,
			},
		},
	],
	rarity: "Promo",
	dexId: [482],
}

export default card
