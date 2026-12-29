import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "キュウコンEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 170,
	types: ["Fire"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "フレアボーナス" },
			cost: ["Fire"],
			effect: { ja: "自分の手札から炎エネルギーを1枚選び、トラッシュする。その後、自分の山札を3枚引く。" },
		},
		{
			name: { ja: "だいもんじ" },
			damage: 130,
			cost: ["Fire", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このポケモンについている炎エネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602097,
				cardmarket: 553673,
			},
		},
	],
	rarity: "Promo",
	dexId: [38],
}

export default card
