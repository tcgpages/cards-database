import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "ニューラ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かすめとる" },
			cost: ["Darkness"],
		},
		{
			name: { ja: "かぎづめ" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げ、「うら」なら、このワザは失敗する。" },
		},
		{
			name: { ja: "(隠しワザ)オーバースラッシュ" },
			cost: ["Darkness", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613732,
				cardmarket: 571226,
			},
		},
	],
	rarity: "Promo",
	dexId: [215],
}

export default card
