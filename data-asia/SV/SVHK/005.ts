import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SVHK"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "吼叫尾",
		th: "หางตะเบ็ง",
		id: "Scream Tail"
	},

	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: {
		'zh-tw': "過去只有過１次目擊紀錄。是與古老的探險記裡記載的 神秘生物長得很像的寶可夢。",
		th: "ตามข้อมูลระบุว่าเคยมีผู้พบเห็นเพียงครั้งเดียว เป็นโปเกมอนที่คล้ายกับสิ่งมีชีวิตลึกลับที่ถูกระบุไว้ในบันทึกการสำรวจเก่าแก่",
		id: "Laporan kesaksian atas Pokémon ini hanya ada 1 di masa lalu. Sosoknya mirip dengan makhluk hidup misterius yang tertera dalam jurnal ekspedisi kuno."
	},

	stage: "Basic",

	attacks: [{
		name: {
			'zh-tw': "唱歌鼓勵",
			th: "ร้องให้กำลังใจ",
			id: "Menyanyi Memotivasi"
		},

		effect: {
			'zh-tw': "將自己的備戰區的1隻「古代」寶可夢恢復「100」HP。",
			th: "ฟื้นฟู HP ของโปเกมอน [โบราณ] บนเบนช์ฝ่ายเรา 1 ตัว [100]",
			id: "Pulihkan HP 1 Pokémon Purba di Cadangan sendiri sejumlah 100."
		},

		cost: ["Colorless"]
	}, {
		name: {
			'zh-tw': "巨聲",
			th: "ไฮเปอร์วอยซ์",
			id: "Hyper Voice"
		},

		damage: 40,
		cost: ["Colorless", "Colorless"]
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
	regulationMark: "H"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "マナフィ" },
	illustrator: "HYOGONOSUKE",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "どんな ポケモンとでも 心を  通い合わせる ことが できる  不思議な 能力を 持っている。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "なみのヴェール" },
			effect: { ja: "このポケモンがいるかぎり、自分のベンチポケモン全員は、相手のワザのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "みずかけ" },
			damage: 20,
			cost: ["Water"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 752256 },
		},
	],
	regulationMark: "F",
	rarity: "None",
	dexId: [490],
}

export const localized = { ja }
export default card