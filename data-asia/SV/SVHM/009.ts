import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SVHM"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "密勒頓ex",
		th: "มิไรดอนex",
		id: "Miraidon ex"
	},

	illustrator: "PLANETA Mochizuki",
	category: "Pokemon",
	hp: 220,
	types: ["Dragon"],
	stage: "Basic",
	suffix: "EX",

	attacks: [{
		name: {
			'zh-tw': "抵制伏特",
			th: "รีเจกต์โวลต์",
			id: "Reject Bolt"
		},

		effect: {
			'zh-tw': "若對手的戰鬥寶可夢身上放置有傷害指示物，則增加100點傷害。",
			th: "ถ้าโปเกมอนบนตำแหน่งต่อสู้ฝ่ายตรงข้ามมีตัวนับแดเมจวางอยู่ การโจมตีนี้จะเพิ่มแดเมจอีก 100",
			id: "Jika Pokémon Bertarung lawan memiliki Token Kerusakan, kerusakan yang diberikan bertambah sejumlah 100."
		},

		damage: "60+",
		cost: ["Lightning", "Psychic"]
	}, {
		name: {
			'zh-tw': "異度猛衝",
			th: "ไซเบอร์ไดรฟ์",
			id: "Cyberdrive"
		},

		effect: {
			'zh-tw': "在下個自己的回合，這隻寶可夢無法使用「異度猛衝」。",
			th: "เทิร์นถัดไปของฝ่ายเรา โปเกมอนนี้จะใช้ [ไซเบอร์ไดรฟ์] ไม่ได้",
			id: "Pada giliran sendiri berikutnya, Pokémon ini tidak dapat menggunakan Cyberdrive."
		},

		damage: 220,
		cost: ["Lightning", "Psychic", "Colorless"]
	}],

	retreat: 1,
	regulationMark: "H"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "オーベム" },
	illustrator: "Shinya Komatsu",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],

	description: { ja: "オーベムが 現れた 牧場  からは いつの間にか バイウールーが  １匹 姿を 消してしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "リグレー" },

	attacks: [
		{
			name: { ja: "コスモビート" },
			damage: "20×",
			cost: ["Psychic"],
			effect: { ja: "自分の場のポケモンの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 752327,
				tcgplayer: 588758,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [606],
}

export const localized = { ja }
export default card