import { Card } from "../../../interfaces"
import Set from "../DPt-GBhi"

const card: Card = {
	set: Set,
	name: { ja: "ニャース" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "よなかに こうどうする しゅうせい。 きらきら ひかるものを みつけると まけないくらい ひとみが かがやく。" },
	stage: "Basic",
	level: 18,

	attacks: [
		{
			name: { ja: "ひっかく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "にどげり" },
			damage: "20×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 678469 },
		},
	],
	rarity: "None",
	dexId: [52],
}

export default card
