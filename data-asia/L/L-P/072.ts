import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "グラードン" },
	illustrator: "Yuri Umemura",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: { ja: "こうねつで みずを じょうはつさせて だいちを ひろげたと いわれている. カイオーガと はげしく たたかった。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ボルケーノスタンプ" },
			damage: 80,
			cost: ["Fighting", "Fighting", "Fighting", "Fighting"],
			effect: { ja: "コインを1回投げオモテなら、相手の山札を上から4枚トラッシュ。ウラなら、自分の山札を上から4枚トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608611,
				cardmarket: 566212,
			},
		},
	],
	rarity: "Promo",
	dexId: [383],
}

export default card
