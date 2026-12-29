import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,

	name: {
		ja: "ワシボン",
		'zh-tw': "毛頭小鷹",
		th: "วาชิบอน"
	},

	illustrator: "0313",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: {
		ja: "硬い 木の実も 粉々に 砕く 握力。 喧嘩っ早く 誰にでも 勝負を 仕掛ける。",
		'zh-tw': "握力強，能把堅硬的樹果弄得粉碎。性急愛吵架，無論對誰都會挑起戰鬥。",
		th: "มีแรงบีบทำให้ผลไม้ที่แข็งละเอียดเป็นผุยผง ชอบทะเลาะวิวาท ไม่ว่าใครก็ท้าสู้ไปหมด"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ふきとばし",
			'zh-tw': "吹飛",
			th: "เป่ากระเด็น"
		},

		effect: {
			ja: "相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］",
			'zh-tw': "將對手的戰鬥寶可夢與備戰寶可夢互換。[由對手選擇放置於戰鬥場的寶可夢。]",
			th: "ให้ฝ่ายตรงข้ามสลับโปเกมอนบนตำแหน่งต่อสู้ฝ่ายตรงข้ามกับโปเกมอน 1 ตัวบนเบนช์ฝ่ายตรงข้าม [ฝ่ายตรงข้ามเลือกโปเกมอนที่จะวางบนตำแหน่งต่อสู้]"
		},

		damage: 10,
		cost: ["Colorless"]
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
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570426 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [627]
}

export default card