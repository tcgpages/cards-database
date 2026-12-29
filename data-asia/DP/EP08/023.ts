import { Card } from "../../../interfaces"
import Set from "../EP08"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウ" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "ほっぺたの でんきぶくろから でんきを ピリピリ だしているときは あいてを けいかいしている あいず。" },
	stage: "Basic",
	level: "12",

	attacks: [
		{
			name: { ja: "でんこうせっか" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
		{
			name: { ja: "ボルテッカー" },
			damage: 50,
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "自分にも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690704,
				tcgplayer: 609374,
			},
		},
	],
	rarity: "None",
	dexId: [25],
}

export default card
