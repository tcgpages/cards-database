import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ザマゼンタV",
		'zh-tw': "藏瑪然特V"
	},

	illustrator: "PLANETA Mochizuki",
	category: "Pokemon",
	hp: 220,
	types: ["Metal"],
	stage: "Basic",
	suffix: "V",

	abilities: [{
		type: "Ability",

		name: {
			ja: "おうじゃのかまえ",
			'zh-tw': "王者之勢"
		},

		effect: {
			ja: "自分の番に1回使えて、使ったなら、自分の番は終わる。自分の手札をすべてトラッシュし、山札を5枚引く。",
			'zh-tw': "在自己的回合時可使用1次，若使用，則自己的回合結束。將自己的手牌全部丟棄，從牌庫抽出5張卡。"
		}
	}],

	attacks: [{
		name: {
			ja: "リベンジバースト",
			'zh-tw': "復仇暴擊"
		},

		effect: {
			ja: "相手がすでにとったサイドの枚数×30ダメージ追加。",
			'zh-tw': "增加對手已經獲得的獎賞卡的張數×30點傷害。"
		},

		damage: "120+",
		cost: ["Metal", "Colorless", "Colorless"]
	}],

	weaknesses: [{ type: "Fire", value: "×2" }],

	retreat: 2,
	regulationMark: "F",
	resistances: [{ type: "Grass", value: "-30" }],
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588023,
				tcgplayer: 595898,
			},
			languages: ["ja"],
		},
		{
			type: "holo",
			thirdParty: { tcgplayer: 595898 },
			foil: "mirror",
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [889]
}

export default card