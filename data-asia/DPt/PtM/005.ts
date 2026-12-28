import { Card } from "../../../interfaces"
import Set from "../PtM"

const card: Card = {
	set: Set,
	name: { ja: "パチリス" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "ほっぺの でんきぶくろで つくった でんきを しっぽから うちだす。 きの うえで せいかつしている。" },
	stage: "Basic",
	level: 20,

	attacks: [
		{
			name: { ja: "でんじは" },
			damage: 10,
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
		{
			name: { ja: "どくのみ" },
			damage: "20+",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "自分の場に「グレッグル」がいるなら、20ダメージを追加し、相手をどくにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 676433,
				tcgplayer: 607917,
			},
		},
	],
	rarity: "None",
	dexId: [417],
}

export default card
