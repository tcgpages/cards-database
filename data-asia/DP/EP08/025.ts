import { Card } from "../../../interfaces"
import Set from "../EP08"

const card: Card = {
	set: Set,
	name: { ja: "プラスル" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "ひばなの ボンボンを つくって なかまを おうえんする。 でんちゅうから でんきを すいとる。" },
	stage: "Basic",
	level: "27",

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札の「たねポケモン」を1枚、自分のベンチに出す。その後、山札を切る。" },
		},
		{
			name: { ja: "（-）ブースト" },
			damage: "20+",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "自分のベンチに「マイナン」がいるなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690706,
				tcgplayer: 609376,
			},
		},
	],
	rarity: "None",
	dexId: [311],
}

export default card
