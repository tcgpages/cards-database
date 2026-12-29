import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ガルーラ",
		'zh-tw': "袋獸"
	},

	illustrator: "Souichirou Gunjima",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "はたく",
			'zh-tw': "拍擊"
		},

		damage: 30,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "れんけいおやこパンチ",
			'zh-tw': "親子聯合拳"
		},

		effect: {
			ja: "コインを1回投げオモテなら、100ダメージ追加。",
			'zh-tw': "擲1次硬幣若為正面，則增加100點傷害。"
		},

		damage: "60+",
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "袋から 抜け出して 遊んでいる 子どもには 近付いては いけない。 どこかで 母親が 見守っている。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588045,
				tcgplayer: 595927,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [115]
}

export default card