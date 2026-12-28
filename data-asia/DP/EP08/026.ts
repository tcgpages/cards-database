import { Card } from "../../../interfaces"
import Set from "../EP08"

const card: Card = {
	set: Set,
	name: { ja: "マイナン" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "なかまを おうえんする しゅうせい。 まけそうになると からだから だす ひばなの かずが どんどん ふえる。" },
	stage: "Basic",
	level: "24",

	attacks: [
		{
			name: { ja: "はたく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "（+）スパーク" },
			damage: 20,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "自分のベンチに「プラスル」がいるなら、相手のベンチポケモン1匹にも、20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 690707 },
		},
	],
	rarity: "None",
	dexId: [312],
}

export default card
