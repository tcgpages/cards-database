import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "グソクムシャ",
		'zh-tw': "具甲武者"
	},

	illustrator: "otumami",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: {
		ja: "勝つためには 手段を 問わない。 相手の 隙を ついて 前脚の 小さな ツメで とどめを 刺す。",
		'zh-tw': "為了勝利不擇手段。會看準敵人疏忽的時機，用前腳上的小爪子解決對方。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "であいがしら",
			'zh-tw': "迎頭一擊"
		},

		effect: {
			ja: "この番、このポケモンがベンチからバトル場に出ていたなら、90ダメージ追加。",
			'zh-tw': "在這個回合，若從備戰區將這隻寶可夢放置於戰鬥場，則增加90點傷害。"
		},

		damage: "20+",
		cost: ["Water"]
	}, {
		name: {
			ja: "きりさく",
			'zh-tw': "劈開"
		},

		damage: 100,
		cost: ["Water", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "F",
	evolveFrom: { ja: "コソクムシ" },
	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576692 },
			languages: ["ja"],
		},
	],
	rarity: "Rare",
	dexId: [768]
}

export default card