import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,

	name: {
		ja: "オーロンゲ",
		'zh-tw': "長毛巨魔"
	},

	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 170,
	types: ["Darkness"],

	description: {
		ja: "髪の毛は 筋肉繊維の ように 働き ほどけると 触手の 動きで 相手を 絡めとる。",
		'zh-tw': "毛髮能發揮肌肉纖維般的作用。伸展開來時會像觸手那樣把對手纏繞起來。"
	},

	stage: "Stage2",

	attacks: [{
		name: {
			ja: "かみつく",
			'zh-tw': "咬住"
		},

		damage: 60,
		cost: ["Darkness"]
	}, {
		name: {
			ja: "しんがりアタック",
			'zh-tw': "殿後攻擊"
		},

		effect: {
			ja: "自分のベンチポケモンの数が2匹以下なら、140ダメージ追加。",
			'zh-tw': "若自己的備戰寶可夢的數量為2隻以下，則增加140點傷害。"
		},

		damage: "100+",
		cost: ["Darkness", "Darkness"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "E",
	evolveFrom: { ja: "ギモー" },
	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570517 },
			languages: ["ja"],
		},
	],
	rarity: "Rare",
	dexId: [861]
}

export default card