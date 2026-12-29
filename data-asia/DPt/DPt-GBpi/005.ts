import { Card } from "../../../interfaces"
import Set from "../DPt-GBpi"

const card: Card = {
	set: Set,
	name: { ja: "ライチュウ" },
	illustrator: "Takao Unno",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "しっぽが アースの やくめをはたして でんきを じめんに にがすので じぶんじしんは しびれたりしない。" },
	stage: "Stage1",
	evolveFrom: { ja: "ピカチュウ" },
	level: 35,

	attacks: [
		{
			name: { ja: "でんこうせっか" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
		{
			name: { ja: "ギガスパーク" },
			damage: 60,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "相手のベンチポケモン2匹にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678418,
				tcgplayer: 608977,
			},
		},
	],
	rarity: "None",
	dexId: [26],
}

export default card
