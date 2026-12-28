import { Card } from "../../../interfaces"
import Set from "../BTV"

const card: Card = {
	set: Set,
	name: { ja: "シママ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "雷雲で 空が おおわれると 現れる。 たてがみで 雷を キャッチして 電気を ためる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "こうそくいどう" },
			damage: 10,
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 604660 },
		},
	],
	rarity: "None",
	dexId: [522],
}

export default card
