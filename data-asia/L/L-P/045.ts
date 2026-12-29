import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "ラティアス" },
	illustrator: "Wataru Kawahara",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "テレパシーで きもちを かよわせる。 ひかりを くっせつさせる うもうで からだを つつみ すがたを けす。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "エネアシスト" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュの基本エネルギーを1枚、自分のベンチポケモンにつける。" },
		},
		{
			name: { ja: "むげんのかぜ" },
			damage: 40,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分のベンチに「ラティオス」がいるなら、自分のベンチポケモン全員のHPを、それぞれ「20」ずつ回復する。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608584,
				cardmarket: 566167,
			},
		},
	],
	rarity: "Promo",
	dexId: [380],
}

export default card
