import { Card } from "../../../interfaces"
import Set from "../HS+"

const card: Card = {
	set: Set,
	name: { ja: "ヨーテリー" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "強い 相手にも 勇敢に 立ち向かうが 不利な 戦いを 避ける 知能の 高い ポケモン。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ものひろい" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュから「グッズ」を1枚選び、相手に見せてから、手札に加える。" },
		},
		{
			name: { ja: "かみつく" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 569885 },
		},
	],
	rarity: "None",
	dexId: [506],
}

export default card
