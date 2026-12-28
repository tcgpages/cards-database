import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,

	name: {
		ja: "ココロモリ",
		'zh-tw': "心蝙蝠",
		th: "โคโคโรโมริ"
	},

	illustrator: "nagimiso",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: {
		ja: "鼻の 形が おめでたいと 幸福を 呼ぶ シンボルとして 祭る 地域も あるという。",
		'zh-tw': "據說有些地區的人覺得牠鼻子的形狀很吉利，而把牠當成幸福的象徵來祭拜。",
		th: "รูปร่างของจมูกที่เป็นมงคลนี้ ว่ากันว่ามีบางท้องถิ่นนำมาบูชาเป็นสัญลักษณ์แห่งความสุข"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "シンクロウーハー",
			'zh-tw': "同步低吼",
			th: "ซิงโครวูฟเฟอร์"
		},

		effect: {
			ja: "自分の手札と相手の手札が同じ枚数なら、80ダメージ追加。",
			'zh-tw': "若自己的手牌的張數與對手的手牌的張數相同，則增加80點傷害。",
			th: "ถ้าจำนวนการ์ดบนมือฝ่ายเราเท่ากับจำนวนการ์ดบนมือฝ่ายตรงข้าม การโจมตีนี้จะเพิ่มแดเมจอีก 80"
		},

		damage: "30+",
		cost: ["Psychic"]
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
	regulationMark: "E",
	evolveFrom: { ja: "コロモリ" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570392 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon",
	dexId: [528]
}

export default card