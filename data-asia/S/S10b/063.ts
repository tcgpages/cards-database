import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "ハトーボー",
		'zh-tw': "咕咕鴿"
	},

	illustrator: "0313",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: {
		ja: "空を飛ぶ 速さは そこそこ。 どんな 遠く 離れても 主と 自分の 巣を 憶えている。",
		'zh-tw': "飛行速度不可小覷。無論飛到多遠的地方，都會記得自己的主人和巢。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "つばめがえし",
			'zh-tw': "燕返"
		},

		effect: {
			ja: "コインを1回投げオモテなら、20ダメージ追加。",
			'zh-tw': "擲1次硬幣若為正面，則增加20點傷害。"
		},

		damage: "20+",
		cost: ["Colorless"]
	}, {
		name: {
			ja: "はばたく",
			'zh-tw': "羽擊"
		},

		damage: 30,
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "F",
	evolveFrom: { ja: "マメパト" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 576742 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [520]
}

export default card