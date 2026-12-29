import { Card } from "../../../interfaces"
import Set from "../DPt-GBna"

const card: Card = {
	set: Set,
	name: { ja: "ガーディ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "ちゅうじつな せいかくの ポケモン。 トレーナーの めいれいが あるまでは いっぽも うごかない。" },
	stage: "Basic",
	level: 15,

	attacks: [
		{
			name: { ja: "けとばす" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ひばな" },
			damage: 30,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、自分の炎エネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678446,
				tcgplayer: 608998,
			},
		},
	],
	rarity: "None",
	dexId: [58],
}

export default card
