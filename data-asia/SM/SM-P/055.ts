import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "イースターのピカチュウ" },
	illustrator: "hanako",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "たくさんの ピカチュウを 集め 発電所を 造る 計画が 最近 発表 された。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ハッピーイースター" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のポケモン全員のHPを、それぞれ「30」回復する。" },
		},
		{
			name: { ja: "タマゴころがし" },
			damage: "30×",
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598132,
				cardmarket: 468644,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [25],
}

export default card
