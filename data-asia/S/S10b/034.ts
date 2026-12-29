import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "ルナトーン",
		'zh-tw': "月石"
	},

	illustrator: "miki kudo",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: {
		ja: "月の 満ち欠けと パワーの 増減が 関係 しているらしく 満月の 夜 活発になる。",
		'zh-tw': "月亮的盈虧似乎會影響牠力量的增減。每到滿月之夜就會變得活躍。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "サイクルドロー",
			'zh-tw': "循環抽出"
		},

		effect: {
			ja: "自分の手札を1枚トラッシュする。その後、自分の山札を3枚引く。",
			'zh-tw': "將自己的1張手牌丟棄。然後，從自己的牌庫抽出3張卡。"
		},

		cost: ["Psychic"]
	}, {
		name: {
			ja: "ムーンキネシス",
			'zh-tw': "月亮強念"
		},

		effect: {
			ja: "このポケモンについている超エネルギーの数×30ダメージ追加。",
			'zh-tw': "增加這隻寶可夢身上附加的【超】能量的數量×30點傷害。"
		},

		damage: "30+",
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 576697 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon",
	dexId: [337]
}

export default card