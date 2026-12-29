import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "キバゴ",
		'zh-tw': "牙牙"
	},

	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 60,
	types: ["Dragon"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "ちょうしんか",
			'zh-tw': "超進化"
		},

		effect: {
			ja: "コインを1回投げオモテなら、自分の山札から「オノノクス」を1枚選び、この「キバゴ」にのせて進化させる。そして山札を切る。",
			'zh-tw': "擲1次硬幣若為正面，則從自己的牌庫選擇1張「雙斧戰龍」卡，放置於這隻「牙牙」身上完成進化。並且重洗牌庫。"
		},

		cost: ["Colorless"]
	}],

	retreat: 1,
	regulationMark: "F",
	description: { ja: "地面に つくった 巣穴に 棲む。 硬い 木の実を キバで 砕いて 仲間と 力を 比べあう。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588027,
				tcgplayer: 595903,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595904 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [610]
}

export default card