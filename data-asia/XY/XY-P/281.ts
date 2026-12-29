import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウ" },
	illustrator: "Keiji Kinebuchi",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "ほっぺたの 両側に 小さい 電気袋を もつ。 ピンチのときに 放電する。" },
	stage: "Basic",
	level: "16",

	attacks: [
		{
			name: { ja: "なきごえ" },
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンが使うワザのダメージは「-10」される。" },
		},
		{
			name: { ja: "でんきショック" },
			damage: 20,
			cost: ["Lightning", "Lightning"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602185,
				cardmarket: 554123,
			},
		},
	],
	rarity: "Promo",
	dexId: [25],
}

export default card
