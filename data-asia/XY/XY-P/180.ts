import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "レントラー" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 140,
	types: ["Lightning"],

	description: { ja: "レントラーの 透視能力は 危険な ものを 発見するとき とても 役に立つのだ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ルクシオ" },

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 50,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "バークアウト" },
			damage: 100,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンが使うワザのダメージは「-20」される。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602084,
				cardmarket: 553608,
			},
		},
	],
	rarity: "Promo",
	dexId: [405],
}

export default card
