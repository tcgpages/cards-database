import { Card } from "../../../interfaces"
import Set from "../PLAY"

const card: Card = {
	set: Set,
	name: { ja: "_のレックウザ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "いにしえのかぜ" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "ファイヤーブラスト" },
			damage: 50,
			cost: ["Fire", "Lightning", "Colorless"],
			effect: { ja: "自分のエネルギーを1個トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613922,
				cardmarket: 570948,
			},
		},
	],
	rarity: "Promo",
	dexId: [384],
}

export default card
