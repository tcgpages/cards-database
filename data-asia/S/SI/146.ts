import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ボルトロス",
		'zh-tw': "雷電雲"
	},

	illustrator: "Souichirou Gunjima",
	category: "Pokemon",
	hp: 120,
	types: ["Lightning"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "アシストスパーク",
			'zh-tw': "輔助電光"
		},

		effect: {
			ja: "のぞむなら、自分の手札から雷エネルギーを1枚選び、ベンチポケモンにつける。",
			'zh-tw': "若希望，從自己的手牌選擇1張【雷】能量卡，附於備戰寶可夢身上。"
		},

		damage: 30,
		cost: ["Lightning"]
	}, {
		name: {
			ja: "かみなり",
			'zh-tw': "打雷"
		},

		effect: {
			ja: "このポケモンにも30ダメージ。",
			'zh-tw': "這隻寶可夢也受到30點傷害。"
		},

		damage: 130,
		cost: ["Lightning", "Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "大空を 飛び回りながら あちこちに 雷を 落として 山火事を 起こすので 嫌われる。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587856,
				tcgplayer: 595697,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [642]
}

export default card