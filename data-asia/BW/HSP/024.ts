import { Card } from "../../../interfaces"
import Set from "../HSP"

const card: Card = {
	set: Set,
	name: { ja: "ワルビル" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "数匹で 群れを 作る。 眼球を カバーする 膜が 砂あらしから 目を 守る。" },
	stage: "Stage1",
	evolveFrom: { ja: "メグロコ" },

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "かみくだく" },
			damage: 40,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 875518 },
		},
	],
	rarity: "None",
	dexId: [552],
}

export default card
