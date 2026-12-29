import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "クレセリア",
		'zh-tw': "克雷色利亞"
	},

	illustrator: "Tika Matsuno",
	category: "Pokemon",
	hp: 120,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "クレセントグロウ",
			'zh-tw': "新月生長"
		},

		effect: {
			ja: "自分の山札から超エネルギーを1枚選び、自分のポケモンにつける。そして山札を切る。後攻プレイヤーの最初の番なら、つけられる枚数は3枚までになり、自分のポケモン1匹につける。",
			'zh-tw': "從自己的牌庫選擇1張【超】能量卡，附於自己的寶可夢身上。並且重洗牌庫。若在後攻玩家的最初回合使用，則可附上的張數改為最多3張，附於自己的1隻寶可夢身上。"
		},

		cost: ["Psychic"]
	}, {
		name: {
			ja: "フォトンレーザー",
			'zh-tw': "光子鐳射"
		},

		effect: {
			ja: "自分の場にエネルギーが5個以上あるなら、90ダメージ追加。",
			'zh-tw': "若自己的場上的能量有5個以上，則增加90點傷害。"
		},

		damage: "30+",
		cost: ["Psychic", "Psychic"]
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
	regulationMark: "E",
	description: { ja: "クレセリアの 羽を 持って 寝ると 楽しい 夢が 見られると いう。 三日月の化身と 呼ばれている。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587892,
				tcgplayer: 595741,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [488]
}

export default card