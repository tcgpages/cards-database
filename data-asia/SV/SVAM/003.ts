import { Card } from "../../../interfaces"
import Set from "../SVAM"

const card: Card = {
	set: Set,

	name: {
		ja: "トロピウス",
		'zh-tw': "熱帶龍",
		th: "โทรพิอุส",
		id: "Tropius"
	},

	illustrator: "aoki",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],

	description: {
		ja: "熱帯の ジャングルに 生息。 首の フサは 甘くて 美味しい。 １年に ２回 実を つける。",
		'zh-tw': "棲息在熱帶叢林裡。脖子上的果實香甜美味。 每年會結果２次。",
		th: "อาศัยอยู่ในป่าเขตร้อน เครือผลที่คอรสชาติหวานอร่อย 1 ปีจะออกผลแค่ 2 ครั้ง",
		id: "Tropius hidup di hutan tropis. Tandan di leher Pokémon ini rasanya manis dan lezat, dan berbuah 2 kali dalam 1 tahun."
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "もぎたてフルーツ",
			'zh-tw': "現摘水果",
			th: "ผลไม้เก็บสด ๆ",
			id: "Buah-buahan Baru Dipetik"
		},

		effect: {
			ja: "自分のベンチポケモン1匹のHPを「60」回復する。",
			'zh-tw': "將自己的1隻備戰寶可夢恢復「60」HP。",
			th: "ฟื้นฟู HP ของโปเกมอนบนเบนช์ฝ่ายเรา 1 ตัว [60]",
			id: "Pulihkan HP 1 Pokémon Cadangan sendiri sejumlah 60."
		},

		cost: ["Grass"]
	}, {
		name: {
			ja: "はっぱカッター",
			'zh-tw': "飛葉快刀",
			th: "คัตเตอร์ใบไม้",
			id: "Daun Pemotong"
		},

		damage: 50,
		cost: ["Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 692874,
				tcgplayer: 591246,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [357]
}

export default card